"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { SITE_NAVIGATION } from "./navigation";

function isActivePath(pathname: string, href: string) {
  if (href === "/codex") {
    return pathname === "/codex";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[color:var(--codex-background)]/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-10">
        <div className="flex min-w-0 flex-col">
          <span className="text-[10px] font-semibold uppercase tracking-[0.45em] text-black/55">
            Next / Transition
          </span>
          <span className="mt-1 text-xs uppercase tracking-[0.24em] text-black/35">
            Editorial motion system
          </span>
        </div>

        <nav aria-label="Codex navigation" className="shrink-0">
          <ul className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
            {SITE_NAVIGATION.map((item) => {
              const active = isActivePath(pathname, item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "group inline-flex items-center rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] transition-all duration-300 sm:text-[12px]",
                      active
                        ? "border-black bg-black text-white shadow-[0_10px_30px_rgba(0,0,0,0.14)]"
                        : "border-black/10 bg-black/[0.02] text-black/60 hover:border-black/25 hover:bg-black/[0.05] hover:text-black",
                    ].join(" ")}
                  >
                    <span className="relative">
                      {item.label}
                      <span
                        className={[
                          "absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100",
                          active ? "scale-x-100" : "",
                        ].join(" ")}
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
