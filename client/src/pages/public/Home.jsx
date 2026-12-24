import { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  ArrowRight,
  Briefcase,
  Code2,
  Download,
  GitBranch,
  Link,
  Mail,
  MapPin,
} from "lucide-react";

import api from "../../lib/api";
import { container, chip, Loading, Reveal } from "../../components/public/ui";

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
          setTopSkills(
            [...records]
              .sort((a, b) => (b.level ?? 0) - (a.level ?? 0))
              .slice(0, 5)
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
      {/* Subtle glows only — premium, not graphics-heavy */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-[-10%] h-[480px] w-[480px] rounded-full bg-teal-500/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-[-20%] left-[-12%] h-[420px] w-[420px] rounded-full bg-cyan-500/[0.07] blur-3xl" />

      <div className={`${container} relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24`}>
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-solid border-teal-400/30 bg-teal-400/10 px-4 py-1.5 text-xs font-medium text-teal-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Open to opportunities in Dubai
          </span>

          <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
            {fullName}
          </h1>
          <p className="mt-3 bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text font-display text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
            {profile.professionalTitle}
          </p>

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
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 px-7 py-3.5 text-sm font-semibold text-[#04211d] shadow-[0_12px_35px_-10px_rgba(20,184,166,0.7)] transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
              >
                <Download size={17} />
                Download CV
              </a>
            )}
            <RouterLink
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-solid border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-teal-400/50 hover:text-teal-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              View Projects
              <ArrowRight size={17} />
            </RouterLink>
          </div>

          {topSkills.length > 0 && (
            <div className="mt-9 flex flex-wrap gap-2.5">
              {topSkills.map((name) => (
                <span key={name} className={chip}>
                  <Code2 size={13} className="text-teal-400" />
                  {name}
                </span>
              ))}
            </div>
          )}

          <div className="mt-9 flex items-center gap-3">
            {profile.githubUrl && (
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"
                className="rounded-full border border-solid border-white/10 bg-white/[0.04] p-2.5 text-slate-300 transition-colors hover:border-teal-400/50 hover:text-teal-300">
                <GitBranch size={18} />
              </a>
            )}
            {profile.linkedinUrl && (
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"
                className="rounded-full border border-solid border-white/10 bg-white/[0.04] p-2.5 text-slate-300 transition-colors hover:border-teal-400/50 hover:text-teal-300">
                <Link size={18} />
              </a>
            )}
            {profile.email && (
              <a href={`mailto:${profile.email}`} aria-label="Email"
                className="rounded-full border border-solid border-white/10 bg-white/[0.04] p-2.5 text-slate-300 transition-colors hover:border-teal-400/50 hover:text-teal-300">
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

        <Reveal delay={120} className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div aria-hidden="true" className="absolute inset-6 rounded-[2rem] bg-teal-500/15 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-solid border-white/10 bg-white/[0.04]">
            {profile.profileImage ? (
              <img
                src={profile.profileImage}
                alt={fullName}
                className="aspect-[4/5] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[4/5] w-full items-center justify-center text-slate-500">
                <Code2 size={48} />
              </div>
            )}
          </div>

          <div className="float-soft absolute -right-3 top-8 flex items-center gap-3 rounded-2xl border border-solid border-white/10 bg-[#0c1628]/90 px-4 py-3 shadow-xl backdrop-blur sm:-right-6">
            <span className="rounded-xl bg-teal-400/15 p-2 text-teal-300">
              <Briefcase size={20} />
            </span>
            <span>
              <span className="block font-display text-lg font-bold leading-none text-white">4+</span>
              <span className="mt-1 block text-xs text-slate-400">Years Experience</span>
            </span>
          </div>

          {profile.location && (
            <div className="absolute -left-3 bottom-8 flex items-center gap-3 rounded-2xl border border-solid border-white/10 bg-[#0c1628]/90 px-4 py-3 shadow-xl backdrop-blur sm:-left-6">
              <span className="rounded-xl bg-teal-400/15 p-2 text-teal-300">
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
    </section>
  );
}

export default Home;
