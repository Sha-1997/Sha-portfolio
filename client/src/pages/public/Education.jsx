import { useEffect, useState } from "react";
import {
  GraduationCap,
  CalendarDays,
  MapPin,
  Award,
} from "lucide-react";
import api from "../../lib/api";
import "./Education.css";

function Education() {
  // const education = [
  //   {
  //     degree: "Master of Computer Applications (MCA)",
  //     institution: "APJ Abdul Kalam Technological University",
  //     location: "Kerala, India",
  //     period: "Verify study period",
  //     grade: "",
  //     description:
  //       "Postgraduate education focused on computer applications, software development, programming and advanced computing concepts.",
  //   },
  //   {
  //     degree: "Bachelor of Computer Applications (BCA)",
  //     institution: "Mahatma Gandhi University",
  //     location: "Kerala, India",
  //     period: "Verify study period",
  //     grade: "",
  //     description:
  //       "Undergraduate education covering computer science fundamentals, programming, databases and application development.",
  //   },
  // ];
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetcheducation = async () => {
      try {
        const response = await api.get("/education/public");
        const data = response.data?.education;
        setEducation(Array.isArray(data) ? data : []);
      } catch (err) {
        setError("Unable to load education. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetcheducation();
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
        sasdasda
        {loading && <p className="education-message">Loading education...</p>}
        {!loading && error && (
                  <p className="education-message">{error}</p>
                )}

        <div className="education-list">
          {education.map((item, index) => (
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
                  <span>
                    <CalendarDays size={15} />
                    {item.period}
                  </span>

                  <span>
                    <MapPin size={15} />
                    {item.location}
                  </span>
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
