
import { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router-dom";

import {
  ArrowRight,
  Code2,
  MapPin,
  Download,
  GitBranch,
  Link,
  Mail,
} from "lucide-react";

import api from "../../lib/api";
import "./Home.css";

function Home() {
  const [profile, setProfile] = useState(null);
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
  }, []);

  if (loading) {
    return (
      <section className="home-section">
        <div className="home-container">
          <p className="home-description">Loading...</p>
        </div>
      </section>
    );
  }

  // Fallback text below is shown only if the API fails or no profile exists.
  const fullName = profile?.fullName || "Muhiyadheen Sha";
  const nameParts = fullName.trim().split(/\s+/);

  const firstName =
    nameParts.length > 1
      ? nameParts.slice(0, -1).join(" ")
      : fullName;

  const lastName =
    nameParts.length > 1
      ? nameParts[nameParts.length - 1]
      : "";

  return (
    <section className="home-section">
      <div className="home-container">

        <div className="home-content">

          <div className="home-status">
            <span className="status-dot"></span>
            Available for opportunities
          </div>

          <p className="home-greeting">Hello, I'm</p>

          <h1>
            {firstName} {lastName && <span>{lastName}</span>}
          </h1>

          <h2>
            {profile?.professionalTitle || "Full Stack Developer"}
          </h2>

          <p className="home-description">
            {profile?.about ||
              "I build modern, responsive and scalable web applications using React, Node.js, JavaScript and database technologies. Passionate about creating practical digital solutions with clean code and great user experiences."}
          </p>

          <div className="home-location">
            <MapPin size={16} />
            {profile?.location || "Dubai, United Arab Emirates"}
          </div>

          <div className="home-buttons">

            <RouterLink
              to="/projects"
              className="home-primary-button"
            >
              View My Projects
              <ArrowRight size={17} />
            </RouterLink>

            <a
              href={profile?.resumeUrl || "/resume.pdf"}
              target={profile?.resumeUrl ? "_blank" : undefined}
              rel={profile?.resumeUrl ? "noreferrer" : undefined}
              download={!profile?.resumeUrl}
              className="home-secondary-button"
            >
              <Download size={17} />
              Download CV
            </a>

          </div>

          <div className="home-socials">

            {profile?.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <GitBranch size={20} />
              </a>
            )}

            {profile?.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Link size={20} />
              </a>
            )}

            {profile?.email && (
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            )}

          </div>

        </div>

        <div className="home-visual">
  <div className="home-image-wrapper">

    <img
      src={profile?.profileImage || "/images/linkedin-photo.png"}
      alt={fullName}
      className="home-profile-image"
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = "/images/linkedin-photo.png";
      }}
    />

    <div className="floating-card floating-card-one">
      <span>4+</span>
      <small>Years Experience</small>
    </div>

    <div className="floating-card floating-card-two">
      <Code2 size={20} />
      <span>Full Stack Development</span>
    </div>

  </div>
</div>

      </div>

      <div className="home-scroll">
        <span></span>
        Scroll to explore
      </div>

    </section>
  );
}

export default Home;
