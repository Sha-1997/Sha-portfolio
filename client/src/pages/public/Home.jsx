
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

  // Only database profile data is shown; until it exists, show Loading.
  if (loading || !profile) {
    return (
      <section className="home-section">
        <div className="home-container">
          <p className="home-description">Loading...</p>
        </div>
      </section>
    );
  }

  const fullName = profile.fullName || "";
  const nameParts = fullName.trim().split(/\s+/).filter(Boolean);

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
            {profile.professionalTitle}
          </h2>

          <p className="home-description">
            {profile.about}
          </p>

          <div className="home-location">
            <MapPin size={16} />
            {profile.location}
          </div>

          <div className="home-buttons">

            <RouterLink
              to="/projects"
              className="home-primary-button"
            >
              View My Projects
              <ArrowRight size={17} />
            </RouterLink>

            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                {...(profile.resumeUrl.startsWith("data:")
                  ? { download: "Muhiyadheen_Sha_Resume.pdf" }
                  : {})}
                className="home-secondary-button"
              >
                <Download size={17} />
                Download CV
              </a>
            )}

          </div>

          <div className="home-socials">

            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <GitBranch size={20} />
              </a>
            )}

            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Link size={20} />
              </a>
            )}

            {profile.email && (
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

    {profile.profileImage && (
      <img
        src={profile.profileImage}
        alt={fullName}
        className="home-profile-image"
      />
    )}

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
