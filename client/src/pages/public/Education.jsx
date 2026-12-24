import { useEffect, useState } from "react";
import {
  GraduationCap,
  CalendarDays,
  MapPin,
  Award,
} from "lucide-react";

import api from "../../lib/api";
import "./Education.css";

// Shown only if the API fails or the database is still empty.
const fallbackEducation = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "APJ Abdul Kalam Technological University",
    location: "Kerala, India",
    period: "2018 - 2020",
    grade: "",
    description:
      "Postgraduate education focused on computer applications, software development, programming and advanced computing concepts.",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Mahatma Gandhi University",
    location: "Kerala, India",
    period: "2015 - 2018",
    grade: "",
    description:
      "Undergraduate education covering computer science fundamentals, programming, databases and application development.",
  },
];

const formatPeriod = (item) => {
  const start = item.startDate
    ? new Date(item.startDate).getFullYear()
    : "";
  const end = item.current
    ? "Present"
    : item.endDate
      ? new Date(item.endDate).getFullYear()
      : "";
  return [start, end].filter(Boolean).join(" - ");
};

function Education() {
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/education/public")
      .then((response) => {
        const records = response.data?.data;
        if (Array.isArray(records) && records.length > 0) {
          setEducation(
            records.map((item) => ({
              degree: item.fieldOfStudy
                ? `${item.degree} - ${item.fieldOfStudy}`
                : item.degree,
              institution: item.institution,
              location: item.location || "",
              period: formatPeriod(item),
              grade: item.grade || "",
              description: item.description || "",
            }))
          );
        } else {
          setEducation(fallbackEducation);
        }
      })
      .catch(() => {
        setEducation(fallbackEducation);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section className="education-section">
      <div className="education-container">
        <div className="education-heading">
          <span>MY ACADEMIC BACKGROUND</span>
          <h1>My <strong>Education</strong></h1>
          <p>
            My academic qualifications and educational journey.
          </p>
        </div>

        <div className="education-list">
          {loading && <p>Loading education...</p>}
          {!loading && education.map((item, index) => (
            <article className="education-card" key={index}>
              <div className="education-icon">
                <GraduationCap size={30} />
              </div>

              <div className="education-content">
                <span className="education-number">
                  EDUCATION 0{index + 1}
                </span>

                <h2>{item.degree}</h2>
                <h3>{item.institution}</h3>

                <div className="education-meta">
                  {item.period && (
                    <span>
                      <CalendarDays size={15} />
                      {item.period}
                    </span>
                  )}

                  {item.location && (
                    <span>
                      <MapPin size={15} />
                      {item.location}
                    </span>
                  )}
                </div>

                <p>{item.description}</p>

                {item.grade && (
                  <div className="education-grade">
                    <Award size={16} />
                    {item.grade}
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

export default Education;
