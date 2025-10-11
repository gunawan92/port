// api/send-email.js
import nodemailer from 'nodemailer'



export default async function handler(req, res) {
  const MAIL_PASS = process.env.MAIL_PASS1 || process.env.MAIL_PASS2 ; // jangan di-hardcode di prod

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' })
  }

  try {
    const { name, email, message } = req.body || {}
    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, error: 'Missing fields' })
    }

    // Transporter Gmail SMTP
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,          // 465 = secure TLS
      secure: true,
      auth: {
        user: process.env.MAIL_USER,
        pass: MAIL_PASS,
      },
    })

    // Email isi
    const fromName = process.env.MAIL_FROM_NAME || 'Portfolio'
    const mailOptions = {
      from: `"${fromName}" <${process.env.MAIL_USER}>`, // harus dari MAIL_USER
      to: process.env.MAIL_TO || process.env.MAIL_USER, // kirim ke kamu
      subject: `New Message from ${name}`,
      // Kamu bisa pakai text atau html (atau keduanya)
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <h2>New Message</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
      replyTo: email, // supaya tombol Reply ke pengirim
    }

    await transporter.sendMail(mailOptions)

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('send-email error:', err)
    return res.status(500).json({ ok: false, error: 'Failed to send email' })
  }
}
