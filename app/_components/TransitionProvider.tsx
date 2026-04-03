"use client";

import { TransitionRouter } from "next-transition-router";
import { useRef, useCallback } from "react";

const COLS = 10;
const ROUTE_NAMES: Record<string, string> = {
  "/": "HOME",
  "/about": "ABOUT",
  "/contact": "CONTACT",
};

export function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  const animateStrips = useCallback(
    (
      direction: "in" | "out",
      onComplete: () => void,
      targetPath?: string
    ) => {
      const overlay = overlayRef.current;
      const label = labelRef.current;
      if (!overlay || !label) {
        onComplete();
        return;
      }

      const strips = overlay.querySelectorAll<SVGRectElement>(".strip-col");
      const labelText = label.querySelector(".route-label-text");

      if (labelText && targetPath) {
        labelText.textContent = ROUTE_NAMES[targetPath] || "";
      }

      const totalDuration = 900;
      const staggerDelay = 50;
      const stripDuration = totalDuration - staggerDelay * (COLS - 1);

      // For "in" (leave): strips scale from 0 to 1 (covering the page)
      // For "out" (enter): strips scale from 1 to 0 (revealing the page)
      const startScale = direction === "in" ? 0 : 1;
      const endScale = direction === "in" ? 1 : 0;
      const origin = direction === "in" ? "top center" : "bottom center";

      let completedCount = 0;

      strips.forEach((strip, i) => {
        // Alternate stagger: from edges to center
        const distFromCenter = Math.abs(i - (COLS - 1) / 2);
        const maxDist = (COLS - 1) / 2;
        const normalizedDist = distFromCenter / maxDist;
        const delay =
          direction === "in"
            ? normalizedDist * staggerDelay * (COLS - 1)
            : (1 - normalizedDist) * staggerDelay * (COLS - 1);

        strip.style.transformOrigin = origin;
        strip.style.transform = `scaleY(${startScale})`;

        const startTime = performance.now() + delay;

        const animate = (now: number) => {
          const elapsed = now - startTime;
          if (elapsed < 0) {
            requestAnimationFrame(animate);
            return;
          }

          const progress = Math.min(elapsed / stripDuration, 1);
          // Cubic ease-in-out
          const eased =
            progress < 0.5
              ? 4 * progress * progress * progress
              : 1 - Math.pow(-2 * progress + 2, 3) / 2;

          const currentScale =
            startScale + (endScale - startScale) * eased;
          strip.style.transform = `scaleY(${currentScale})`;

          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            completedCount++;
            if (completedCount === COLS) {
              onComplete();
            }
          }
        };

        requestAnimationFrame(animate);
      });

      // Animate the route label
      if (direction === "in") {
        // Fade in label at peak of strip animation
        const labelDelay = totalDuration * 0.4;
        const labelDuration = 400;

        setTimeout(() => {
          label.style.opacity = "1";
          label.style.transition = `opacity ${labelDuration}ms cubic-bezier(0.16, 1, 0.3, 1)`;
        }, labelDelay);
      } else {
        // Fade out label as strips reveal
        const labelDuration = 300;
        label.style.transition = `opacity ${labelDuration}ms ease-out`;
        label.style.opacity = "0";
      }
    },
    []
  );

  const handleLeave = useCallback(
    (next: () => void, _from?: string, to?: string) => {
      animateStrips("in", next, to);
    },
    [animateStrips]
  );

  const handleEnter = useCallback(
    (next: () => void) => {
      animateStrips("out", next);
    },
    [animateStrips]
  );

  // Generate SVG columns
  const colWidth = 100 / COLS;
  const rects = Array.from({ length: COLS }, (_, i) => (
    <rect
      key={i}
      className="strip-col"
      x={`${i * colWidth}%`}
      y="0"
      width={`${colWidth + 0.5}%`}
      height="100%"
      fill={`hsl(${72 + i * 2}, 100%, ${50 + i * 2}%)`}
    />
  ));

  return (
    <TransitionRouter leave={handleLeave} enter={handleEnter} auto>
      {/* SVG Transition Overlay */}
      <div ref={overlayRef} className="transition-overlay">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {rects}
        </svg>
      </div>

      {/* Route Label */}
      <div ref={labelRef} className="route-label-overlay">
        <span className="route-label-text"></span>
      </div>

      {children}
    </TransitionRouter>
  );
}
