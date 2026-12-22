import { createClient } from '@supabase/supabase-js'

const bogotaDateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Bogota',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  hourCycle: 'h23',
})

let serviceClient = null
let schedulerStarted = false
let scheduledRunInProgress = false
let lastScheduledRunDate = null

class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

const requiredEnv = name => {
  const value = process.env[name]?.trim()
  if (!value) throw new HttpError(503, `Falta configurar ${name} en el servidor.`)
  return value
}

const getSupabaseAdmin = () => {
  if (serviceClient) return serviceClient
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) {
    throw new HttpError(503, 'El servidor no tiene configuradas las credenciales privadas de Supabase.')
  }
  serviceClient = createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
  return serviceClient
}

const getWhatsAppConfig = () => {
  const graphVersion = requiredEnv('WHATSAPP_GRAPH_API_VERSION')
  if (!/^v\d+\.\d+$/.test(graphVersion)) {
    throw new HttpError(503, 'WHATSAPP_GRAPH_API_VERSION debe tener el formato vXX.X.')
  }

  return {
    phoneNumberId: requiredEnv('WHATSAPP_PHONE_NUMBER_ID'),
    accessToken: requiredEnv('WHATSAPP_ACCESS_TOKEN'),
    templateName: requiredEnv('WHATSAPP_TEMPLATE_NAME'),
    templateLanguage: process.env.WHATSAPP_TEMPLATE_LANGUAGE?.trim() || 'es_CO',
    graphVersion,
  }
}

export const getBogotaDateTime = () => {
  const parts = Object.fromEntries(
    bogotaDateFormatter.formatToParts(new Date()).map(({ type, value }) => [type, value]),
  )
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    hour: Number(parts.hour),
  }
}

const normalizeColombianMobile = value => {
  const digits = String(value || '').replace(/\D/g, '')
  if (/^3\d{9}$/.test(digits)) return `57${digits}`
  if (/^573\d{9}$/.test(digits)) return digits
  throw new Error('El teléfono del cliente no es un celular colombiano válido para WhatsApp.')
}

const sendTemplateMessage = async (config, reminder) => {
  const phone = normalizeColombianMobile(reminder.recipient_phone)
  const response = await fetch(
    `https://graph.facebook.com/${config.graphVersion}/${config.phoneNumberId}/messages`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: phone,
        type: 'template',
        template: {
          name: config.templateName,
          language: { code: config.templateLanguage },
          components: [{
            type: 'body',
            parameters: [
              { type: 'text', text: reminder.customer_name || 'cliente' },
              { type: 'text', text: String(reminder.installment_number) },
              {
                type: 'text',
                text: `${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(Number(reminder.installment_amount))} COP`,
              },
            ],
          }],
        },
      }),
      signal: AbortSignal.timeout(15000),
    },
  )
  const result = await response.json().catch(() => ({}))
  const messageId = result.messages?.[0]?.id
  if (!response.ok || !messageId) {
    const message = String(result.error?.message || `WhatsApp respondió HTTP ${response.status}.`).slice(0, 500)
    throw new Error(message)
  }
  return messageId
}

const updateNotification = async (admin, notificationId, values) => {
  const { error } = await admin
    .from('whatsapp_installment_notifications')
    .update(values)
    .eq('id', notificationId)
  if (error) throw new Error(`No se pudo guardar el resultado de WhatsApp: ${error.message}`)
}

export const sendDueInstallmentReminders = async dueDate => {
  const config = getWhatsAppConfig()
  const admin = getSupabaseAdmin()
  const result = { dueDate, processed: 0, sent: 0, failed: 0 }
  while (true) {
    const { data: reminders, error } = await admin.rpc('claim_due_whatsapp_reminders', {
      p_due_date: dueDate,
    })
    if (error) throw new Error(`No se pudieron reservar las notificaciones pendientes: ${error.message}`)
    if (!reminders?.length) break

    result.processed += reminders.length
    for (const reminder of reminders) {
      let messageId
      try {
        messageId = await sendTemplateMessage(config, reminder)
      } catch (sendError) {
        try {
          await updateNotification(admin, reminder.notification_id, {
            status: 'failed',
            error_message: String(sendError?.message || sendError).slice(0, 500),
          })
        } catch (saveError) {
          console.error(`No se pudo guardar el fallo de la notificación ${reminder.notification_id}:`, saveError)
        }
        result.failed += 1
        console.error(`Falló el recordatorio WhatsApp ${reminder.notification_id}:`, sendError?.message || sendError)
        continue
      }

      await updateNotification(admin, reminder.notification_id, {
        status: 'sent',
        whatsapp_message_id: messageId,
        sent_at: new Date().toISOString(),
        error_message: null,
      })
      result.sent += 1
    }
  }
  return result
}

const authenticateAdministrator = async request => {
  const authorization = request.get('authorization') || ''
  const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1]
  if (!token) throw new HttpError(401, 'Inicia sesión para continuar.')

  const admin = getSupabaseAdmin()
  const { data: authData, error: authError } = await admin.auth.getUser(token)
  if (authError || !authData.user?.email) throw new HttpError(401, 'La sesión ya no es válida.')

  const { data: profile, error: profileError } = await admin
    .from('profiles')
    .select('role')
    .ilike('email', authData.user.email.trim())
    .maybeSingle()
  if (profileError) throw new HttpError(500, 'No se pudo validar el perfil del usuario.')
  if (!['admin', 'administrador'].includes(String(profile?.role || '').trim().toLowerCase())) {
    throw new HttpError(403, 'Solo un administrador puede ejecutar recordatorios de WhatsApp.')
  }
}

const sendJsonError = (response, error) => {
  const status = Number(error?.status) || 500
  if (status >= 500) console.error('Error en recordatorios de WhatsApp:', error?.message || error)
  response.status(status).json({
    error: error instanceof HttpError
      ? error.message
      : 'No se pudo completar el proceso de recordatorios. Revisa los registros del servidor.',
  })
}

export const registerWhatsAppRoutes = app => {
  app.post('/api/whatsapp/reminders/run', async (request, response) => {
    try {
      await authenticateAdministrator(request)
      response.json(await sendDueInstallmentReminders(getBogotaDateTime().date))
    } catch (error) {
      sendJsonError(response, error)
    }
  })
}

export const startWhatsAppReminderScheduler = () => {
  if (schedulerStarted) return
  schedulerStarted = true

  if (process.env.WHATSAPP_REMINDERS_ENABLED?.trim().toLowerCase() !== 'true') {
    console.log('Recordatorios automáticos de WhatsApp desactivados.')
    return
  }

  const runIfDue = async () => {
    const { date, hour } = getBogotaDateTime()
    if (hour < 8 || date === lastScheduledRunDate || scheduledRunInProgress) return

    scheduledRunInProgress = true
    try {
      const result = await sendDueInstallmentReminders(date)
      lastScheduledRunDate = date
      console.log('Recordatorios automáticos de WhatsApp:', result)
    } catch (error) {
      console.error('No se pudo ejecutar el lote automático de WhatsApp:', error?.message || error)
    } finally {
      scheduledRunInProgress = false
    }
  }

  void runIfDue()
  setInterval(() => { void runIfDue() }, 60 * 1000)
  console.log('Recordatorios automáticos de WhatsApp activos: todos los días desde las 8:00 a. m. (America/Bogota).')
}
