
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
} from "lucide-react";

import api from "../../lib/api";
import "./Experience.css";

const formatPeriod = (item) => {
  const fmt = (d) =>
    d
      ? new Date(d).toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        })
      : "";
  const end = item.current ? "Present" : fmt(item.endDate);
  return [fmt(item.startDate), end].filter(Boolean).join(" \u2013 ");
};

function Experience() {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    api
      .get("/experience/public")
      .then((response) => {
        const records = response.data?.experiences;
        if (Array.isArray(records) && records.length > 0) {
          setExperiences(
            records.map((item) => ({
              role: item.jobTitle,
              company: item.company,
              location: item.location || "",
              period: formatPeriod(item),
              type: item.employmentType || "",
              current: Boolean(item.current),
              description: item.description || "",
              responsibilities: [],
              technologies: [],
            }))
          );
          setLoading(false);
        }
        // No database experience yet: keep showing Loading.
      })
      .catch((error) => console.error("Unable to load experience:", error));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="experience-section">
      <div className="experience-container">
        <div className="experience-heading">
          <span>MY CAREER JOURNEY</span>
          <h1>Work <strong>Experience</strong></h1>
          <p>
            My professional journey and experience in software development.
          </p>
        </div>

        {loading && <p>Loading experience...</p>}
        <div className="experience-timeline">
          {!loading && experiences.map((item, index) => (
            <article className="experience-card" key={index}>
              <div className="timeline-marker">
                <BriefcaseBusiness size={19} />
              </div>

              <div className="experience-card-content">
                <div className="experience-top">
                  <div>
                    <span className="experience-type">{item.type}</span>
                    <h2>{item.role}</h2>
                    <h3>{item.company}</h3>
                  </div>

                  <span className="experience-status">
                    {item.current ? "Current" : "Completed"}
                  </span>
                </div>

                <div className="experience-meta">
                  <span>
                    <CalendarDays size={15} />
                    {item.period}
                  </span>

                  <span>
                    <MapPin size={15} />
                    {item.location}
                  </span>
                </div>

                <p className="experience-description">
                  {item.description}
                </p>

                {item.responsibilities?.length > 0 && (
                <ul className="experience-responsibilities">
                  {item.responsibilities.map((responsibility, i) => (
                    <li key={i}>{responsibility}</li>
                  ))}
                </ul>
                )}

                {item.technologies?.length > 0 && (
                <div className="experience-technologies">
                  {item.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
