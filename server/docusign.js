import crypto from 'node:crypto'
import express from 'express'
import { createClient } from '@supabase/supabase-js'
import { jsPDF } from 'jspdf'

const oauthStates = new Map()
const requestsInProgress = new Set()
let docusignSession = null
let sessionLoadPromise = null
let serviceClient = null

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

const getCreditorSignatureDataUrl = () => {
  const signature = requiredEnv('DOCUSIGN_CREDITOR_SIGNATURE_BASE64')
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(signature) || !signature.startsWith('iVBOR')) {
    throw new HttpError(503, 'DOCUSIGN_CREDITOR_SIGNATURE_BASE64 debe contener una imagen PNG en Base64.')
  }
  return `data:image/png;base64,${signature}`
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

const getOAuthBase = () => (
  (process.env.DOCUSIGN_OAUTH_BASE_URL || 'https://account-d.docusign.com').replace(/\/+$/, '')
)

const getDocusignCredentials = () => ({
  clientId: requiredEnv('DOCUSIGN_CLIENT_ID'),
  clientSecret: requiredEnv('DOCUSIGN_CLIENT_SECRET'),
  redirectUri: requiredEnv('DOCUSIGN_REDIRECT_URI'),
})

const getEncryptionKey = () => {
  const key = Buffer.from(requiredEnv('DOCUSIGN_TOKEN_ENCRYPTION_KEY'), 'base64')
  if (key.length !== 32) {
    throw new HttpError(503, 'DOCUSIGN_TOKEN_ENCRYPTION_KEY debe ser una clave Base64 de 32 bytes.')
  }
  return key
}

const encryptRefreshToken = token => {
  const iv = crypto.randomBytes(12)
  const cipher = crypto.createCipheriv('aes-256-gcm', getEncryptionKey(), iv)
  const encrypted = Buffer.concat([cipher.update(token, 'utf8'), cipher.final()])
  return [iv, cipher.getAuthTag(), encrypted].map(part => part.toString('base64')).join('.')
}

const decryptRefreshToken = value => {
  try {
    const [ivValue, tagValue, encryptedValue] = value.split('.')
    const decipher = crypto.createDecipheriv(
      'aes-256-gcm',
      getEncryptionKey(),
      Buffer.from(ivValue, 'base64'),
    )
    decipher.setAuthTag(Buffer.from(tagValue, 'base64'))
    return Buffer.concat([
      decipher.update(Buffer.from(encryptedValue, 'base64')),
      decipher.final(),
    ]).toString('utf8')
  } catch {
    throw new HttpError(503, 'No se pudo descifrar la autorización guardada de DocuSign. Vuelve a conectar la cuenta.')
  }
}

const persistDocusignSession = async session => {
  const { error } = await getSupabaseAdmin()
    .from('docusign_oauth_credentials')
    .upsert({
      id: 'primary',
      encrypted_refresh_token: encryptRefreshToken(session.refreshToken),
      account_id: session.accountId,
      api_base_url: session.apiBaseUrl,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'id' })
  if (error) throw new HttpError(500, 'No se pudo guardar de forma segura la autorización de DocuSign.')
}

const loadDocusignSession = async () => {
  if (docusignSession?.refreshToken) return
  if (!sessionLoadPromise) {
    sessionLoadPromise = (async () => {
      const { data, error } = await getSupabaseAdmin()
        .from('docusign_oauth_credentials')
        .select('encrypted_refresh_token, account_id, api_base_url')
        .eq('id', 'primary')
        .maybeSingle()
      if (error) throw new HttpError(500, 'No se pudo consultar la autorización guardada de DocuSign.')
      if (!data) throw new HttpError(503, 'Un administrador debe conectar primero la cuenta de DocuSign.')
      docusignSession = {
        refreshToken: decryptRefreshToken(data.encrypted_refresh_token),
        accountId: data.account_id,
        apiBaseUrl: data.api_base_url,
        expiresAt: 0,
      }
    })().finally(() => { sessionLoadPromise = null })
  }
  await sessionLoadPromise
}

const getApiBaseUrl = () => {
  if (!docusignSession?.apiBaseUrl || !docusignSession?.accountId) {
    throw new HttpError(503, 'Un administrador debe conectar primero la cuenta de DocuSign.')
  }
  return `${docusignSession.apiBaseUrl}/restapi/v2.1/accounts/${docusignSession.accountId}`
}

const requestOAuthToken = async parameters => {
  const credentials = getDocusignCredentials()
  const response = await fetch(`${getOAuthBase()}/oauth/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${credentials.clientId}:${credentials.clientSecret}`).toString('base64')}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams(parameters),
  })

  if (!response.ok) throw new HttpError(502, 'DocuSign no pudo completar la autorización. Revisa la configuración OAuth.')
  return response.json()
}

const getAccessToken = async () => {
  await loadDocusignSession()
  if (!docusignSession?.refreshToken) {
    throw new HttpError(503, 'Un administrador debe conectar primero la cuenta de DocuSign.')
  }
  if (docusignSession.expiresAt > Date.now() + 60_000) return docusignSession.accessToken

  const tokens = await requestOAuthToken({
    grant_type: 'refresh_token',
    refresh_token: docusignSession.refreshToken,
  })
  const refreshedSession = {
    ...docusignSession,
    accessToken: tokens.access_token,
    refreshToken: tokens.refresh_token || docusignSession.refreshToken,
    expiresAt: Date.now() + Number(tokens.expires_in || 3600) * 1000,
  }
  if (tokens.refresh_token) await persistDocusignSession(refreshedSession)
  docusignSession = refreshedSession
  return docusignSession.accessToken
}

const docusignFetch = async (path, options = {}) => {
  await loadDocusignSession()
  const url = path.startsWith('http') ? path : `${getApiBaseUrl()}${path}`
  const execute = async token => fetch(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: `Bearer ${token}`,
    },
  })

  let token = await getAccessToken()
  let response = await execute(token)
  if (response.status === 401 && docusignSession?.refreshToken) {
    docusignSession.expiresAt = 0
    token = await getAccessToken()
    response = await execute(token)
  }
  return response
}

