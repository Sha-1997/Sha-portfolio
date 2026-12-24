import { prisma } from "../config/prisma.js";
import { sendVisitorNotification } from "../utils/mailer.js";
import { isIgnoredVisitorIp } from "../utils/ignoredVisitors.js";

// Best-effort visitor tracking: who visited, from where, and when.
// Only approximate IP-based location is stored, never identity.

function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || "unknown";
}

function isPrivateIp(ip) {
  return (
    !ip ||
    ip === "unknown" ||
    ip === "::1" ||
    ip.startsWith("127.") ||
    ip.startsWith("10.") ||
    ip.startsWith("192.168.") ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(ip) ||
    ip.startsWith("::ffff:127.") ||
    ip.startsWith("fc") ||
    ip.startsWith("fd") ||
    ip.startsWith("fe80")
  );
}

function parseDevice(userAgent = "") {
  if (/ipad|tablet/i.test(userAgent)) return "Tablet";
  if (/mobi|iphone|android/i.test(userAgent)) return "Mobile";
  return "Desktop";
}

function parseBrowser(userAgent = "") {
  if (/edg\//i.test(userAgent)) return "Edge";
  if (/opr\/|opera/i.test(userAgent)) return "Opera";
  if (/chrome|crios/i.test(userAgent)) return "Chrome";
  if (/firefox|fxios/i.test(userAgent)) return "Firefox";
  if (/safari/i.test(userAgent)) return "Safari";
  return "Other";
}

async function lookupLocation(ip) {
  if (isPrivateIp(ip)) return { country: null, city: null };
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2000);
    const response = await fetch(
      `http://ip-api.com/json/${encodeURIComponent(ip)}?fields=status,country,city`,
      { signal: controller.signal }
    );
    clearTimeout(timeout);
    if (!response.ok) return { country: null, city: null };
    const data = await response.json();
    if (data.status !== "success") return { country: null, city: null };
    return {
      country: data.country ? String(data.country).slice(0, 100) : null,
      city: data.city ? String(data.city).slice(0, 100) : null,
    };
  } catch {
    return { country: null, city: null };
  }
}

// PUBLIC: record a page visit (fire-and-forget from the client)
export const createVisit = async (req, res) => {
  try {
    const ipAddress = String(getClientIp(req)).slice(0, 64);
    const path = String(req.body?.path || "/").slice(0, 255);
    const referrer = req.body?.referrer
      ? String(req.body.referrer).slice(0, 500)
      : req.headers.referer
        ? String(req.headers.referer).slice(0, 500)
        : null;
    const userAgent = req.headers["user-agent"]
      ? String(req.headers["user-agent"]).slice(0, 500)
      : null;

    // Never track admin pages
    if (path.startsWith("/admin")) {
      return res.status(200).json({ success: true, skipped: true });
    }

    // Never save or email the site owner's own visits
    if (isIgnoredVisitorIp(ipAddress)) {
      return res.status(200).json({ success: true, skipped: true });
    }

    const { country, city } = await lookupLocation(ipAddress);
    const device = parseDevice(userAgent || "");
    const browser = parseBrowser(userAgent || "");

    // Email only for a new IP, or first visit from this IP in 24 hours
    const seenRecently = await prisma.visitorLog.findFirst({
      where: {
        ipAddress,
        createdAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
      },
      select: { id: true },
    });

    const visit = await prisma.visitorLog.create({
      data: {
        ipAddress,
        path,
        referrer,
        userAgent,
        device,
        browser,
        country,
        city,
      },
    });

    if (!seenRecently) {
      // Fire-and-forget: mail failure never blocks the response
      sendVisitorNotification({
        ipAddress,
        path,
        referrer,
        device,
        browser,
        country,
        city,
        visitedAt: visit.createdAt,
      }).catch(() => {});
    }

    return res.status(201).json({ success: true });
  } catch (error) {
    console.error("Create visit error:", error);
    // Tracking must never break the visitor's experience
    return res.status(200).json({ success: false });
  }
};

// ADMIN: latest visits + totals
export const getVisits = async (req, res) => {
  try {
    const startOfTodayDubai = new Date(
      new Date().toLocaleString("en-US", { timeZone: "Asia/Dubai" })
    );
    startOfTodayDubai.setHours(0, 0, 0, 0);
    // Convert Dubai midnight back to UTC (Dubai is UTC+4, no DST)
    const todayStartUtc = new Date(startOfTodayDubai.getTime() - 4 * 60 * 60 * 1000);

    const [visits, total, today] = await Promise.all([
      prisma.visitorLog.findMany({
        orderBy: { createdAt: "desc" },
        take: 200,
      }),
      prisma.visitorLog.count(),
      prisma.visitorLog.count({
        where: { createdAt: { gte: todayStartUtc } },
      }),
    ]);

    return res.status(200).json({
      success: true,
      data: visits,
      total,
      today,
    });
  } catch (error) {
    console.error("Get visits error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch visitor logs",
    });
  }
};
