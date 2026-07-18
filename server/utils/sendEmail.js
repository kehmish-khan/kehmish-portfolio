const nodemailer = require('nodemailer');

const sendContactNotification = async ({ name, email, subject, message }) => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, NOTIFY_EMAIL } = process.env;
  if (!SMTP_USER || !SMTP_PASS || !NOTIFY_EMAIL) {
    console.log('Email skipped (SMTP not configured). Message still saved.');
    return false;
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST || 'smtp.gmail.com',
    port: Number(SMTP_PORT) || 587,
    secure: false,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${SMTP_USER}>`,
    to: NOTIFY_EMAIL,
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    text: `From: ${name} <${email}>\n\n${message}`,
    html: `<p><strong>From:</strong> ${name} (&lt;${email}&gt;)</p><p><strong>Subject:</strong> ${subject}</p><p>${message.replace(/\n/g, '<br/>')}</p>`,
  });

  return true;
};

module.exports = { sendContactNotification };
