import express from 'express'
import cors from 'cors'
import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
import { registerDocuSignRoutes } from './server/docusign.js'
import { registerWhatsAppRoutes, startWhatsAppReminderScheduler } from './server/whatsapp.js'

dotenv.config()

const app = express()
const PORT = process.env.API_PORT || 3000; app.listen(PORT) 
// const PORT = Number(process.env.PORT || process.env.API_PORT || 3000) 

// 1. Permitir CORS para desarrollo y producción
app.use(cors({
  origin: '*', // O agrega la URL de tu app en GoDaddy (ej. 'https://g0j5zin9lw.preview.c36.airoapp.ai')
  credentials: true
}))

app.use(express.json({
  verify: (request, response, body) => {
    request.rawBody = Buffer.from(body)
  },
}))

registerDocuSignRoutes(app)
registerWhatsAppRoutes(app)

// 2. Ruta de comprobación (Health Check) para GoDaddy
app.get('/', (req, res) => {
  res.status(200).send('Servidor ejecutándose correctamente')
})

// Configurar transportador de email con Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

// Endpoint para recibir formulario de contacto
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body

  // Validar datos
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'Todos los campos son requeridos' })
  }

  try {
    // Email al propietario
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: 'ing.franja1050@gmail.com',
      subject: `Nuevo mensaje de contacto: ${subject}`,
      html: `
        <h2>Nuevo mensaje de contacto</h2>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Asunto:</strong> ${subject}</p>
        <hr>
        <p><strong>Mensaje:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `
    })

    // Email de confirmación al usuario
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Confirmación: Hemos recibido tu mensaje - Fenth AXM',
      html: `
        <h2>¡Gracias por contactarnos!</h2>
        <p>Estimado/a ${name},</p>
        <p>Recibimos tu mensaje correctamente. Nos pondremos en contacto lo más pronto posible.</p>
        <hr>
        <p><strong>Resumen de tu mensaje:</strong></p>
        <p><strong>Asunto:</strong> ${subject}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p>Horarios de atención: Lunes-Viernes 8am-8pm | Sábados, Domingos y Festivos 8am-5pm</p>
        <p>Teléfono: 3234590362</p>
      `
    })

    res.json({ success: true, message: 'Correo enviado exitosamente' })
  } catch (error) {
    console.error('Error al enviar email:', error)
    res.status(500).json({ error: 'Error al enviar el correo. Por favor intenta más tarde.' })
  }
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor de contacto ejecutándose en puerto ${PORT} en 0.0.0.0`)
  startWhatsAppReminderScheduler()
})
