"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "HOME", path: "/gemini" },
  { name: "ABOUT", path: "/gemini/about" },
  { name: "CONTACT", path: "/gemini/contact" },
] as const;

export function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed left-0 top-0 z-50 flex w-full justify-center p-6 mix-blend-difference">
      <nav className="flex gap-8 rounded-full border border-white/20 bg-white/10 px-8 py-4 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-black/10">
        {links.map((link) => {
          const isActive =
            pathname === link.path || pathname.startsWith(`${link.path}/`);

          return (
            <Link
              key={link.name}
              href={link.path}
              className={`text-sm font-bold tracking-widest transition-colors duration-300 ${
                isActive ? "text-white" : "text-white/60 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
