import type { ReactNode } from "react";

type RouteHeroProps = {
  title: string;
  eyebrow: string;
  description: ReactNode;
};

export function RouteHero({ title, eyebrow, description }: RouteHeroProps) {
  return (
    <main className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-center justify-center overflow-hidden bg-[color:var(--codex-background)] px-5 py-16 text-[color:var(--codex-foreground)] sm:px-8 lg:px-10">
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,_rgba(0,0,0,0.05),_transparent_42%),linear-gradient(180deg,rgba(255,255,255,0.85),rgba(245,241,234,1))]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-60">
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 1024"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="codex-route-hero-grid"
              width="72"
              height="72"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 72 0 L 0 0 0 72"
                fill="none"
                stroke="rgba(0,0,0,0.12)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#codex-route-hero-grid)" />
        </svg>
      </div>
      <div className="pointer-events-none absolute left-[10%] top-[18%] h-48 w-48 rounded-full border border-black/10 blur-[1px]" />
      <div className="pointer-events-none absolute bottom-[12%] right-[12%] h-64 w-64 rounded-full bg-black/5 blur-3xl" />
      <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <span className="mb-8 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.5em] text-black/45">
          <span className="h-px w-10 bg-black/25" />
          {eyebrow}
          <span className="h-px w-10 bg-black/25" />
        </span>

        <h1 className="max-w-5xl text-[clamp(4rem,14vw,10rem)] font-semibold uppercase leading-[0.88] tracking-[-0.07em] text-black">
          {title}
        </h1>

        <p className="mt-6 max-w-2xl text-sm leading-7 text-black/55 sm:text-base">
          {description}
        </p>
      </div>
    </main>
  );
}
