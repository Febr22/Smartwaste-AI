import { useEffect, useState } from "react";

export function useCountUp(target, duration = 900) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf;
    let start;
    const step = (t) => {
      start ??= t;
      const p = Math.min((t - start) / duration, 1);
      setV(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return v;
}

export function Card({ title, children, className = "", delay = 0 }) {
  return (
    <section
      style={{ animationDelay: `${delay}ms` }}
      className={`animate-rise rounded-2xl border-2 border-ink bg-white p-5 shadow-[5px_5px_0_0_var(--color-lime)] ${className}`}
    >
      {title && (
        <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-ink-soft">{title}</h3>
      )}
      {children}
    </section>
  );
}

export function Stat({ label, to, format = (v) => Math.round(v), note, delay = 0 }) {
  const v = useCountUp(to);
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className="animate-rise rounded-2xl border-2 border-ink bg-white p-5 transition hover:-translate-y-1 hover:shadow-[5px_5px_0_0_var(--color-lime)]"
    >
      <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">{label}</p>
      <p className="mt-1 text-3xl font-extrabold tabular-nums">{format(v)}</p>
      {note && <p className="mt-1 text-xs text-ink-soft">{note}</p>}
    </div>
  );
}

export function PageTitle({ title, sub }) {
  return (
    <header className="mb-6 animate-rise">
      <h1 className="text-3xl font-extrabold">{title}</h1>
      {sub && <p className="mt-1 text-sm text-ink-soft">{sub}</p>}
    </header>
  );
}

export function Button({ tone = "default", className = "", ...props }) {
  const hover =
    tone === "onLime"
      ? "enabled:hover:bg-white enabled:hover:text-ink"
      : "enabled:hover:bg-lime enabled:hover:text-ink";
  return (
    <button
      {...props}
      className={`rounded-xl border-2 border-ink bg-ink px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_0_var(--color-lime)] transition enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-none disabled:cursor-not-allowed disabled:opacity-40 ${hover} ${className}`}
    />
  );
}