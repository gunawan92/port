// api/send-email.js
import nodemailer from 'nodemailer'

// helper sederhana
const hasHtml = (s='') => /<[^>]*>/g.test(s)
const stripTags = (s='') => String(s).replace(/<[^>]*>/g, '')

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' })
  }

  try {
    const MAIL_USER = process.env.MAIL_USER
    const MAIL_PASS = process.env.MAIL_PASS1 || process.env.MAIL_PASS2 || process.env.MAIL_PASS

    // VALIDASI ENV WAJIB
    if (!MAIL_USER || !MAIL_PASS) {
      console.error('ENV missing:', { hasUser: !!MAIL_USER, hasPass: !!MAIL_PASS })
      return res.status(500).json({ ok: false, error: 'Server email not configured' })
    }

    const { name = '', email = '', message = '' } = req.body || {}

    // VALIDASI INPUT
    if (!name.trim() || !email.trim() || !message.trim()) {
      return res.status(400).json({ ok: false, error: 'Missing fields' })
    }
    if (hasHtml(name) || hasHtml(email) || hasHtml(message)) {
      return res.status(400).json({ ok: false, error: 'HTML tags are not allowed' })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ ok: false, error: 'Invalid email' })
    }

    // TRANSPORTER — coba 465 dulu; kalau error ECONNECTION/ETIMEDOUT, ganti ke 587
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: MAIL_USER, pass: MAIL_PASS },
    })

    // VERIFIKASI SUPAYA ERROR KEBACA DI LOG
    await transporter.verify()

    const fromName = process.env.MAIL_FROM_NAME || 'Portfolio'
    const safeName = stripTags(name).trim()
    const safeEmail = stripTags(email).trim()
    const safeMsg = stripTags(message).trim()

    const info = await transporter.sendMail({
      from: `"${fromName}" <${MAIL_USER}>`,               // wajib dari MAIL_USER
      to: process.env.MAIL_TO || MAIL_USER,               // kirim ke kamu
      replyTo: safeEmail,                                 // balas ke pengirim
      subject: `New Message from ${safeName}`,
      text: `Name: ${safeName}\nEmail: ${safeEmail}\n\n${safeMsg}`,
      html: `
        <h2>New Message</h2>
        <p><b>Name:</b> ${safeName}</p>
        <p><b>Email:</b> ${safeEmail}</p>
        <p>${safeMsg.replace(/\n/g, '<br>')}</p>
      `,
    })

    console.log('Mail sent:', info.messageId)
    return res.status(200).json({ ok: true })

  } catch (err) {
    // Jika kena koneksi 465, coba ulang dengan 587 (STARTTLS)
    if (['ECONNECTION', 'ETIMEDOUT'].includes(err.code)) {
      try {
        console.warn('Retry with port 587 due to', err.code)
        const transporter587 = nodemailer.createTransport({
          host: 'smtp.gmail.com',
          port: 587,
          secure: false,
          auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS1 || process.env.MAIL_PASS2 || process.env.MAIL_PASS },
          tls: { ciphers: 'SSLv3' },
        })
        await transporter587.verify()

        const { name, email, message } = req.body || {}
        const safeName = stripTags(name).trim()
        const safeEmail = stripTags(email).trim()
        const safeMsg = stripTags(message).trim()

        await transporter587.sendMail({
          from: `"${process.env.MAIL_FROM_NAME || 'Portfolio'}" <${process.env.MAIL_USER}>`,
          to: process.env.MAIL_TO || process.env.MAIL_USER,
          replyTo: safeEmail,
          subject: `New Message from ${safeName}`,
          text: `Name: ${safeName}\nEmail: ${safeEmail}\n\n${safeMsg}`,
          html: `<p>${safeMsg.replace(/\n/g, '<br>')}</p>`,
        })

        return res.status(200).json({ ok: true })
      } catch (e2) {
        console.error('send-email retry(587) error:', {
          message: e2.message, code: e2.code, stack: e2.stack,
          response: e2.response && e2.response.toString ? e2.response.toString() : e2.response,
        })
        return res.status(500).json({ ok: false, error: 'Failed to send email' })
      }
    }

    console.error('send-email error:', {
      message: err.message, code: err.code, stack: err.stack,
      response: err.response && err.response.toString ? err.response.toString() : err.response,
    })
    return res.status(500).json({ ok: false, error: 'Failed to send email' })
  }
}
