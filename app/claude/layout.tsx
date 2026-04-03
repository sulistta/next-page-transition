import type { Metadata } from "next";
import { Outfit } from "next/font/google";

import { Header } from "./_components/header";
import styles from "./_components/claude.module.css";
import { TransitionProvider } from "./_components/transition-provider";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Claude",
  description:
    "A bold route transition demo with animated strips, neon accents, and atmospheric scenes.",
};

export default function ClaudeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${outfit.variable} ${styles.section}`}>
      <TransitionProvider>
        <Header />
        {children}
      </TransitionProvider>
    </div>
  );
}
