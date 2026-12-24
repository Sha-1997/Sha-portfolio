import { useEffect, useState } from "react";
import { Award, CalendarDays, GraduationCap, MapPin } from "lucide-react";

import api from "../../lib/api";
import { card, container, PageHeader, Reveal } from "../../components/public/ui";

const formatPeriod = (item) => {
  const start = item.startDate ? new Date(item.startDate).getFullYear() : "";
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
          setLoading(false);
        }
        // No database education yet: keep showing Loading.
      })
      .catch((error) => console.error("Unable to load education:", error));
  }, []);

  return (
    <section className={`${container} py-16 sm:py-20`}>
      <PageHeader
        label="MY ACADEMIC BACKGROUND"
        title="My"
        highlight="Education"
        description="My academic qualifications and educational journey."
      />

      {loading ? (
        <p className="mt-14 text-center text-slate-400">Loading education...</p>
      ) : (
        <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          {education.map((item, index) => (
            <Reveal key={`${item.institution}-${index}`} delay={index * 80}>
              <article className={`${card} h-full p-7 transition-transform duration-300 hover:-translate-y-1`}>
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-xl bg-gradient-to-br from-teal-400/35 to-cyan-400/20 p-3 text-teal-100 shadow-[0_0_22px_-6px_rgba(20,184,166,0.95)]">
                    <GraduationCap size={26} />
                  </span>
                  <span className="font-display text-sm font-bold text-slate-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-xl font-bold leading-snug text-white">
                  {item.degree}
                </h2>
                <h3 className="mt-1.5 font-medium text-teal-300">{item.institution}</h3>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
                  {item.period && (
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays size={15} className="text-teal-400" />
                      {item.period}
                    </span>
                  )}
                  {item.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={15} className="text-teal-400" />
                      {item.location}
                    </span>
                  )}
                </div>
                {item.description && (
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{item.description}</p>
                )}
                {item.grade && (
                  <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-teal-400/10 px-3.5 py-1.5 text-xs font-semibold text-teal-200">
                    <Award size={14} />
                    {item.grade}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}

export default Education;
