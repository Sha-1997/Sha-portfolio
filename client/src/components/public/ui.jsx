import { useEffect, useRef } from "react";

/* Shared building blocks for the public pages (Tailwind). */

export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export const card =
  "rounded-2xl border border-solid border-teal-300/[0.14] bg-gradient-to-br from-white/[0.07] via-white/[0.035] to-teal-400/[0.05] shadow-[0_20px_55px_-20px_rgba(0,0,0,0.8),0_0_36px_-18px_rgba(20,184,166,0.55)] backdrop-blur-md transition-all duration-300 hover:border-teal-300/35 hover:shadow-[0_26px_60px_-20px_rgba(0,0,0,0.85),0_0_46px_-12px_rgba(20,184,166,0.65)]";

export const chip =
  "inline-flex items-center gap-1.5 rounded-full border border-solid border-teal-300/[0.16] bg-teal-400/[0.06] px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur transition-all duration-300 hover:border-teal-300/45 hover:bg-teal-400/[0.12] hover:text-white hover:shadow-[0_0_18px_-4px_rgba(20,184,166,0.8)]";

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
      <span className="inline-block rounded-full border border-solid border-teal-300/40 bg-teal-400/[0.12] px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-teal-200 shadow-[0_0_24px_-6px_rgba(20,184,166,0.9)] backdrop-blur">
        {label}
      </span>
      <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {title}{" "}
        {highlight && <span className="gradient-text-animated">{highlight}</span>}
      </h1>
      <div
        aria-hidden="true"
        className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-transparent via-teal-300 to-transparent shadow-[0_0_18px_rgba(45,212,191,0.8)]"
      />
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
