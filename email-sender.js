const nodemailer = require("nodemailer");

async function sendEmail() {
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "YOUR_EMAIL@gmail.com",
      pass: "abcd efgh ijkl mnop",
    },
  });

  let info = await transporter.sendMail({
    from: "YOUR_EMAIL@gmail.com",
    to: "YOUR_EMAIL@gmail.com",
    subject: "Hello from Node",
    text: "This is a test email sent using Node.js and nodemailer!",
  });

  console.log("Email sent:", info.response);
}

sendEmail().catch(console.error);
