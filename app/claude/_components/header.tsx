"use client";

import { Link } from "next-transition-router";
import { usePathname } from "next/navigation";

import styles from "./claude.module.css";

const navItems = [
  { href: "/claude", label: "Home" },
  { href: "/claude/about", label: "About" },
  { href: "/claude/contact", label: "Contact" },
] as const;

export function Header() {
  const pathname = usePathname();

  return (
    <header className={styles.navHeader}>
      <Link href="/claude" className={styles.navLogo}>
        NXT●
      </Link>
      <nav>
        <ul className={styles.navLinks}>
          {navItems.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);

            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
