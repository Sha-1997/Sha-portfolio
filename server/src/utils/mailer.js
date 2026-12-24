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

// Sends an email notification via Resend when a NEW visitor (an IP not
// seen in the last 24 hours) opens the portfolio. Same configuration as
// the contact notification above. Fire-and-forget: failures are logged,
// never thrown.
export const sendVisitorNotification = async ({
  ipAddress,
  path,
  referrer,
  device,
  browser,
  country,
  city,
  visitedAt,
}) => {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.log("Visitor email notification skipped: RESEND_API_KEY not configured");
    return false;
  }

  const timeDubai = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dubai",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(visitedAt || new Date());

  const location = [city, country].filter(Boolean).join(", ") || "Unknown";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Visitors <onboarding@resend.dev>",
        to: [process.env.CONTACT_NOTIFY_EMAIL || "moidheensha1997@gmail.com"],
        subject: `New portfolio visitor from ${location}`,
        text: [
          "Someone just visited your portfolio website.",
          "",
          `Time: ${timeDubai} (Dubai time)`,
          `IP address: ${ipAddress}`,
          `Location: ${location} (approximate, from IP)`,
          `Page visited: ${path}`,
          `Device: ${device || "Unknown"} · Browser: ${browser || "Unknown"}`,
          `Came from: ${referrer || "Direct visit"}`,
          "",
          "All visits are saved in your admin panel under Visitors.",
          "You get this email only once per visitor IP every 24 hours.",
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error(
        `Visitor email notification failed: Resend API ${response.status} ${errorText}`.trim()
      );
      return false;
    }

    console.log("Visitor email notification sent");
    return true;
  } catch (error) {
    console.error("Visitor email notification failed:", error.message);
    return false;
  }
};
