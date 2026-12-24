// IPs whose visits are never saved or emailed (the site owner's own IP).
// Add more via the IGNORED_VISITOR_IPS env var (comma-separated) in Railway;
// the default below works without any extra configuration.
const DEFAULT_IGNORED_IPS = ["86.98.197.252"];

export function normalizeIp(ip) {
  if (!ip) return "";
  let value = String(ip).split(",")[0].trim().toLowerCase();
  if (value.startsWith("::ffff:")) value = value.slice("::ffff:".length);
  return value;
}

export function getIgnoredVisitorIps() {
  const fromEnv = (process.env.IGNORED_VISITOR_IPS || "")
    .split(",")
    .map((ip) => normalizeIp(ip))
    .filter(Boolean);
  return [...new Set([...DEFAULT_IGNORED_IPS.map(normalizeIp), ...fromEnv])];
}

export function isIgnoredVisitorIp(ip) {
  return getIgnoredVisitorIps().includes(normalizeIp(ip));
}

// One-time reset requested by the owner on 2026-12-24: clear every visit
// saved before this cutoff (they were all test rows). Visits after the
// cutoff are real and are kept, so restarts never delete new data.
const VISITOR_RESET_CUTOFF = new Date("2026-12-24T08:30:00Z");

// Remove pre-cutoff rows plus any rows for ignored IPs (the owner's own
// visits, whenever they were saved). Idempotent; never throws.
export async function cleanupIgnoredVisitorLogs(prisma) {
  try {
    const ips = getIgnoredVisitorIps();
    const variants = [...ips, ...ips.map((ip) => `::ffff:${ip}`)];
    const result = await prisma.visitorLog.deleteMany({
      where: {
        OR: [
          { createdAt: { lt: VISITOR_RESET_CUTOFF } },
          ...(variants.length ? [{ ipAddress: { in: variants } }] : []),
        ],
      },
    });
    if (result.count > 0) {
      console.log(
        `Visitor tracking: removed ${result.count} old/ignored visit row(s).`
      );
    }
  } catch (error) {
    console.error("Visitor tracking cleanup failed:", error.message);
  }
}
