import { useEffect, useState } from "react";
import { Code2, Database, Server, Wrench } from "lucide-react";

import api from "../../lib/api";
import { card, container, PageHeader, Reveal } from "../../components/public/ui";
import { SkillIcon } from "../../components/public/SkillIcon";

const categoryIcon = (title) => {
  const t = title.toLowerCase();
  if (t.includes("back") || t.includes("server")) return <Server size={24} />;
  if (t.includes("data")) return <Database size={24} />;
  if (t.includes("tool") || t.includes("platform")) return <Wrench size={24} />;
  return <Code2 size={24} />;
};

function Skills() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/skills/public")
      .then((response) => {
        const records = response.data?.skills;
        if (Array.isArray(records) && records.length > 0) {
          const grouped = [];
          for (const skill of records) {
            const title = skill.category || "Skills";
            let group = grouped.find((g) => g.title === title);
            if (!group) {
              group = { title, icon: categoryIcon(title), skills: [] };
              grouped.push(group);
            }
            group.skills.push({ name: skill.name, level: skill.level ?? 0 });
          }
          setCategories(grouped);
          setLoading(false);
        }
        // No database skills yet: keep showing Loading.
      })
      .catch((error) => console.error("Unable to load skills:", error));
  }, []);

  return (
    <section className={`${container} py-16 sm:py-20`}>
      <PageHeader
        label="MY TECHNICAL EXPERTISE"
        title="My"
        highlight="Skills"
        description="Technologies and tools I use to build modern web applications."
      />

      {loading ? (
        <p className="mt-14 text-center text-slate-400">Loading skills...</p>
      ) : (
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {categories.map((category, index) => (
            <Reveal key={category.title} delay={index * 80}>
              <div className={`${card} h-full p-7`}>
                <div className="flex items-center gap-4">
                  <span className="rounded-xl bg-gradient-to-br from-teal-400/35 to-cyan-400/20 p-3 text-teal-100 shadow-[0_0_22px_-6px_rgba(20,184,166,0.95)]">{category.icon}</span>
                  <h2 className="font-display text-xl font-bold text-white">{category.title}</h2>
                </div>
                <div className="mt-7 space-y-5">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="inline-flex items-center gap-2 font-medium text-slate-200">
                          <SkillIcon name={skill.name} size={17} />
                          {skill.name}
                        </span>
                        <span className="text-teal-300">{skill.level}%</span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full border border-solid border-teal-300/[0.12] bg-white/[0.07]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-teal-400 via-teal-300 to-cyan-300 shadow-[0_0_14px_rgba(45,212,191,0.85)]"
                          style={{ width: `${Math.min(100, Math.max(0, skill.level))}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}

export default Skills;
