import { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  ArrowRight,
  Briefcase,
  Code2,
  Download,
  GitBranch,
  Layers,
  Link,
  MonitorSmartphone,
  Rocket,
  Mail,
  MapPin,
} from "lucide-react";

import api from "../../lib/api";
import { container, chip, Loading, Reveal } from "../../components/public/ui";
import { SkillIcon } from "../../components/public/SkillIcon";

/* Key technologies shown first in the hero, in this order, when they exist
   in the database skills. Remaining database skills follow after them. */
const skillPriority = [
  "react.js", "react", "typescript", "javascript", "node.js", "nodejs",
  "laravel", "core php", "php", "wordpress", "tailwind css", "tailwindcss",
  "html5", "html", "css3", "css", "mysql", "postgresql", "codeigniter",
  "rest apis", "docker", "aws", "git", "github", "bootstrap", "jquery",
];

function Home() {
  const [profile, setProfile] = useState(null);
  const [topSkills, setTopSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/profile");
        setProfile(response.data?.data || null);
      } catch (error) {
        console.error("Unable to load profile:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();

    api
      .get("/skills/public")
      .then((response) => {
        const records = response.data?.skills;
        if (Array.isArray(records)) {
          const rank = (skill) => {
            const index = skillPriority.indexOf(
              (skill.name || "").trim().toLowerCase()
            );
            return index === -1 ? skillPriority.length : index;
          };
          setTopSkills(
            [...records]
              .sort(
                (a, b) =>
                  rank(a) - rank(b) ||
                  (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
              )
              .slice(0, 16)
              .map((skill) => skill.name)
          );
        }
      })
      .catch(() => setTopSkills([]));
  }, []);

  // Only database profile data is shown; until it exists, show Loading.
  if (loading || !profile) {
    return <Loading />;
  }

  const fullName = profile.fullName || "";

  // One button, both actions: preview the CV in a new tab AND download it.
  const handleDownloadCv = (event) => {
    event.preventDefault();

    const resumeUrl = profile.resumeUrl;
    if (!resumeUrl) return;

    let previewUrl = resumeUrl;
    let objectUrl = null;

    if (resumeUrl.startsWith("data:")) {
      // Chrome blocks top-level navigation to data: URLs, so convert the
      // stored base64 PDF to a Blob URL that can be previewed and downloaded.
      const [header, base64] = resumeUrl.split(",");
      const mimeType =
        header.match(/data:([^;]+)/)?.[1] || "application/pdf";
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);

      for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
      }

      objectUrl = URL.createObjectURL(
        new Blob([bytes], { type: mimeType })
      );
      previewUrl = objectUrl;
    }

    // Open the preview first, synchronously in the click handler,
    // so popup blockers allow it.
    window.open(previewUrl, "_blank", "noopener,noreferrer");

    // Then trigger the download of the same file.
    const downloadLink = document.createElement("a");
    downloadLink.href = previewUrl;
    downloadLink.download = "Muhiyadheen_Sha_Resume.pdf";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();

    if (objectUrl) {
      // Keep the Blob URL alive long enough for the preview tab to load.
      setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
    }
  };

  return (
    <section className="relative overflow-hidden">
      {/* Premium graphics layer — gradient glows, circuit traces, orbs */}
      <div aria-hidden="true" className="glow-orb -top-44 right-[-8%] h-[540px] w-[540px] bg-teal-500/[0.22]" />
      <div aria-hidden="true" className="glow-orb bottom-[-24%] left-[-12%] h-[480px] w-[480px] bg-cyan-500/[0.16]" style={{ animationDelay: "2.5s" }} />
      <div aria-hidden="true" className="glow-orb left-[38%] top-[30%] h-72 w-72 bg-emerald-400/[0.10]" style={{ animationDelay: "5s" }} />
      <svg aria-hidden="true" className="pointer-events-none absolute -right-6 top-0 h-72 w-72 text-teal-400/25" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M200 30 H120 L95 55 H40" /><path d="M200 70 H150 L125 95 H70" /><path d="M200 115 H165 L140 140 H95" />
        <circle cx="40" cy="55" r="3" fill="currentColor" stroke="none" /><circle cx="70" cy="95" r="3" fill="currentColor" stroke="none" /><circle cx="95" cy="140" r="3" fill="currentColor" stroke="none" />
        <path d="M170 0 V45 L150 65" /><circle cx="150" cy="68" r="3" fill="currentColor" stroke="none" />
      </svg>
      <svg aria-hidden="true" className="pointer-events-none absolute -left-6 bottom-10 h-64 w-64 rotate-180 text-cyan-400/20" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M200 30 H120 L95 55 H40" /><path d="M200 70 H150 L125 95 H70" /><path d="M200 115 H165 L140 140 H95" />
        <circle cx="40" cy="55" r="3" fill="currentColor" stroke="none" /><circle cx="70" cy="95" r="3" fill="currentColor" stroke="none" /><circle cx="95" cy="140" r="3" fill="currentColor" stroke="none" />
      </svg>

      <div className={`${container} relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24`}>
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-solid border-teal-300/45 bg-teal-400/[0.12] px-4 py-1.5 text-xs font-medium text-teal-100 shadow-[0_0_28px_-6px_rgba(20,184,166,0.95)] backdrop-blur">
            <span className="pulse-dot h-2 w-2 rounded-full bg-emerald-400" />
            Open to opportunities in Dubai
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl">
            {fullName}
          </h1>
          <p className="gradient-text-animated mt-3 font-display text-2xl font-bold tracking-tight drop-shadow-[0_0_22px_rgba(45,212,191,0.35)] sm:text-3xl">
            {profile.professionalTitle}
          </p>
          <svg aria-hidden="true" className="mt-2 h-3 w-64 max-w-full text-teal-300/80" viewBox="0 0 260 12" fill="none" preserveAspectRatio="none">
            <path d="M2 9 C 70 2, 190 2, 258 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {profile.about}
          </p>

          {profile.location && (
            <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-slate-400">
              <MapPin size={16} className="text-teal-400" />
              {profile.location}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                onClick={handleDownloadCv}
                className="btn-glow inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-400 via-teal-300 to-cyan-400 px-7 py-3.5 text-sm font-semibold text-[#04211d] transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
              >
                <Download size={17} />
                Download CV
              </a>
            )}
            <RouterLink
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-solid border-teal-200/25 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:border-teal-300/60 hover:bg-teal-400/[0.12] hover:text-teal-100 hover:shadow-[0_0_28px_-8px_rgba(20,184,166,0.9)] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              View Projects
              <ArrowRight size={17} />
            </RouterLink>
          </div>

          {topSkills.length > 0 && (
            <div className="mt-9 flex flex-wrap gap-2.5">
              {topSkills.map((name) => (
                <span key={name} className={chip}>
                  <SkillIcon name={name} size={15} />
                  {name}
                </span>
              ))}
            </div>
          )}

          <div className="mt-9 flex items-center gap-3">
            {profile.githubUrl && (
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"
                className="rounded-full border border-solid border-teal-300/[0.2] bg-white/[0.05] p-2.5 text-slate-300 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-teal-300/60 hover:text-teal-200 hover:shadow-[0_0_20px_-4px_rgba(20,184,166,0.9)]">
                <GitBranch size={18} />
              </a>
            )}
            {profile.linkedinUrl && (
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"
                className="rounded-full border border-solid border-teal-300/[0.2] bg-white/[0.05] p-2.5 text-slate-300 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-teal-300/60 hover:text-teal-200 hover:shadow-[0_0_20px_-4px_rgba(20,184,166,0.9)]">
                <Link size={18} />
              </a>
            )}
            {profile.email && (
              <a href={`mailto:${profile.email}`} aria-label="Email"
                className="rounded-full border border-solid border-teal-300/[0.2] bg-white/[0.05] p-2.5 text-slate-300 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-teal-300/60 hover:text-teal-200 hover:shadow-[0_0_20px_-4px_rgba(20,184,166,0.9)]">
                <Mail size={18} />
              </a>
            )}
            {profile.location && (
              <span className="ml-2 hidden text-sm text-slate-500 sm:inline">
                Based in {profile.location}
              </span>
            )}
          </div>
        </Reveal>

        <Reveal delay={120} className="relative mx-auto w-full max-w-[300px] sm:max-w-sm lg:max-w-none">
          <div aria-hidden="true" className="glow-orb inset-4 bg-teal-500/[0.28]" />
          <div aria-hidden="true" className="orbit-ring absolute -inset-5 rounded-[3rem] border border-dashed border-teal-300/[0.22]" />
          <div aria-hidden="true" className="absolute -inset-2 rounded-[2.4rem] border border-solid border-cyan-300/[0.14]" />
          <div className="photo-frame relative">
            <div>
            {profile.profileImage ? (
              <img
                src={profile.profileImage}
                alt={fullName}
                className="aspect-square w-full object-cover object-top sm:aspect-[4/5]"
              />
            ) : (
              <div className="flex aspect-square w-full items-center justify-center text-slate-500 sm:aspect-[4/5]">
                <Code2 size={48} />
              </div>
            )}
            </div>
          </div>

          <div aria-hidden="true" className="float-soft-slow absolute -left-4 top-6 hidden rounded-2xl border border-solid border-teal-300/[0.22] bg-[#081426]/85 px-4 py-3 font-mono text-[11px] leading-relaxed shadow-[0_18px_45px_-16px_rgba(0,0,0,0.85),0_0_32px_-14px_rgba(20,184,166,0.8)] backdrop-blur-md sm:block lg:-left-14">
            <span className="mb-1.5 flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-red-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-300/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            </span>
            <span className="text-fuchsia-300">const</span> <span className="text-cyan-200">developer</span> <span className="text-slate-400">= {"{"}</span>
            <br />
            <span className="pl-3 text-slate-300">name: <span className="text-teal-200">&apos;{fullName}&apos;</span>,</span>
            <br />
            <span className="pl-3 text-slate-300">stack: [<span className="text-teal-200">&apos;React&apos;</span>, <span className="text-teal-200">&apos;Node.js&apos;</span>],</span>
            <br />
            <span className="pl-3 text-slate-300">passion: <span className="text-teal-200">&apos;Building Products&apos;</span></span>
            <br />
            <span className="text-slate-400">{"}"};</span>
          </div>

          <div className="float-soft absolute -right-2 top-20 sm:top-24 flex items-center gap-3 rounded-2xl border border-solid border-teal-300/[0.28] bg-gradient-to-br from-white/[0.12] to-teal-400/[0.08] px-4 py-3 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.85),0_0_36px_-14px_rgba(20,184,166,0.9)] backdrop-blur-xl sm:-right-6">
            <span className="rounded-xl bg-gradient-to-br from-teal-400/35 to-cyan-400/20 p-2 text-teal-100 shadow-[0_0_18px_-4px_rgba(20,184,166,0.9)]">
              <Briefcase size={20} />
            </span>
            <span>
              <span className="block font-display text-lg font-bold leading-none text-white">4+</span>
              <span className="mt-1 block text-xs text-slate-400">Years Experience</span>
            </span>
          </div>

          {profile.location && (
            <div className="float-soft-delay absolute -left-2 bottom-6 sm:bottom-8 flex items-center gap-3 rounded-2xl border border-solid border-teal-300/[0.28] bg-gradient-to-br from-white/[0.12] to-teal-400/[0.08] px-4 py-3 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.85),0_0_36px_-14px_rgba(20,184,166,0.9)] backdrop-blur-xl sm:-left-6">
              <span className="rounded-xl bg-gradient-to-br from-teal-400/35 to-cyan-400/20 p-2 text-teal-100 shadow-[0_0_18px_-4px_rgba(20,184,166,0.9)]">
                <MapPin size={20} />
              </span>
              <span>
                <span className="block font-display text-base font-bold leading-none text-white">
                  {profile.location}
                </span>
                <span className="mt-1 block text-xs text-slate-400">
                  Available for On-site &amp; Remote
                </span>
              </span>
            </div>
          )}
        </Reveal>
      </div>

      <div className={`${container} relative pb-16 sm:pb-20`}>
        <Reveal>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-solid border-teal-300/[0.16] bg-teal-300/[0.12] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85),0_0_44px_-20px_rgba(20,184,166,0.7)] backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <Code2 size={22} />, title: "Clean Code", text: "Maintainable & Scalable" },
              { icon: <MonitorSmartphone size={22} />, title: "Responsive Design", text: "Mobile-First Approach" },
              { icon: <Rocket size={22} />, title: "Performance", text: "Fast & Optimized" },
              { icon: <Layers size={22} />, title: "Modern Stack", text: "React • Node • Laravel" },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 bg-[#081426]/85 p-6 transition-colors hover:bg-[#0a1a30]/90">
                <span className="rounded-xl bg-gradient-to-br from-teal-400/30 to-cyan-400/[0.15] p-2.5 text-teal-200 shadow-[0_0_20px_-6px_rgba(20,184,166,0.9)]">
                  {item.icon}
                </span>
                <span>
                  <span className="block font-display font-bold text-white">{item.title}</span>
                  <span className="mt-1 block text-sm text-slate-400">{item.text}</span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Home;
