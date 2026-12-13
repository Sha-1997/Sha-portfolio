
import { NavLink, Outlet, Link } from "react-router-dom";
import {
  Code2,
  Link as LinkIcon,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import "./PublicLayout.css";

function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Experience", path: "/experience" },
    { name: "Education", path: "/education" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="public-layout">
      <header className="public-header">
        <Link to="/" className="public-logo">
          <span>&lt;</span> Sha<span className="logo-highlight">.</span>
          <span>/&gt;</span>
        </Link>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <nav className={`public-nav ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="public-main">
        <Outlet />
      </main>

      <footer className="public-footer">
        <div className="footer-content">
          <div>
            <Link to="/" className="public-logo">
              <span>&lt;</span> Sha<span className="logo-highlight">.</span>
              <span>/&gt;</span>
            </Link>
            <p>Building digital experiences with modern technology.</p>
          </div>

          <div className="footer-socials">
            <a href="https://github.com/Sha-1997?tab=repositories" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Code2 size={19} />
            </a>
            <a href="https://linkedin.com/in/sha-1997" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkIcon size={19} />
            </a>
            <a href="mailto:moidheensha1997@gmail.com" aria-label="Email">
              <Mail size={19} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Sha. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default PublicLayout;