const getDocusignErrorMessage = async response => {
  const details = await response.json().catch(() => ({}))
  const code = String(details.errorCode || details.error || '').trim()
  const message = String(details.message || details.error_description || '').trim().slice(0, 400)
  const description = [code, message].filter(Boolean).join(': ')
  return description
    ? `DocuSign rechazó la operación (${response.status}): ${description}`
    : `DocuSign rechazó la operación (HTTP ${response.status}).`
}

const getAuthenticatedUser = async request => {
  const authorization = request.get('authorization') || ''
  const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1]
  if (!token) throw new HttpError(401, 'Inicia sesión para continuar.')

  const admin = getSupabaseAdmin()
  const { data: authData, error: authError } = await admin.auth.getUser(token)
  if (authError || !authData.user?.email) throw new HttpError(401, 'La sesión ya no es válida.')

  const { data: profile, error: profileError } = await admin
    .from('profiles')
    .select('cedula, email, full_name, role')
    .ilike('email', authData.user.email.trim())
    .maybeSingle()
  if (profileError) throw new HttpError(500, 'No se pudo validar el perfil del usuario.')
  if (!profile?.cedula) throw new HttpError(403, 'El usuario no tiene una cédula asociada a su perfil.')

  return { admin, authUser: authData.user, profile }
}

const requireAdministrator = async request => {
  const identity = await getAuthenticatedUser(request)
  if (!['admin', 'administrador'].includes(String(identity.profile.role || '').trim().toLowerCase())) {
    throw new HttpError(403, 'Solo un administrador puede conectar DocuSign.')
  }
  return identity
}

const updateSigningRequest = async (admin, purchaseId, values) => {
  const { error } = await admin
    .from('credit_signing_requests')
    .update({ ...values, updated_at: new Date().toISOString() })
    .eq('id_compra', purchaseId)
  if (error) throw new HttpError(500, 'No se pudo actualizar el estado de firma del crédito.')
}

const markEnvelopeSent = async (admin, purchaseId, envelopeId) => {
  const { error: documentEnvelopeError } = await admin
    .from('documentos')
    .update({ docusign_envelope_id: envelopeId })
    .eq('id_compra', purchaseId)
  if (documentEnvelopeError) throw new HttpError(500, 'No se pudo guardar el sobre de DocuSign en los documentos.')
  await updateSigningRequest(admin, purchaseId, { estado: 'enviado', error: null })
}

const formatCOP = value => new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
}).format(Number(value || 0))

