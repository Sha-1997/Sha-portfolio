// Sends an email notification via the Resend HTTP API when a visitor
// submits the contact form. Configure through environment variables
// (e.g. in Railway):
//   RESEND_API_KEY       - API key from resend.com (required)
//   CONTACT_NOTIFY_EMAIL - where notifications go
//                          (defaults to the portfolio owner's email below)
// The sender uses Resend's test address onboarding@resend.dev, which can
// send to the Resend account owner's own email without domain verification.
// If RESEND_API_KEY is not set, the notification is skipped and the
// contact message is still saved in the database / admin panel.
export const sendContactNotification = async ({ name, email, subject, message }) => {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.log("Contact email notification skipped: RESEND_API_KEY not configured");
    return false;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [process.env.CONTACT_NOTIFY_EMAIL || "moidheensha1997@gmail.com"],
        reply_to: email,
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
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error(
        `Contact email notification failed: Resend API ${response.status} ${errorText}`.trim()
      );
      return false;
    }

    console.log("Contact email notification sent");
    return true;
  } catch (error) {
    console.error("Contact email notification failed:", error.message);
    return false;
  }
};
