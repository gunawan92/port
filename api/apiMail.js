import nodemailer from 'nodemailer'
// helper: tolak jika ada tag html
const hasHtml = (s='') => /<[^>]*>/g.test(s)
// helper: strip tags
const stripTags = (s='') => String(s).replace(/<[^>]*>/g, '')
// helper: escape html (untuk disisipkan ke <p> … </p>)
const escapeHTML = (s='') =>
  String(s)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;')
    .replace(/'/g,'&#39;')

export default async function handler(req, res) {
  const MAIL_PASS = process.env.MAIL_PASS1 || process.env.MAIL_PASS2 ; // jangan di-hardcode di prod

  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method Not Allowed' })

  try {
    const { name='', email='', message='' } = req.body || {}

    // Validasi wajib isi
    if (!name.trim() || !email.trim() || !message.trim()) {
      return res.status(400).json({ ok: false, error: 'Missing fields' })
    }

    // Tolak HTML tag
    if (hasHtml(name) || hasHtml(email) || hasHtml(message)) {
      return res.status(400).json({ ok: false, error: 'HTML tags are not allowed' })
    }

    // Batasan panjang
    if (message.length > 2000) {
      return res.status(400).json({ ok: false, error: 'Message too long' })
    }

    // (Opsional) validasi email sederhana
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRe.test(email)) {
      return res.status(400).json({ ok: false, error: 'Invalid email' })
    }

    // Siapkan konten aman
    const safeName = stripTags(name).trim()
    const safeEmail = stripTags(email).trim()
    const safeMessageText = stripTags(message).trim()
    const safeMessageHtml = escapeHTML(safeMessageText).replace(/\n/g, '<br>')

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

    await transporter.sendMail({
      from: `"Portfolio" <${process.env.MAIL_USER}>`,
      to: process.env.MAIL_TO || process.env.MAIL_USER,
      replyTo: safeEmail,
      subject: `New Message from ${safeName}`,
      text: `Name: ${safeName}\nEmail: ${safeEmail}\n\n${safeMessageText}`,
      html: `
        <h2>New Message</h2>
        <p><b>Name:</b> ${escapeHTML(safeName)}</p>
        <p><b>Email:</b> ${escapeHTML(safeEmail)}</p>
        <p>${safeMessageHtml}</p>
      `,
    })

    res.status(200).json({ ok: true })
  } catch (e) {
    console.error(e)
    res.status(500).json({ ok: false, error: 'Failed to send email' })
  }
}