const numberToWords = value => {
  const units = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve']
  const teens = ['diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve']
  const tens = ['', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa']
  const hundreds = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos']

  const underThousand = number => {
    if (number === 0) return ''
    if (number === 100) return 'cien'
    if (number < 10) return units[number]
    if (number < 20) return teens[number - 10]
    if (number < 30) return number === 20 ? 'veinte' : `veinti${units[number - 20]}`
    if (number < 100) return `${tens[Math.floor(number / 10)]}${number % 10 ? ` y ${units[number % 10]}` : ''}`
    return `${hundreds[Math.floor(number / 100)]}${number % 100 ? ` ${underThousand(number % 100)}` : ''}`
  }

  const amount = Math.max(0, Math.floor(Number(value) || 0))
  if (amount === 0) return 'cero'
  if (amount >= 1_000_000_000) return String(amount)
  const masculineForm = words => words
    .replace(/veintiuno$/i, 'veintiún')
    .replace(/ y uno$/i, ' y un')
    .replace(/uno$/i, 'un')

  const millions = Math.floor(amount / 1_000_000)
  const thousands = Math.floor((amount % 1_000_000) / 1000)
  const remainder = amount % 1000
  const words = []
  if (millions) words.push(millions === 1 ? 'un millón' : `${masculineForm(underThousand(millions))} millones`)
  if (thousands) words.push(thousands === 1 ? 'mil' : `${masculineForm(underThousand(thousands))} mil`)
  if (remainder) words.push(masculineForm(underThousand(remainder)))
  return words.join(' ')
}

const dateParts = value => {
  const date = value ? new Date(`${String(value).slice(0, 10)}T12:00:00`) : new Date()
  return {
    day: String(date.getDate()),
    month: new Intl.DateTimeFormat('es-CO', { month: 'long' }).format(date),
    year: String(date.getFullYear()),
    formatted: date.toLocaleDateString('es-CO'),
  }
}

const toDocuSignPosition = millimeters => String(Math.round((millimeters * 72) / 25.4))

const renderLegalPdf = ({ title, paragraphs, signatures }) => {
  const pdf = new jsPDF({ format: 'a4', unit: 'mm' })
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const margin = 20
  const contentWidth = pageWidth - margin * 2
  const signatureTabs = []
  let y = 22

  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(13)
  const titleLines = pdf.splitTextToSize(title, contentWidth)
  pdf.text(titleLines, margin, y)
  y += titleLines.length * 6 + 8
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(9.5)

  const addPageIfNeeded = height => {
    if (y + height > pageHeight - 18) {
      pdf.addPage()
      y = 22
    }
  }

  for (const paragraph of paragraphs) {
    const lines = pdf.splitTextToSize(paragraph, contentWidth)
    for (const line of lines) {
      addPageIfNeeded(5)
      pdf.text(line, margin, y)
      y += 4.7
    }
    y += 4
  }

  if (signatures?.length) {
    addPageIfNeeded(signatures.length > 1 ? 46 : 38)
    const columns = signatures.length > 1 ? [margin, pageWidth / 2 + 5] : [margin]
    const columnWidth = signatures.length > 1 ? pageWidth / 2 - margin - 8 : contentWidth
    signatures.forEach((signer, index) => {
      const x = columns[index]
      pdf.setFont('helvetica', 'bold')
      pdf.text(signer.heading, x, y)
      pdf.setFont('helvetica', 'normal')
      if (signer.signatureImage) {
        pdf.addImage(signer.signatureImage, 'PNG', x + 3, y + 1, 42, 12)
        pdf.line(x + 3, y + 14, x + 49, y + 14)
      } else {
        pdf.text('Firma: ______________________________', x, y + 9)
        signatureTabs.push({
          recipient: signer.recipient,
          pageNumber: String(pdf.internal.getCurrentPageInfo().pageNumber),
          xPosition: toDocuSignPosition(x + 4),
          yPosition: toDocuSignPosition(y + 3),
        })
      }
      const detailsOffset = signer.signatureImage ? 19 : 16
      pdf.text(`Nombre: ${signer.name}`, x, y + detailsOffset, { maxWidth: columnWidth })
      if (signer.identification) pdf.text(`C.C. / NIT: ${signer.identification}`, x, y + detailsOffset + 6, { maxWidth: columnWidth })
      if (signer.phone) pdf.text(`Teléfono: ${signer.phone}`, x, y + detailsOffset + 12, { maxWidth: columnWidth })
    })
  }

  return { bytes: Buffer.from(pdf.output('arraybuffer')), signatureTabs }
}

export const createCreditDocuments = ({ purchase, schedule, customer, creditor }) => {
  const issueDate = dateParts(purchase.fecha_compra)
  const creditorSignature = getCreditorSignatureDataUrl()
  const firstDue = dateParts(schedule[0]?.fecha_cuota)
  const finalDue = dateParts(schedule[schedule.length - 1]?.fecha_cuota)
  const total = schedule.reduce((sum, installment) => sum + Number(installment.valor_cuota || 0), 0)
  const paymentPlanText = schedule
    .map(installment => `Cuota ${installment.cuota}: ${dateParts(installment.fecha_cuota).formatted} - ${formatCOP(installment.valor_cuota)}`)
    .join('\n')

  const contract = renderLegalPdf({
    title: 'CONTRATO DE COMPRA POR ENCARGO Y FINANCIAMIENTO DE PAGO EN CUOTAS',
    paragraphs: [
      'Entre los suscritos, a saber:',
      `1. EL ACREEDOR / GESTOR: ${creditor.full_name}, mayor de edad, domiciliado en [Ciudad], identificado con cédula de ciudadanía No. ${creditor.cedula}, en adelante denominado EL ACREEDOR; y`,
      `2. EL DEUDOR / CLIENTE: ${customer.full_name}, mayor de edad, domiciliado en [Ciudad], ${customer.direccion}, identificado con ${customer.tipo_documento || 'documento'} No. ${customer.cedula}, correo electrónico ${customer.email} y teléfono móvil ${customer.telefono}, en adelante denominado EL DEUDOR;`,
      'Hemos acordado celebrar el presente CONTRATO DE COMPRA POR ENCARGO Y FINANCIAMIENTO, el cual se regirá por las disposiciones del Código de Comercio Colombiano y en especial por las siguientes cláusulas:',
      `PRIMERA. OBJETO: EL ACREEDOR, obrando por encargo expreso de EL DEUDOR, adquiere a favor de este último los productos detallados a continuación (en adelante, LOS PRODUCTOS):\n- Descripción del producto / enlace / referencia: [Detalle exacto de los artículos]\n- Proveedor / Tienda de origen: [Nombre de la tienda]\n- Valor total de compra (incluido envío/gestión): ${formatCOP(purchase.valor_compra)} COP (${numberToWords(purchase.valor_compra)} pesos moneda corriente).`,
      'SEGUNDA. ENTREGA Y ACEPTACIÓN: Una vez entregados LOS PRODUCTOS en la dirección indicada por EL DEUDOR o puestos a su disposición mediante la empresa transportadora seleccionada, EL DEUDOR declara recibirlos a entera satisfacción y asume desde ese momento todo riesgo de pérdida, deterioro o extravío, sin que ello extinga ni suspenda su obligación de pago.',
      `TERCERA. FORMA DE PAGO Y PLAZO: EL DEUDOR se obliga a pagar a EL ACREEDOR la suma total de ${formatCOP(total)} COP, correspondiente al valor del encargo más los costos financieros y administrativos pactados, mediante ${schedule.length} cuotas mensuales, sucesivas y consecutivas, cada una por valor conforme al plan de pagos anexo, pagaderas los días ${firstDue.day} de cada mes, iniciando el día ${firstDue.formatted} y finalizando el día ${finalDue.formatted}.\nLos pagos se realizarán exclusivamente a través de los canales oficiales autorizados por EL ACREEDOR: [Cuenta bancaria, Nequi, Daviplata o pasarela oficial].`,
      `ANEXO - PLAN DE PAGOS:\n${paymentPlanText}`,
      'CUARTA. INTERESES REMUNERATORIOS Y MORATORIOS:\n1. Intereses de plazo: La financiación incluye un interés remuneratorio del 2,1% efectivo mensual, el cual en ningún caso excederá el límite máximo legal permitido por la Superintendencia Financiera de Colombia.\n2. Intereses de mora: En caso de retardo en el pago de cualquiera de las cuotas pactadas, EL DEUDOR reconocerá y pagará a EL ACREEDOR intereses moratorios liquidados a la tasa máxima legal vigente certificada por la Superintendencia Financiera de Colombia, sobre el saldo de capital vencido, desde el día siguiente al vencimiento hasta la fecha efectiva de pago.',
      'QUINTA. CLÁUSULA ACELERATORIA: El incumplimiento o retardo en el pago de una (1) o más de las cuotas pactadas, o el incumplimiento de cualquier obligación derivada de este contrato, facultará a EL ACREEDOR para declarar extinguido el plazo convenido y exigir de inmediato el pago total del saldo insoluto de la obligación (capital, intereses corrientes causados e intereses moratorios), procediendo a su cobro judicial mediante proceso ejecutivo.',
      'SEXTA. GARANTÍA MEDIANTE TÍTULO VALOR (PAGARÉ): Para garantizar el cumplimiento de todas las obligaciones pecuniarias derivadas del presente contrato, EL DEUDOR suscribe en la fecha un Pagaré en blanco con su respectiva Carta de Instrucciones a favor de EL ACREEDOR, el cual prestará mérito ejecutivo conforme a los artículos 622 y 709 del Código de Comercio.',
      'SÉPTIMA. GASTOS DE COBRANZA: En caso de cobro prejurídico o judicial por mora imputable a EL DEUDOR, serán de cargo exclusivo de este último los honorarios de abogado, gastos procesales y costas judiciales que se generen, conforme a la ley.',
      'OCTAVA. AUTORIZACIÓN DE TRATAMIENTO DE DATOS Y CENTRALES DE RIESGO: EL DEUDOR autoriza de manera previa, expresa e informada a EL ACREEDOR, conforme a la Ley 1581 de 2012 y la Ley 1266 de 2008, para recolectar, almacenar, usar y reportar su comportamiento crediticio, comercial y financiero ante operadores de información y centrales de riesgo (Datacrédito, TransUnion, entre otras), previo cumplimiento del aviso de notificación con veinte (20) días calendario de anticipación establecido en la ley.',
      'NOVENA. MÉRITO EJECUTIVO Y DOMICILIO: El presente documento, junto con el Pagaré anexo, presta mérito ejecutivo para exigir el cumplimiento de las obligaciones claras, expresas y exigibles aquí contenidas. Para todos los efectos legales, se fija como domicilio contractual la ciudad de [Ciudad, ej. Armenia, Quindío].',
      `En constancia de aceptación y conformidad, se firma en [Ciudad], a los ${issueDate.day} días del mes de ${issueDate.month} de ${issueDate.year}.`,
      'Huella índice derecho del deudor: [Espacio para huella]',
    ],
    signatures: [
      {
        recipient: 'creditor',
        heading: 'EL ACREEDOR (FENTH)',
        name: creditor.full_name,
        identification: creditor.cedula,
        signatureImage: creditorSignature,
      },
      { recipient: 'customer', heading: 'EL DEUDOR', name: customer.full_name, identification: customer.cedula, phone: customer.telefono },
    ],
  })

  const promissoryNote = renderLegalPdf({
    title: `PAGARÉ No. ${purchase.id_compra}-${issueDate.year}`,
    paragraphs: [
      'VALOR DEL CAPITAL: $[DEJAR EN BLANCO]',
      'INTERESES CAUSADOS: $[DEJAR EN BLANCO]',
      'FECHA DE VENCIMIENTO: [DEJAR EN BLANCO]',
      `Yo, ${customer.full_name}, mayor de edad, identificado con ${customer.tipo_documento || 'documento'} No. ${customer.cedula} expedida en [Municipio], domiciliado y residente en ${customer.direccion}, [Ciudad], actuando en nombre propio, declaro:`,
      `PRIMERO. OBJETO: Que por virtud del presente título valor pagaré incondicionalmente a la orden de ${creditor.full_name}, identificado con cédula de ciudadanía / NIT No. ${creditor.cedula}, o a quien represente sus derechos, en la ciudad de [Ciudad], la suma cierta de dinero de ____________________________________________________ PESOS MONEDA CORRIENTE ($_______________), por concepto de capital insoluto.`,
      'SEGUNDO. INTERESES: Que sobre la suma antes mencionada reconoceré y pagaré intereses de plazo a la tasa del 2,1% mensual, y en caso de mora pagaré intereses moratorios liquidados a la tasa máxima legal autorizada por la Superintendencia Financiera de Colombia, desde la fecha de vencimiento hasta el día en que se verifique el pago total de la obligación.',
      'TERCERO. CLÁUSULA ACELERATORIA: El tenedor legítimo de este pagaré podrá declarar vencido el plazo de la obligación y exigir anticipadamente el pago total de la deuda, junto con sus intereses y gastos de cobranza, en caso de mora en el pago de cualquiera de las cuotas pactadas en el negocio causal que dio origen a este título valor.',
      'CUARTO. GASTOS Y HONORARIOS: Serán a mi cargo todos los impuestos, gastos de cobranza prejudicial y judicial, así como los honorarios de abogado que se causen con ocasión del cobro de este título valor.',
      'QUINTO. RENUNCIA A REQUERIMIENTOS: Expresamente renuncio a la presentación para el pago, al aviso de rechazo y al protesto de este pagaré.',
      `Para constancia se firma en la ciudad de [Ciudad], a los ${issueDate.day} días del mes de ${issueDate.month} de ${issueDate.year}.`,
      `OTORGANTE / DEUDOR:\nNombre completo: ${customer.full_name}\nC.C. No.: ${customer.cedula}\nDirección: ${customer.direccion}\nCiudad: [Ciudad]\nTeléfono / WhatsApp: ${customer.telefono}\nCorreo electrónico: ${customer.email}\nHuella índice derecho: [Espacio para huella]`,
    ],
    signatures: [
      { recipient: 'customer', heading: 'FIRMA DEL DEUDOR', name: customer.full_name, identification: customer.cedula, phone: customer.telefono },
    ],
  })

  const instructions = renderLegalPdf({
    title: `CARTA DE INSTRUCCIONES PARA DILIGENCIAR EL PAGARÉ No. ${purchase.id_compra}-${issueDate.year}`,
    paragraphs: [
      `Señores:\n${creditor.full_name}\nCiudad`,
      `De conformidad con lo establecido en el artículo 622 del Código de Comercio Colombiano, yo, ${customer.full_name}, identificado con ${customer.tipo_documento || 'documento'} No. ${customer.cedula}, autorizo expresa e irrevocablemente a ${creditor.full_name}, o a cualquier tenedor legítimo, para que sin previo aviso llene los espacios en blanco dejados en el Pagaré No. ${purchase.id_compra}-${issueDate.year} otorgado a su favor, en caso de incumplimiento de cualquiera de las obligaciones adquiridas mediante el Contrato de Compra por Encargo y Financiamiento suscrito el día ${issueDate.formatted}, sujeto a las siguientes instrucciones:`,
      '1. VALOR DEL CAPITAL: Será igual al monto total de las sumas de dinero que por concepto de capital insoluto adeude EL DEUDOR al momento de ser diligenciado el pagaré, incluyendo las cuotas vencidas y las cuotas futuras aceleradas por incumplimiento.',
      '2. VALOR DE INTERESES CAUSADOS: Corresponderá a los intereses remuneratorios y moratorios causados y no pagados hasta la fecha en que sea diligenciado el título valor, liquidados sin exceder la tasa máxima legal certificada por la Superintendencia Financiera de Colombia.',
      '3. FECHA DE VENCIMIENTO: Será el día en que el tenedor legítimo diligencie el pagaré para hacer exigible la obligación.',
      '4. LUGAR DE CUMPLIMIENTO: Será la ciudad de [Ciudad, ej. Armenia, Quindío].',
      'Declaro que he recibido copia de esta Carta de Instrucciones y que el pagaré así diligenciado prestará mérito ejecutivo sin necesidad de requerimiento judicial o extrajudicial previo.',
      `En señal de aceptación, se firma en [Ciudad], a los ${issueDate.day} días del mes de ${issueDate.month} de ${issueDate.year}.`,
      `EL DEUDOR:\nNombre completo: ${customer.full_name}\nC.C. No.: ${customer.cedula}\nHuella índice derecho: [Espacio para huella]`,
    ],
    signatures: [
      { recipient: 'customer', heading: 'FIRMA DEL DEUDOR', name: customer.full_name, identification: customer.cedula },
    ],
  })

  return [
    { type: 'contrato', name: `Contrato-${purchase.id_compra}.pdf`, documentId: '1', ...contract },
    { type: 'pagare', name: `Pagare-${purchase.id_compra}.pdf`, documentId: '2', ...promissoryNote },
    { type: 'carta_instrucciones', name: `Carta-instrucciones-${purchase.id_compra}.pdf`, documentId: '3', ...instructions },
  ]
}

const storagePathFor = (userId, purchaseId, fileName) => (
  `${userId}/credit-${purchaseId}/${fileName}`
)

const uploadPrivatePdf = async (admin, path, bytes) => {
  const { error } = await admin.storage
    .from('cedulas-clientes')
    .upload(path, bytes, { contentType: 'application/pdf', upsert: true })
  if (error) throw new HttpError(500, 'No se pudo guardar un documento PDF en el almacenamiento privado.')
}

const saveGeneratedDocuments = async ({ admin, purchaseId, cedula, userId, documents }) => {
  const rows = []
  for (const document of documents) {
    const path = storagePathFor(userId, purchaseId, document.name)
    await uploadPrivatePdf(admin, path, document.bytes)
    rows.push({
      cedula,
      id_compra: purchaseId,
      tipo_documento: document.type,
      nombre_archivo: document.name,
      ruta_storage: path,
      tipo_mime: 'application/pdf',
      estado_firma: 'pendiente',
      docusign_document_id: document.documentId,
    })
  }

  const { error } = await admin
    .from('documentos')
    .upsert(rows, { onConflict: 'id_compra,tipo_documento' })
  if (error) throw new HttpError(500, 'No se pudieron asociar los documentos generados al crédito.')
}

const createEnvelope = async ({ purchaseId, attempt, customer, creditor, documents, webhookUrl }) => {
  const tabsFor = recipient => documents
    .flatMap(document => document.signatureTabs
      .filter(tab => tab.recipient === recipient)
      .map(tab => ({
        documentId: document.documentId,
        pageNumber: tab.pageNumber,
        xPosition: tab.xPosition,
        yPosition: tab.yPosition,
      })))

  const response = await docusignFetch('/envelopes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      transactionId: `fenth-credit-${purchaseId}-${attempt}`,
      emailSubject: `Firma de documentos del crédito Fenth No. ${purchaseId}`,
      status: 'sent',
      documents: documents.map(document => ({
        documentBase64: document.bytes.toString('base64'),
        name: document.name,
        fileExtension: 'pdf',
        documentId: document.documentId,
      })),
      recipients: {
        signers: [
          {
            email: customer.email,
            name: customer.full_name,
            recipientId: '1',
            routingOrder: '1',
            tabs: { signHereTabs: tabsFor('customer') },
          },
        ],
      },
      eventNotification: {
        url: webhookUrl,
        requireAcknowledgment: 'true',
        loggingEnabled: 'true',
        deliveryMode: 'SIM',
        events: ['envelope-completed', 'envelope-declined', 'envelope-voided'],
        eventData: { version: 'restv2.1', includeData: ['recipients'] },
      },
    }),
  })

  if (!response.ok) throw new HttpError(502, await getDocusignErrorMessage(response))
  return response.json()
}

