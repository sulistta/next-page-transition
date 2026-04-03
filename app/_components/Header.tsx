"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();

  const links = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 p-6 flex justify-center mix-blend-difference top-0 left-0">
      <nav className="flex gap-8 bg-white/10 dark:bg-black/10 backdrop-blur-md px-8 py-4 rounded-full border border-white/20 dark:border-white/10 shadow-lg">
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.path}
            className={`text-sm font-bold tracking-widest transition-colors duration-300 ${
              pathname === link.path
                ? "text-white"
                : "text-white/60 hover:text-white"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}
