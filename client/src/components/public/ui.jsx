import { useEffect, useRef } from "react";

/* Shared building blocks for the public pages (Tailwind). */

export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export const card =
  "rounded-2xl border border-solid border-white/10 bg-white/[0.04] shadow-[0_18px_50px_-20px_rgba(0,0,0,0.7)]";

export const chip =
  "inline-flex items-center gap-1.5 rounded-full border border-solid border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium text-slate-300";

export function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export function PageHeader({ label, title, highlight, description }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <span className="inline-block rounded-full border border-solid border-teal-400/30 bg-teal-400/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-teal-300">
        {label}
      </span>
      <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        {title}{" "}
        {highlight && (
          <span className="bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h1>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-400">
          {description}
        </p>
      )}
    </Reveal>
  );
}

export function Loading({ text = "Loading..." }) {
  return (
    <section className={`${container} py-24 text-center`}>
      <p className="text-slate-400">{text}</p>
    </section>
  );
}