const markEnvelopeCompleted = async (admin, envelopeId) => {
  const { data: signingRequest, error: signingError } = await admin
    .from('credit_signing_requests')
    .select('id_compra, cedula, estado')
    .eq('docusign_envelope_id', envelopeId)
    .maybeSingle()
  if (signingError) throw new Error('No se pudo localizar el crédito asociado al sobre.')
  if (!signingRequest || signingRequest.estado === 'completado') return

  const { data: documents, error: documentsError } = await admin
    .from('documentos')
    .select('id, nombre_archivo, ruta_storage, docusign_document_id, tipo_documento')
    .eq('id_compra', signingRequest.id_compra)
    .in('tipo_documento', ['contrato', 'pagare', 'carta_instrucciones'])
  if (documentsError || !documents?.length) throw new Error('No se encontraron los documentos del crédito para archivarlos.')

  for (const document of documents) {
    const response = await docusignFetch(`/envelopes/${envelopeId}/documents/${document.docusign_document_id}`)
    if (!response.ok) throw new Error(`DocuSign no permitió descargar el documento ${document.docusign_document_id}.`)

    const bytes = Buffer.from(await response.arrayBuffer())
    const baseName = document.nombre_archivo.replace(/\.pdf$/i, '')
    const path = storagePathFor(
      document.ruta_storage.split('/')[0],
      signingRequest.id_compra,
      `${baseName}-firmado.pdf`,
    )
    await uploadPrivatePdf(admin, path, bytes)

    const { error: documentUpdateError } = await admin
      .from('documentos')
      .update({
        ruta_storage_firmado: path,
        nombre_archivo_firmado: `${baseName}-firmado.pdf`,
        estado_firma: 'completado',
        signed_at: new Date().toISOString(),
      })
      .eq('id', document.id)
    if (documentUpdateError) throw new Error('No se pudo asociar el PDF firmado al crédito.')
  }

  const { error: purchaseError } = await admin
    .from('Compra')
    .update({ estado_compra: 'Pendiente' })
    .eq('id_compra', signingRequest.id_compra)
    .eq('cedula', signingRequest.cedula)
  if (purchaseError) throw new Error('No se pudo activar el crédito luego de completar las firmas.')

  await updateSigningRequest(admin, signingRequest.id_compra, {
    estado: 'completado',
    signed_at: new Date().toISOString(),
    error: null,
  })
}

