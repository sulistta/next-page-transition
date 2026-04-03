import type { Metadata } from "next";

import { Header } from "./_components/header";
import { TransitionProvider } from "./_components/transition-provider";

export const metadata: Metadata = {
  title: "Gemini",
  description:
    "GSAP-powered SVG route transitions with a clean, high-contrast visual style.",
};

export default function GeminiLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
      <TransitionProvider>
        <Header />
        {children}
      </TransitionProvider>
    </div>
  );
}
