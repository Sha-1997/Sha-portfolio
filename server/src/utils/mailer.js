import nodemailer from "nodemailer";

// Sends an email notification when a visitor submits the contact form.
// Configure through environment variables (e.g. in Railway):
//   SMTP_USER          - mailbox used to send (e.g. a Gmail address)
//   SMTP_PASS          - mailbox password / Gmail App Password
//   CONTACT_NOTIFY_EMAIL - where notifications go (defaults to SMTP_USER)
//   SMTP_HOST          - defaults to smtp.gmail.com
//   SMTP_PORT          - defaults to 587
// If SMTP_USER / SMTP_PASS are not set, the notification is skipped and
// the contact message is still saved in the database / admin panel.
export const sendContactNotification = async ({ name, email, subject, message }) => {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpUser || !smtpPass) {
    console.log("Contact email notification skipped: SMTP not configured");
    return false;
  }

  try {
    const port = Number(process.env.SMTP_PORT) || 587;

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port,
      secure: port === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${smtpUser}>`,
      to: process.env.CONTACT_NOTIFY_EMAIL || smtpUser,
      replyTo: email,
      subject: `New portfolio message: ${subject}`,
      text: [
        "You received a new message from your portfolio contact form.",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message,
        "",
        "This message is also saved in your admin panel.",
      ].join("\n"),
    });

    console.log("Contact email notification sent");
    return true;
  } catch (error) {
    console.error("Contact email notification failed:", error.message);
    return false;
  }
};
