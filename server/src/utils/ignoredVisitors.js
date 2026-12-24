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

// Remove any already-saved rows for ignored IPs (e.g. the owner's test
// visits from before the exclusion existed). Idempotent; never throws.
export async function cleanupIgnoredVisitorLogs(prisma) {
  try {
    const ips = getIgnoredVisitorIps();
    if (ips.length === 0) return;
    const variants = [...ips, ...ips.map((ip) => `::ffff:${ip}`)];
    const result = await prisma.visitorLog.deleteMany({
      where: { ipAddress: { in: variants } },
    });
    if (result.count > 0) {
      console.log(
        `Visitor tracking: removed ${result.count} ignored-IP visit row(s).`
      );
    }
  } catch (error) {
    console.error("Visitor tracking cleanup failed:", error.message);
  }
}
