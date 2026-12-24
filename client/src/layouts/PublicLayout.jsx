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
    <Link to="/" className="font-display text-2xl font-extrabold tracking-tight text-white">
      M<span className="text-teal-400">S</span>
      <span className="text-teal-400">.</span>
    </Link>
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
      <header className="sticky top-0 z-50 border-b border-solid border-white/[0.06] bg-[#070d1a]/85 backdrop-blur-md">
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
              className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#04211d] transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 sm:inline-flex"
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
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#04211d]"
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

      <footer className="border-t border-solid border-white/[0.06] bg-[#050a14]">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row">
          <div className="text-center md:text-left">
            <Logo />
            <p className="mt-2 text-sm text-slate-400">
              Building digital experiences with modern technology.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {profile?.githubUrl && (
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"
                className="rounded-full border border-solid border-white/10 bg-white/[0.04] p-2.5 text-slate-300 transition-colors hover:border-teal-400/50 hover:text-teal-300">
                <Code2 size={18} />
              </a>
            )}
            {profile?.linkedinUrl && (
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"
                className="rounded-full border border-solid border-white/10 bg-white/[0.04] p-2.5 text-slate-300 transition-colors hover:border-teal-400/50 hover:text-teal-300">
                <LinkIcon size={18} />
              </a>
            )}
            {profile?.email && (
              <a href={`mailto:${profile.email}`} aria-label="Email"
                className="rounded-full border border-solid border-white/10 bg-white/[0.04] p-2.5 text-slate-300 transition-colors hover:border-teal-400/50 hover:text-teal-300">
                <Mail size={18} />
              </a>
            )}
          </div>
        </div>
        <div className="border-t border-solid border-white/[0.06] py-5 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {profile?.fullName || "Muhiyadheen Sha"}. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default PublicLayout;
