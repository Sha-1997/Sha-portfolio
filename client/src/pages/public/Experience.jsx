import { useEffect, useState } from "react";
import { BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";

import api from "../../lib/api";
import { card, chip, container, PageHeader, Reveal } from "../../components/public/ui";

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
            }))
          );
          setLoading(false);
        }
        // No database experience yet: keep showing Loading.
      })
      .catch((error) => console.error("Unable to load experience:", error));
  }, []);

  return (
    <section className={`${container} py-16 sm:py-20`}>
      <PageHeader
        label="MY CAREER JOURNEY"
        title="Work"
        highlight="Experience"
        description="My professional journey building web applications across product, agency and government teams."
      />

      {loading ? (
        <p className="mt-14 text-center text-slate-400">Loading experience...</p>
      ) : (
        <div className="relative mx-auto mt-14 max-w-3xl">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[19px] top-2 w-[2px] rounded-full bg-gradient-to-b from-teal-300 via-cyan-400/50 to-transparent shadow-[0_0_16px_rgba(45,212,191,0.75)] sm:left-[23px]"
          />
          <div className="space-y-6">
            {experiences.map((item, index) => (
              <Reveal key={`${item.company}-${index}`} delay={index * 70}>
                <article className="relative pl-14 sm:pl-16">
                  <span className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-solid border-teal-300/60 bg-[#081426] text-teal-200 shadow-[0_0_24px_-4px_rgba(20,184,166,0.95)] backdrop-blur sm:h-12 sm:w-12">
                    <BriefcaseBusiness size={19} />
                  </span>
                  <div className={`${card} p-6 transition-transform duration-300 hover:-translate-y-0.5 sm:p-7`}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        {item.type && <span className={chip}>{item.type}</span>}
                        <h2 className="mt-3 font-display text-xl font-bold text-white">{item.role}</h2>
                        <h3 className="mt-1 font-medium text-teal-300">{item.company}</h3>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          item.current
                            ? "bg-emerald-400/15 text-emerald-300"
                            : "bg-white/[0.06] text-slate-400"
                        }`}
                      >
                        {item.current ? "Current" : "Completed"}
                      </span>
                    </div>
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
                      <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default Experience;
