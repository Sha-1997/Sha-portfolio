import { useEffect, useState } from "react";
import { Code2, Link as LinkIcon, Mail, MapPin, Send } from "lucide-react";

import api from "../../lib/api";
import { card, container, PageHeader, Reveal } from "../../components/public/ui";

const inputClass =
  "w-full rounded-xl border border-solid border-teal-300/[0.16] bg-white/[0.05] px-4 py-3 text-sm text-white backdrop-blur transition-all placeholder:text-slate-500 focus:border-teal-300/70 focus:outline-none focus:ring-2 focus:ring-teal-400/40 focus:shadow-[0_0_24px_-8px_rgba(20,184,166,0.9)]";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState(null);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/profile")
      .then((response) => setProfile(response.data?.data || null))
      .catch(() => setProfile(null));
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await api.post("/messages", formData);
      setSuccess(
        response.data?.message || "Your message has been sent successfully."
      );
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to send your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const infoItems = [
    {
      icon: <Mail size={21} />,
      label: "Email",
      value: profile?.email || "Loading...",
      href: profile?.email ? `mailto:${profile.email}` : undefined,
    },
    {
      icon: <MapPin size={21} />,
      label: "Location",
      value: profile?.location || "Loading...",
    },
  ];

  return (
    <section className={`${container} py-16 sm:py-20`}>
      <PageHeader
        label="GET IN TOUCH"
        title="Let's Work"
        highlight="Together"
        description="Have a project, opportunity, or question? Feel free to send me a message."
      />

      <div className="mx-auto mt-14 grid max-w-5xl items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-white">Let&apos;s talk</h2>
          <p className="mt-3 leading-relaxed text-slate-400">
            I&apos;m always interested in discussing new projects, creative
            ideas, and opportunities.
          </p>

          <div className="mt-8 space-y-4">
            {infoItems.map((item) => {
              const content = (
                <>
                  <span className="rounded-xl bg-gradient-to-br from-teal-400/35 to-cyan-400/20 p-3 text-teal-100 shadow-[0_0_22px_-6px_rgba(20,184,166,0.95)]">{item.icon}</span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {item.label}
                    </span>
                    <span className="mt-1 block font-medium text-white">{item.value}</span>
                  </span>
                </>
              );
              return item.href ? (
                <a key={item.label} href={item.href} className={`${card} flex items-center gap-4 p-5 transition-colors hover:border-teal-400/40`}>
                  {content}
                </a>
              ) : (
                <div key={item.label} className={`${card} flex items-center gap-4 p-5`}>
                  {content}
                </div>
              );
            })}
          </div>

          {(profile?.githubUrl || profile?.linkedinUrl) && (
            <div className="mt-7 flex items-center gap-3">
              {profile?.githubUrl && (
                <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"
                  className="rounded-full border border-solid border-teal-300/[0.2] bg-white/[0.05] p-2.5 text-slate-300 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-teal-300/60 hover:text-teal-200 hover:shadow-[0_0_20px_-4px_rgba(20,184,166,0.9)]">
                  <Code2 size={18} />
                </a>
              )}
              {profile?.linkedinUrl && (
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"
                  className="rounded-full border border-solid border-teal-300/[0.2] bg-white/[0.05] p-2.5 text-slate-300 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-teal-300/60 hover:text-teal-200 hover:shadow-[0_0_20px_-4px_rgba(20,184,166,0.9)]">
                  <LinkIcon size={18} />
                </a>
              )}
            </div>
          )}
        </Reveal>

        <Reveal delay={100}>
          <form onSubmit={handleSubmit} className={`${card} p-6 sm:p-8`}>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className={inputClass}
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className={`${inputClass} mt-4`}
            />
            <textarea
              name="message"
              placeholder="Write your message..."
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
              className={`${inputClass} mt-4 resize-y`}
            />

            {success && (
              <p className="mt-4 rounded-xl border border-solid border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
                {success}
              </p>
            )}
            {error && (
              <p className="mt-4 rounded-xl border border-solid border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-glow mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-400 via-teal-300 to-cyan-400 px-7 py-3.5 text-sm font-semibold text-[#04211d] transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {loading ? "Sending..." : "Send Message"}
              <Send size={16} />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;
