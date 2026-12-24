import { useEffect, useState } from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import { ArrowRight, Code2, Link as LinkIcon, Mail, Menu, X } from "lucide-react";

import api from "../lib/api";
import "../public.css";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Experience", path: "/experience" },
  { name: "Education", path: "/education" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

function Logo() {
  return (
    <Link to="/" className="font-display text-[28px] font-extrabold tracking-tight text-white drop-shadow-[0_0_14px_rgba(45,212,191,0.45)]">
      M<span className="gradient-text-animated">S</span>
      <span className="text-teal-300">.</span>
    </Link>
  );
}

function WhatsAppIcon({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
    </svg>
  );
}

function FloatingContact({ profile }) {
  const email = profile?.email || "moidheensha1997@gmail.com";
  const phoneDigits = (profile?.phone || "").replace(/\D/g, "");
  const whatsappNumber = phoneDigits.length >= 9 ? phoneDigits : "971544749814";
  const whatsappText = encodeURIComponent(
    "Hi Muhiyadheen, I saw your portfolio and would like to connect."
  );

  const buttonClass =
    "group relative flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.7)] transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300";
  const labelClass =
    "pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full border border-solid border-white/10 bg-[#0a1626]/95 px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg backdrop-blur transition-all duration-300 group-hover:opacity-100";

  return (
    <div
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={`mailto:${email}`}
        aria-label="Send Email"
        className={`${buttonClass} bg-gradient-to-br from-teal-400 to-cyan-500 shadow-[0_10px_30px_-8px_rgba(20,184,166,0.8)]`}
      >
        <span className={labelClass}>Send Email</span>
        <Mail size={24} />
      </a>
      <a
        href={`https://wa.me/${whatsappNumber}?text=${whatsappText}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className={`${buttonClass} fab-pulse bg-[#25D366]`}
      >
        <span className={labelClass}>Chat on WhatsApp</span>
        <WhatsAppIcon size={28} />
      </a>
    </div>
  );
}

function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api
      .get("/profile")
      .then((response) => setProfile(response.data?.data || null))
      .catch(() => setProfile(null));
  }, []);

  return (
    <div className="public-site">
      <header className="sticky top-0 z-50 border-b border-solid border-teal-300/[0.12] bg-[#050b16]/80 shadow-[0_12px_40px_-18px_rgba(20,184,166,0.45)] backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                    isActive ? "text-white" : "text-slate-400 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}
                    {isActive && (
                      <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="btn-glow hidden items-center gap-2 rounded-full bg-gradient-to-r from-teal-400 via-teal-300 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#04211d] transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 sm:inline-flex"
            >
              Hire Me <ArrowRight size={16} />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              className="inline-flex cursor-pointer rounded-lg border border-solid border-white/10 bg-white/[0.04] p-2 text-slate-200 lg:hidden"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-solid border-white/[0.06] px-5 pb-5 pt-3 lg:hidden" aria-label="Mobile">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isActive ? "bg-white/[0.06] text-white" : "text-slate-400"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="btn-glow mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-400 via-teal-300 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#04211d]"
              >
                Hire Me <ArrowRight size={16} />
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="relative overflow-hidden border-t border-solid border-teal-300/[0.12] bg-gradient-to-b from-[#06101f]/90 to-[#030711]">
        <div aria-hidden="true" className="glow-orb -top-24 left-1/2 h-56 w-[520px] -translate-x-1/2 bg-teal-500/[0.14]" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row">
          <div className="text-center md:text-left">
            <Logo />
            <p className="mt-2 text-sm text-slate-400">
              Building digital experiences with modern technology.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {profile?.githubUrl && (
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"
                className="rounded-full border border-solid border-teal-300/[0.18] bg-white/[0.05] p-2.5 text-slate-300 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-teal-300/60 hover:text-teal-200 hover:shadow-[0_0_20px_-4px_rgba(20,184,166,0.9)]">
                <Code2 size={18} />
              </a>
            )}
            {profile?.linkedinUrl && (
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"
                className="rounded-full border border-solid border-teal-300/[0.18] bg-white/[0.05] p-2.5 text-slate-300 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-teal-300/60 hover:text-teal-200 hover:shadow-[0_0_20px_-4px_rgba(20,184,166,0.9)]">
                <LinkIcon size={18} />
              </a>
            )}
            {profile?.email && (
              <a href={`mailto:${profile.email}`} aria-label="Email"
                className="rounded-full border border-solid border-teal-300/[0.18] bg-white/[0.05] p-2.5 text-slate-300 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-teal-300/60 hover:text-teal-200 hover:shadow-[0_0_20px_-4px_rgba(20,184,166,0.9)]">
                <Mail size={18} />
              </a>
            )}
          </div>
        </div>
        <div className="border-t border-solid border-white/[0.06] py-5 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {profile?.fullName || "Muhiyadheen Sha"}. All rights reserved.
        </div>
      </footer>

      <FloatingContact profile={profile} />
    </div>
  );
}

export default PublicLayout;
