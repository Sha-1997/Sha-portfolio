import { useEffect, useState } from "react";
import { Code2, Database, Layers, Monitor } from "lucide-react";

import api from "../../lib/api";
import { card, container, Loading, PageHeader, Reveal } from "../../components/public/ui";

const strengths = [
  {
    icon: <Code2 size={24} />,
    title: "Frontend Development",
    description:
      "Building responsive and user-friendly interfaces using React, JavaScript, HTML and CSS.",
  },
  {
    icon: <Database size={24} />,
    title: "Backend Development",
    description:
      "Developing APIs, server-side applications and database-driven solutions.",
  },
  {
    icon: <Monitor size={24} />,
    title: "Full Stack Solutions",
    description:
      "Connecting frontend and backend technologies to build complete web applications.",
  },
  {
    icon: <Layers size={24} />,
    title: "Problem Solving",
    description:
      "Writing maintainable code and solving practical software development challenges.",
  },
];

function About() {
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
    return <Loading />;
  }

  const details = [
    { label: "Location", value: profile.location },
    { label: "Experience", value: "4+ Years" },
    { label: "Education", value: "Master of Computer Applications" },
    { label: "Specialization", value: profile.professionalTitle },
  ].filter((item) => item.value);

  return (
    <section className={`${container} py-16 sm:py-20`}>
      <PageHeader
        label="GET TO KNOW ME"
        title="About"
        highlight="Me"
        description="A little introduction about my background, experience and passion for software development."
      />

      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="relative mx-auto w-full max-w-[300px] sm:max-w-sm lg:sticky lg:top-28">
          <div aria-hidden="true" className="glow-orb inset-4 bg-teal-500/[0.26]" />
          <div aria-hidden="true" className="orbit-ring absolute -inset-4 rounded-[3rem] border border-dashed border-teal-300/[0.2]" />
          <div className="photo-frame relative">
            <div>
            {profile.profileImage ? (
              <img src={profile.profileImage} alt={profile.fullName} className="aspect-square w-full object-cover object-top sm:aspect-[4/5]" />
            ) : (
              <div className="flex aspect-square w-full items-center justify-center text-slate-500 sm:aspect-[4/5]">
                <Code2 size={48} />
              </div>
            )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white">
            I&apos;m {profile.fullName}
          </h2>
          <p className="mt-2 font-display text-lg font-semibold text-teal-300">
            {profile.professionalTitle}
          </p>
          <p className="mt-5 leading-relaxed text-slate-400">{profile.about}</p>
          <p className="mt-4 leading-relaxed text-slate-400">
            My development journey includes working with PHP, CodeIgniter,
            JavaScript, React, Node.js, Express and relational databases. I
            enjoy working on both frontend interfaces and backend
            functionality.
          </p>
          <p className="mt-4 leading-relaxed text-slate-400">
            I am continuously improving my technical skills, exploring modern
            technologies and building projects that solve real-world problems.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {details.map((item) => (
              <div key={item.label} className={`${card} px-5 py-4`}>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {item.label}
                </span>
                <strong className="mt-1 block font-medium text-white">{item.value}</strong>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-20">
        <h2 className="text-center font-display text-3xl font-bold tracking-tight text-white">
          What I <span className="text-teal-300">Do</span>
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((item) => (
            <div
              key={item.title}
              className={`${card} p-6 transition-transform duration-300 hover:-translate-y-1`}
            >
              <div className="inline-flex rounded-xl bg-gradient-to-br from-teal-400/35 to-cyan-400/20 p-3 text-teal-100 shadow-[0_0_22px_-6px_rgba(20,184,166,0.95)]">
                {item.icon}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export default About;