const reconcileEnvelopeStatus = async (admin, purchaseId, envelopeId) => {
  const response = await docusignFetch(`/envelopes/${encodeURIComponent(envelopeId)}`)
  if (!response.ok) throw new HttpError(502, await getDocusignErrorMessage(response))

  const envelope = await response.json()
  const status = String(envelope.status || '').toLowerCase()
  if (status === 'completed') {
    await markEnvelopeCompleted(admin, envelopeId)
    return 'completed'
  }
  if (status === 'declined' || status === 'voided') {
    await updateSigningRequest(admin, purchaseId, {
      estado: status === 'declined' ? 'rechazado' : 'anulado',
      error: null,
    })
    return status === 'declined' ? 'rejected' : 'voided'
  }

  return 'sent'
}

const sendJsonError = (response, error) => {
  const status = Number(error?.status) || 500
  if (status >= 500) console.error('Error en integración DocuSign:', error?.message || error)
  response.status(status).json({
    error: error instanceof HttpError
      ? error.message
      : 'No se pudo completar la operación de firma. Revisa los registros del servidor e inténtalo de nuevo.',
  })
}

export const registerDocuSignRoutes = app => {
  app.get('/api/docusign/status', async (request, response) => {
    try {
      await requireAdministrator(request)
      try {
        await loadDocusignSession()
        response.json({ connected: true })
      } catch (error) {
        if (error?.status === 503) {
          response.json({ connected: false })
          return
        }
        throw error
      }
    } catch (error) {
      sendJsonError(response, error)
    }
  })

  app.post('/api/docusign/authorize-url', async (request, response) => {
    try {
      const { authUser } = await requireAdministrator(request)
      const credentials = getDocusignCredentials()
      for (const [pendingState, details] of oauthStates) {
        if (details.expiresAt < Date.now()) oauthStates.delete(pendingState)
      }
      const state = crypto.randomUUID()
      oauthStates.set(state, { userId: authUser.id, expiresAt: Date.now() + 10 * 60 * 1000 })
      const authorizationUrl = new URL('/oauth/auth', getOAuthBase())
      authorizationUrl.searchParams.set('response_type', 'code')
      authorizationUrl.searchParams.set('scope', 'signature extended')
      authorizationUrl.searchParams.set('client_id', credentials.clientId)
      authorizationUrl.searchParams.set('redirect_uri', credentials.redirectUri)
      authorizationUrl.searchParams.set('state', state)
      response.json({ authorizationUrl: authorizationUrl.toString() })
    } catch (error) {
      sendJsonError(response, error)
    }
  })

  app.post('/api/docusign/oauth/callback', async (request, response) => {
    try {
      const { authUser } = await requireAdministrator(request)
      const { code, state } = request.body || {}
      const pendingState = oauthStates.get(state)
      if (!code || !pendingState || pendingState.expiresAt < Date.now() || pendingState.userId !== authUser.id) {
        throw new HttpError(400, 'La autorización de DocuSign expiró o no corresponde a esta sesión.')
      }
      oauthStates.delete(state)

      const tokens = await requestOAuthToken({
        grant_type: 'authorization_code',
        code,
        redirect_uri: getDocusignCredentials().redirectUri,
      })
      if (!tokens.refresh_token) throw new HttpError(502, 'DocuSign no entregó un refresh token. Revisa el consentimiento y los permisos OAuth.')

      const userInfoResponse = await fetch(`${getOAuthBase()}/oauth/userinfo`, {
        headers: { Authorization: `Bearer ${tokens.access_token}` },
      })
      if (!userInfoResponse.ok) throw new HttpError(502, 'No se pudo consultar la cuenta autorizada de DocuSign.')
      const userInfo = await userInfoResponse.json()
      const expectedAccountId = process.env.DOCUSIGN_ACCOUNT_ID?.trim()
      const account = userInfo.accounts?.find(item => !expectedAccountId || item.account_id === expectedAccountId)
      if (!account?.account_id || !account.base_uri) {
        throw new HttpError(400, 'La cuenta autorizada no coincide con el Account ID configurado.')
      }

      const connectedSession = {
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
        expiresAt: Date.now() + Number(tokens.expires_in || 3600) * 1000,
        accountId: account.account_id,
        apiBaseUrl: account.base_uri.replace(/\/+$/, ''),
      }
      await persistDocusignSession(connectedSession)
      docusignSession = connectedSession
      response.json({ connected: true })
    } catch (error) {
      sendJsonError(response, error)
    }
  })

  app.post('/api/docusign/credit-signing', async (request, response) => {
    let purchaseId
    let lockAcquired = false
    let mayUpdateSigningRequest = false
    try {
      const identity = await getAuthenticatedUser(request)
      purchaseId = Number(request.body?.purchaseId)
      const idStoragePath = String(request.body?.idStoragePath || '')
      if (!Number.isSafeInteger(purchaseId) || purchaseId < 1) {
        throw new HttpError(400, 'La solicitud del crédito no contiene los datos necesarios para iniciar la firma.')
      }
      if (requestsInProgress.has(purchaseId)) throw new HttpError(409, 'La firma de este crédito ya se está procesando.')
      requestsInProgress.add(purchaseId)
      lockAcquired = true

      const { admin, authUser, profile } = identity
      const { data: purchase, error: purchaseError } = await admin
        .from('Compra')
        .select('id_compra, cedula, fecha_compra, valor_compra, cuotas_compra, interes_compra, estado_compra')
        .eq('id_compra', purchaseId)
        .eq('cedula', profile.cedula)
        .maybeSingle()
      if (purchaseError) throw new HttpError(500, 'No se pudo consultar la compra asociada al usuario.')
      if (!purchase) throw new HttpError(404, 'No se encontró el crédito para este usuario.')
      mayUpdateSigningRequest = true

      const { data: previousRequest, error: requestReadError } = await admin
        .from('credit_signing_requests')
        .select('docusign_envelope_id, estado, attempt')
        .eq('id_compra', purchaseId)
        .maybeSingle()
      if (requestReadError) throw new HttpError(500, 'No se pudo consultar el estado de firma del crédito.')
      if (previousRequest?.estado === 'completado') {
        return response.json({
          status: 'completed',
          envelopeId: previousRequest.docusign_envelope_id,
        })
      }
      if (
        previousRequest?.docusign_envelope_id
        && ['enviado', 'fallido'].includes(previousRequest.estado)
      ) {
        const status = await reconcileEnvelopeStatus(
          admin,
          purchaseId,
          previousRequest.docusign_envelope_id,
        )
        if (status !== 'sent') {
          return response.json({
            status,
            envelopeId: previousRequest.docusign_envelope_id,
          })
        }
        if (previousRequest.estado === 'fallido') {
          await markEnvelopeSent(admin, purchaseId, previousRequest.docusign_envelope_id)
        }
        return response.json({
          status: previousRequest.estado === 'completado' ? 'completed' : 'sent',
          envelopeId: previousRequest.docusign_envelope_id,
        })
      }

      if (!/firma/i.test(String(purchase.estado_compra || ''))) {
        throw new HttpError(409, 'El crédito no está pendiente de firma.')
      }
      const isRetryAfterTerminalEnvelope = ['rechazado', 'anulado'].includes(previousRequest?.estado)
      const attempt = Math.max(
        1,
        Number(previousRequest?.attempt || 0) + (isRetryAfterTerminalEnvelope ? 1 : previousRequest ? 0 : 1),
      )

      const { data: customerRow, error: customerError } = await admin
        .from('Cliente')
        .select('cedula, tipo_documento, direccion, telefono')
        .eq('cedula', profile.cedula)
        .maybeSingle()
      if (customerError || !customerRow) throw new HttpError(500, 'No se encontraron los datos personales del cliente.')

      const customer = {
        ...customerRow,
        full_name: profile.full_name || authUser.user_metadata?.full_name || authUser.email,
        email: authUser.email,
      }
      const { data: creditor, error: creditorError } = await admin
        .from('profiles')
        .select('cedula, full_name, email')
        .ilike('email', requiredEnv('DOCUSIGN_SIGNER_EMAIL'))
        .maybeSingle()
      if (creditorError || !creditor?.cedula || !creditor?.full_name) {
        throw new HttpError(503, 'No se encontró el perfil del representante de Fenth configurado en DocuSign.')
      }

      const webhookUrl = requiredEnv('DOCUSIGN_CONNECT_URL')
      let parsedWebhookUrl
      try {
        parsedWebhookUrl = new URL(webhookUrl)
      } catch {
        throw new HttpError(503, 'DOCUSIGN_CONNECT_URL debe ser una URL HTTPS pública.')
      }
      if (parsedWebhookUrl.protocol !== 'https:' || /^(localhost|127\.0\.0\.1)$/i.test(parsedWebhookUrl.hostname)) {
        throw new HttpError(503, 'DOCUSIGN_CONNECT_URL debe ser una URL HTTPS pública, por ejemplo una URL del túnel local.')
      }
      if (!parsedWebhookUrl.pathname.replace(/\/+$/, '').endsWith('/api/docusign/connect')) {
        throw new HttpError(503, 'DOCUSIGN_CONNECT_URL debe terminar en /api/docusign/connect.')
      }
      requiredEnv('DOCUSIGN_CONNECT_HMAC_SECRET')

      let identityDocumentQuery = admin
        .from('documentos')
        .select('id, id_compra')
        .eq('cedula', profile.cedula)
        .eq('id_compra', purchaseId)
        .eq('tipo_documento', 'cedula')
      if (idStoragePath) identityDocumentQuery = identityDocumentQuery.eq('ruta_storage', idStoragePath)
      const { data: identityDocument, error: identityDocumentError } = await identityDocumentQuery.maybeSingle()
      if (identityDocumentError || !identityDocument) {
        throw new HttpError(400, 'No se encontró el PDF de identidad asociado a la solicitud.')
      }
      if (identityDocument.id_compra && Number(identityDocument.id_compra) !== purchaseId) {
        throw new HttpError(409, 'El PDF de identidad ya está asociado a otro crédito.')
      }

      const { data: schedule, error: scheduleError } = await admin
        .from('Plan_pagos')
        .select('cuota, fecha_cuota, valor_cuota, valor_interes, valor_capital')
        .eq('id_compra', purchaseId)
        .order('cuota', { ascending: true })
      if (scheduleError || !schedule?.length) throw new HttpError(500, 'No se encontró el plan de pagos del crédito.')
      if (schedule.length !== Number(purchase.cuotas_compra)) {
        throw new HttpError(409, 'El plan de pagos no coincide con el número de cuotas de la compra.')
      }

      const { error: claimError } = await admin
        .from('credit_signing_requests')
        .upsert({
          id_compra: purchaseId,
          cedula: profile.cedula,
          docusign_envelope_id: null,
          attempt,
          estado: 'preparando',
          error: null,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'id_compra' })
      if (claimError) throw new HttpError(500, 'No se pudo registrar el inicio de la firma del crédito.')
        mayUpdateSigningRequest = true

      const { error: identityUpdateError } = await admin
        .from('documentos')
        .update({ id_compra: purchaseId, tipo_documento: 'cedula' })
        .eq('id', identityDocument.id)
      if (identityUpdateError) throw new HttpError(500, 'No se pudo asociar la cédula al crédito.')

      const documents = createCreditDocuments({ purchase, schedule, customer, creditor })
      await saveGeneratedDocuments({
        admin,
        purchaseId,
        cedula: profile.cedula,
        userId: authUser.id,
        documents,
      })

      const envelope = await createEnvelope({ purchaseId, attempt, customer, creditor, documents, webhookUrl })
      if (!envelope.envelopeId) throw new HttpError(502, 'DocuSign no devolvió el identificador del sobre.')

      await updateSigningRequest(admin, purchaseId, {
        docusign_envelope_id: envelope.envelopeId,
        estado: 'enviado',
        error: null,
      })
      const { error: documentEnvelopeError } = await admin
        .from('documentos')
        .update({ docusign_envelope_id: envelope.envelopeId })
        .eq('id_compra', purchaseId)
      if (documentEnvelopeError) throw new HttpError(500, 'No se pudo guardar el sobre de DocuSign en los documentos.')

      response.json({ status: 'sent', envelopeId: envelope.envelopeId })
    } catch (error) {
      if (mayUpdateSigningRequest && purchaseId && !Number.isNaN(purchaseId)) {
        try {
          const admin = getSupabaseAdmin()
          const { error: updateError } = await admin
            .from('credit_signing_requests')
            .update({
              estado: 'fallido',
              error: String(error?.message || error).slice(0, 500),
              updated_at: new Date().toISOString(),
            })
            .eq('id_compra', purchaseId)
            .neq('estado', 'completado')
          if (updateError) throw updateError
        } catch (updateError) {
          console.error('No se pudo guardar el error de firma:', updateError?.message || updateError)
        }
      }
      sendJsonError(response, error)
    } finally {
      if (lockAcquired) requestsInProgress.delete(purchaseId)
    }
  })

  app.post('/api/docusign/credit-signing/status', async (request, response) => {
    try {
      const { admin, profile } = await getAuthenticatedUser(request)
      const rawIds = request.body?.purchaseIds
      if (!Array.isArray(rawIds) || rawIds.length > 50) {
        throw new HttpError(400, 'La verificación debe incluir una lista válida de créditos.')
      }
      const purchaseIds = [...new Set(rawIds.map(Number))]
      if (purchaseIds.some(id => !Number.isSafeInteger(id) || id < 1)) {
        throw new HttpError(400, 'La lista contiene un identificador de crédito no válido.')
      }
      if (!purchaseIds.length) return response.json({ statuses: [] })

      const { data: purchases, error: purchasesError } = await admin
        .from('Compra')
        .select('id_compra, cedula, estado_compra')
        .eq('cedula', profile.cedula)
        .in('id_compra', purchaseIds)
      if (purchasesError) throw new HttpError(500, 'No se pudieron consultar los créditos pendientes de firma.')
      if (!purchases?.length) return response.json({ statuses: [] })

      const ownedIds = purchases.map(purchase => purchase.id_compra)
      const { data: signingRequests, error: signingRequestsError } = await admin
        .from('credit_signing_requests')
        .select('id_compra, docusign_envelope_id, estado')
        .in('id_compra', ownedIds)
      if (signingRequestsError) throw new HttpError(500, 'No se pudo consultar el estado de firma de los créditos.')

      const requestsByPurchase = new Map(
        (signingRequests || []).map(signingRequest => [String(signingRequest.id_compra), signingRequest]),
      )
      const statuses = []
      for (const purchase of purchases) {
        const purchaseId = Number(purchase.id_compra)
        const signingRequest = requestsByPurchase.get(String(purchase.id_compra))
        if (!/firma/i.test(String(purchase.estado_compra || ''))) {
          statuses.push({ purchaseId, status: 'completed' })
          continue
        }
        if (!signingRequest || !signingRequest.docusign_envelope_id) {
          statuses.push({ purchaseId, status: 'pending' })
          continue
        }
        if (signingRequest.estado === 'completado') {
          if (/firma/i.test(String(purchase.estado_compra || ''))) {
            const { error: purchaseUpdateError } = await admin
              .from('Compra')
              .update({ estado_compra: 'Pendiente' })
              .eq('id_compra', purchaseId)
              .eq('cedula', profile.cedula)
            if (purchaseUpdateError) throw new HttpError(500, 'No se pudo actualizar el crédito completado.')
          }
          statuses.push({ purchaseId, status: 'completed' })
          continue
        }
        if (signingRequest.estado === 'rechazado') {
          statuses.push({ purchaseId, status: 'rejected' })
          continue
        }
        if (signingRequest.estado === 'anulado') {
          statuses.push({ purchaseId, status: 'voided' })
          continue
        }
        if (!['enviado', 'fallido'].includes(signingRequest.estado)) {
          statuses.push({ purchaseId, status: 'pending' })
          continue
        }
        if (requestsInProgress.has(purchaseId)) {
          statuses.push({ purchaseId, status: 'pending' })
          continue
        }

        requestsInProgress.add(purchaseId)
        try {
          const status = await reconcileEnvelopeStatus(
            admin,
            purchaseId,
            signingRequest.docusign_envelope_id,
          )
          if (status === 'sent' && signingRequest.estado === 'fallido') {
            await markEnvelopeSent(admin, purchaseId, signingRequest.docusign_envelope_id)
          }
          statuses.push({ purchaseId, status })
        } finally {
          requestsInProgress.delete(purchaseId)
        }
      }

      response.json({ statuses })
    } catch (error) {
      sendJsonError(response, error)
    }
  })

  app.post('/api/docusign/connect', express.raw({ type: '*/*', limit: '1mb' }), async (request, response) => {
    try {
      const rawBody = Buffer.isBuffer(request.rawBody)
        ? request.rawBody
        : Buffer.isBuffer(request.body)
          ? request.body
          : null
      const secret = process.env.DOCUSIGN_CONNECT_HMAC_SECRET
      if (!secret) throw new HttpError(503, 'La validación HMAC de DocuSign no está configurada.')
      if (!rawBody) throw new HttpError(400, 'El cuerpo de la notificación de DocuSign está vacío.')

      const signature = request.get('x-docusign-signature-1')
      if (!signature) throw new HttpError(401, 'Falta la firma HMAC de DocuSign.')
      const expectedSignature = crypto.createHmac('sha256', secret).update(rawBody).digest()
      let receivedSignature
      try {
        receivedSignature = Buffer.from(signature, 'base64')
      } catch {
        throw new HttpError(401, 'La firma HMAC de DocuSign no es válida.')
      }
      if (receivedSignature.length !== expectedSignature.length
        || !crypto.timingSafeEqual(receivedSignature, expectedSignature)) {
        throw new HttpError(401, 'La firma HMAC de DocuSign no es válida.')
      }

      let event
      try {
        event = JSON.parse(rawBody.toString('utf8'))
      } catch {
        throw new HttpError(400, 'La notificación de DocuSign debe usar el formato JSON SIM.')
      }

      const envelopeId = event?.data?.envelopeId
      if (!envelopeId || typeof envelopeId !== 'string') {
        throw new HttpError(400, 'La notificación no contiene el identificador del sobre.')
      }
      const admin = getSupabaseAdmin()
      if (event.event === 'envelope-completed') {
        await markEnvelopeCompleted(admin, envelopeId)
      } else if (event.event === 'envelope-declined' || event.event === 'envelope-voided') {
        const status = event.event === 'envelope-declined' ? 'rechazado' : 'anulado'
        const { data: signingRequest, error } = await admin
          .from('credit_signing_requests')
          .select('id_compra')
          .eq('docusign_envelope_id', envelopeId)
          .maybeSingle()
        if (error) throw new Error('No se encontró el crédito asociado a la notificación.')
        if (signingRequest) await updateSigningRequest(admin, signingRequest.id_compra, { estado: status })
      }

      response.status(200).json({ received: true })
    } catch (error) {
      sendJsonError(response, error)
    }
  })
}
