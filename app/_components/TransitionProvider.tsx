"use client";

import React, { useRef } from "react";
import { TransitionRouter } from "next-transition-router";
import gsap from "gsap";

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const pathRef = useRef<SVGPathElement>(null);

  const onLeave = (next: () => void) => {
    const startPath = "M0 100 L100 100 L100 100 Q50 100 0 100 Z";
    const curvePath = "M0 100 L100 100 L100 50 Q50 0 0 50 Z";
    const flatPath  = "M0 100 L100 100 L100 0 Q50 0 0 0 Z";

    gsap.set(pathRef.current, { attr: { d: startPath } });

    const tl = gsap.timeline({ onComplete: next });
    tl.to(pathRef.current, {
      duration: 0.5,
      attr: { d: curvePath },
      ease: "power3.in"
    }).to(pathRef.current, {
      duration: 0.5,
      attr: { d: flatPath },
      ease: "power3.out"
    });
  };

  const onEnter = (next: () => void) => {
    const flatPath  = "M0 0 L100 0 L100 100 Q50 100 0 100 Z";
    const curvePath = "M0 0 L100 0 L100 50 Q50 100 0 50 Z";
    const endPath   = "M0 0 L100 0 L100 0 Q50 0 0 0 Z";

    // Start fully covering screen but now from the top edge
    gsap.set(pathRef.current, { attr: { d: flatPath } });

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(pathRef.current, { attr: { d: "M0 100 L100 100 L100 100 Q50 100 0 100 Z" } });
        next();
      }
    });
    
    tl.to(pathRef.current, {
      duration: 0.5,
      attr: { d: curvePath },
      ease: "power3.in"
    }).to(pathRef.current, {
      duration: 0.5,
      attr: { d: endPath },
      ease: "power3.out"
    });
  };

  return (
    <TransitionRouter
      auto={true}
      leave={(next) => onLeave(next)}
      enter={(next) => onEnter(next)}
    >
      <div className="fixed inset-0 z-[9999] pointer-events-none flex justify-center items-center">
        <svg
          className="w-full h-full"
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
