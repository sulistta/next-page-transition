import Link from "next/link";

const DEMOS = [
  {
    href: "/codex",
    name: "Codex",
    label: "Editorial Motion System",
    description:
      "Minimal pages framed by a cinematic overlay with route-aware labels and soft editorial textures.",
    note: "Routes: /codex, /codex/about, /codex/contact",
  },
  {
    href: "/gemini",
    name: "Gemini",
    label: "GSAP SVG Morph",
    description:
      "High-contrast landing pages driven by a GSAP-powered path transition and floating blurred light.",
    note: "Routes: /gemini, /gemini/about, /gemini/contact",
  },
  {
    href: "/claude",
    name: "Claude",
    label: "Strip Reveal Experience",
    description:
      "Bold neon scenes with a custom strip transition, route label overlay, and a more atmospheric visual language.",
    note: "Routes: /claude, /claude/about, /claude/contact",
  },
] as const;

export default function Home() {
  return (
    <main className="flex min-h-screen flex-1 items-center px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <section className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.45em] text-black/45">
            Next Page Transition
          </p>
          <h1 className="mt-4 text-[clamp(3.2rem,10vw,6.6rem)] font-semibold uppercase leading-[0.92] tracking-[-0.08em] text-black">
            Three branches,
            <span className="block text-black/30">one gallery.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-black/65 sm:text-lg">
            Each implementation now lives in its own route namespace, keeping
            layout, components, and transitions isolated while sharing a single
            Next.js application shell.
          </p>
        </section>

        <section className="grid gap-5 lg:grid-cols-3">
          {DEMOS.map((demo) => (
            <Link
              key={demo.href}
              href={demo.href}
              className="group relative overflow-hidden rounded-[2rem] border border-black/10 bg-white/70 p-6 shadow-[0_1.5rem_4rem_rgba(16,16,16,0.08)] backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-black/20 hover:shadow-[0_2rem_5rem_rgba(16,16,16,0.12)]"
            >
              <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-black/20 to-transparent" />
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.42em] text-black/40">
                {demo.label}
              </p>
              <div className="mt-8 flex items-end justify-between gap-4">
                <h2 className="text-3xl font-semibold uppercase tracking-[-0.05em] text-black">
                  {demo.name}
                </h2>
                <span className="text-sm font-medium uppercase tracking-[0.3em] text-black/35 transition group-hover:text-black/60">
                  Open
                </span>
              </div>
              <p className="mt-5 text-sm leading-7 text-black/65">
                {demo.description}
              </p>
              <p className="mt-8 text-[0.72rem] uppercase tracking-[0.24em] text-black/38">
                {demo.note}
              </p>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
