type PageHeroProps = {
  title: string;
  description: string;
};

export function PageHero({ title, description }: PageHeroProps) {
  return (
    <main className="relative flex min-h-[100dvh] flex-1 flex-col items-center justify-center overflow-hidden bg-zinc-50 dark:bg-zinc-900">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-200/50 blur-[120px] dark:bg-zinc-800/50" />

      <h1 className="z-10 px-6 text-center text-[15vw] font-black leading-none tracking-tighter text-zinc-950 selection:bg-zinc-950 selection:text-white dark:text-zinc-50 dark:selection:bg-white dark:selection:text-zinc-950">
        {title}
      </h1>

      <p className="z-10 mt-8 max-w-md px-6 text-center text-lg font-medium text-zinc-500 dark:text-zinc-400 sm:text-xl">
        {description}
      </p>
    </main>
  );
}
