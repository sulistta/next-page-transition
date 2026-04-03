export default function About() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center min-h-[100dvh] bg-zinc-50 dark:bg-zinc-900 overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-zinc-200/50 dark:bg-zinc-800/50 rounded-full blur-[120px] pointer-events-none"></div>
      
      <h1 className="text-[15vw] font-black tracking-tighter text-zinc-950 dark:text-zinc-50 leading-none z-10 selection:bg-zinc-950 selection:text-white dark:selection:bg-white dark:selection:text-zinc-950">
        ABOUT
      </h1>
      
      <p className="mt-8 text-lg sm:text-xl text-zinc-500 dark:text-zinc-400 font-medium z-10 text-center max-w-md px-6">
        Discover the magic of seamless routing with custom SVG path morphing.
      </p>
    </main>
  );
}
