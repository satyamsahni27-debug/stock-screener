import nodemailer from 'nodemailer';

const sendEmail = async (options) => {
  // 1. Transporter बनाएं (यह .env फ़ाइल से आपकी ईमेल डिटेल्स लेगा)
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // 2. ईमेल के ऑप्शन्स डिफाइन करें
  const mailOptions = {
    from: 'Real-Time Stock Screener <support@stockscreener.com>',
    to: options.email,
    subject: options.subject,
    text: options.message,
    // html: options.html, // अगर आप HTML डिज़ाइन भेजना चाहें तो इसे अनकमेंट कर सकते हैं
  };

  // 3. ईमेल भेजें
  await transporter.sendMail(mailOptions);
};

export default sendEmail;