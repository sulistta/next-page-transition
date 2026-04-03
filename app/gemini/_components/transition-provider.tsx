"use client";

import { useRef } from "react";
import gsap from "gsap";
import { TransitionRouter } from "next-transition-router";

export function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathRef = useRef<SVGPathElement>(null);

  const onLeave = (next: () => void) => {
    const startPath = "M0 100 L100 100 L100 100 Q50 100 0 100 Z";
    const curvePath = "M0 100 L100 100 L100 50 Q50 0 0 50 Z";
    const flatPath = "M0 100 L100 100 L100 0 Q50 0 0 0 Z";

    gsap.set(pathRef.current, { attr: { d: startPath } });

    const timeline = gsap.timeline({ onComplete: next });
    timeline
      .to(pathRef.current, {
        duration: 0.5,
        attr: { d: curvePath },
        ease: "power3.in",
      })
      .to(pathRef.current, {
        duration: 0.5,
        attr: { d: flatPath },
        ease: "power3.out",
      });
  };

  const onEnter = (next: () => void) => {
    const flatPath = "M0 0 L100 0 L100 100 Q50 100 0 100 Z";
    const curvePath = "M0 0 L100 0 L100 50 Q50 100 0 50 Z";
    const endPath = "M0 0 L100 0 L100 0 Q50 0 0 0 Z";

    gsap.set(pathRef.current, { attr: { d: flatPath } });

    const timeline = gsap.timeline({
      onComplete: () => {
        gsap.set(pathRef.current, {
          attr: { d: "M0 100 L100 100 L100 100 Q50 100 0 100 Z" },
        });
        next();
      },
    });

    timeline
      .to(pathRef.current, {
        duration: 0.5,
        attr: { d: curvePath },
        ease: "power3.in",
      })
      .to(pathRef.current, {
        duration: 0.5,
        attr: { d: endPath },
        ease: "power3.out",
      });
  };

  return (
    <TransitionRouter auto enter={(next) => onEnter(next)} leave={(next) => onLeave(next)}>
      <div className="pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center">
        <svg
          className="h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            ref={pathRef}
            className="fill-zinc-950 dark:fill-zinc-100"
            vectorEffect="non-scaling-stroke"
            d="M0 100 L100 100 L100 100 Q50 100 0 100 Z"
          />
        </svg>
      </div>
      {children}
    </TransitionRouter>
  );
}
