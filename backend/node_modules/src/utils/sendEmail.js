// const nodemailer = require("nodemailer");

// exports.sendEmail = async (to, subject, html) => {
//   try {
//     const transporter = nodemailer.createTransport({
//       host: process.env.EMAIL_HOST,
//       port: 587,
//       secure: false,
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     await transporter.sendMail({
//       from: `"CMS App" <${process.env.EMAIL_USER}>`,
//       to,
//       subject,
//       html,
//     });

//     console.log("📧 Email sent to:", to);
//   } catch (err) {
//     console.error("❌ EMAIL ERROR:", err.message);
//   }
// };



const nodemailer = require("nodemailer");

exports.sendEmail = async (to, subject, html) => {
  try {
    // 🔐 Create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail", // you can switch later to SMTP
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 📧 Send email
    const info = await transporter.sendMail({
      from: `"CMS Pro" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });

    console.log("✅ Email sent:", info.messageId);

  } catch (err) {
    console.error("❌ EMAIL ERROR:", err);

    // 🔥 IMPORTANT: don't crash app
    // but still let controller know if needed
    throw new Error("Email sending failed");
  }
};