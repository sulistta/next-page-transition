import type { Metadata } from "next";

import { SiteHeader } from "./_components/site-header";
import styles from "./_components/codex-shell.module.css";
import { TransitionProvider } from "./_components/transition-provider";

export const metadata: Metadata = {
  title: "Codex",
  description:
    "Editorial page transitions with a cinematic overlay and route-aware labels.",
};

export default function CodexLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={styles.section}>
      <TransitionProvider>
        <div className="relative flex min-h-screen flex-col">
          <SiteHeader />
          {children}
        </div>
      </TransitionProvider>
    </div>
  );
}
