import {
  Bot,
  Briefcase,
  CalendarCheck,
  Code2,
  Globe,
  GraduationCap,
  Landmark,
  Users,
} from "lucide-react";

// Themed cover visual for projects that have no imageUrl in the database.
// Each project gets a distinct icon, label and gradient variant in the
// Dark Premium (dark navy / teal) theme. If an admin sets an imageUrl,
// Projects.jsx renders that image instead of this cover.
const COVERS = [
  {
    match: /recruit|ai/i,
    Icon: Bot,
    label: "AI · RECRUITMENT",
    glow: "rgba(45,212,191,0.40)",
    glow2: "rgba(34,211,238,0.30)",
    base: "linear-gradient(135deg,#0c2b33,#071224)",
  },
  {
    match: /booking|khalifa/i,
    Icon: CalendarCheck,
    label: "BOOKING SYSTEM",
    glow: "rgba(34,211,238,0.40)",
    glow2: "rgba(56,189,248,0.28)",
    base: "linear-gradient(135deg,#0a2540,#071224)",
  },
  {
    match: /student|alumni|card/i,
    Icon: GraduationCap,
    label: "STUDENT PORTAL",
    glow: "rgba(45,212,191,0.34)",
    glow2: "rgba(52,211,153,0.28)",
    base: "linear-gradient(135deg,#0b2e2a,#071224)",
  },
  {
    match: /career|job/i,
    Icon: Briefcase,
    label: "CAREER PLATFORM",
    glow: "rgba(56,189,248,0.38)",
    glow2: "rgba(45,212,191,0.26)",
    base: "linear-gradient(135deg,#0d2138,#071224)",
  },
  {
    match: /faculty/i,
    Icon: Users,
    label: "FACULTY MANAGEMENT",
    glow: "rgba(34,211,238,0.34)",
    glow2: "rgba(129,140,248,0.26)",
    base: "linear-gradient(135deg,#12203d,#071224)",
  },
  {
    match: /government|financial|finance/i,
    Icon: Landmark,
    label: "GOVERNMENT · FINANCE",
    glow: "rgba(52,211,153,0.34)",
    glow2: "rgba(34,211,238,0.26)",
    base: "linear-gradient(135deg,#0a2a24,#071224)",
  },
  {
    match: /portfolio/i,
    Icon: Globe,
    label: "PORTFOLIO WEBSITE",
    glow: "rgba(45,212,191,0.42)",
    glow2: "rgba(34,211,238,0.32)",
    base: "linear-gradient(135deg,#0c2b33,#050d1d)",
  },
];

const FALLBACK = {
  Icon: Code2,
  label: "WEB APPLICATION",
  glow: "rgba(45,212,191,0.35)",
  glow2: "rgba(34,211,238,0.28)",
  base: "linear-gradient(135deg,#0d2138,#071224)",
};

function initials(title = "") {
  return title
    .split(/\s+/)
    .filter((word) => /^[A-Za-z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

function ProjectCover({ project }) {
  const cover =
    COVERS.find((item) => item.match.test(project.title || "")) || FALLBACK;
  const { Icon } = cover;

  return (
    <div
      aria-hidden="true"
      className="relative flex h-44 w-full items-center overflow-hidden"
      style={{
        background: `radial-gradient(420px 200px at 18% 0%, ${cover.glow}, transparent 60%), radial-gradient(380px 220px at 92% 112%, ${cover.glow2}, transparent 60%), ${cover.base}`,
      }}
    >
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(94,234,212,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(94,234,212,0.55) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse 90% 90% at 50% 40%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 90% at 50% 40%, black 30%, transparent 100%)",
        }}
      />
      {/* Circuit traces */}
      <svg
        className="absolute right-0 top-0 h-full w-1/2 text-teal-300/25"
        viewBox="0 0 200 176"
        fill="none"
        preserveAspectRatio="xMaxYMid slice"
      >
        <path d="M200 30 H120 L96 54 H40" stroke="currentColor" strokeWidth="1.5" />
        <path d="M200 78 H150 L128 100 H84" stroke="currentColor" strokeWidth="1.5" />
        <path d="M200 138 H132 L110 116" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="40" cy="54" r="3.5" fill="currentColor" />
        <circle cx="84" cy="100" r="3.5" fill="currentColor" />
        <circle cx="110" cy="116" r="3.5" fill="currentColor" />
        <circle cx="168" cy="30" r="2.5" fill="currentColor" />
        <circle cx="176" cy="138" r="2.5" fill="currentColor" />
      </svg>
      {/* Watermark initials */}
      <span className="font-display pointer-events-none absolute -right-1 bottom-0 select-none text-[92px] font-extrabold leading-none text-white/[0.05]">
        {initials(project.title)}
      </span>

      <div className="relative z-10 flex items-center gap-4 px-6">
        <span className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-2xl border border-solid border-teal-300/30 bg-white/[0.06] text-teal-200 shadow-[0_0_36px_rgba(45,212,191,0.35)] backdrop-blur transition-transform duration-300 group-hover:scale-110">
          <Icon size={34} strokeWidth={1.7} />
        </span>
        <span className="text-[11px] font-bold tracking-[0.22em] text-teal-200/90">
          {cover.label}
        </span>
      </div>

      {/* Bottom fade into card */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/25 to-transparent" />
    </div>
  );
}

export default ProjectCover;
