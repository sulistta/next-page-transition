"use client";

import { useCallback, useRef } from "react";
import { TransitionRouter } from "next-transition-router";

import styles from "./claude.module.css";

const COLS = 10;
const PREFIX = "/claude";
const ROUTE_NAMES: Record<string, string> = {
  "/": "HOME",
  "/about": "ABOUT",
  "/contact": "CONTACT",
};

function normalizePath(path?: string) {
  const cleanPath = (path ?? PREFIX).split("?")[0]?.split("#")[0] ?? PREFIX;

  if (!cleanPath.startsWith(PREFIX)) {
    return cleanPath || "/";
  }

  const suffix = cleanPath.slice(PREFIX.length);
  return suffix === "" ? "/" : suffix;
}

export function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  const animateStrips = useCallback(
    (direction: "in" | "out", onComplete: () => void, targetPath?: string) => {
      const overlay = overlayRef.current;
      const label = labelRef.current;

      if (!overlay || !label) {
        onComplete();
        return;
      }

      const strips = overlay.querySelectorAll<SVGRectElement>("[data-claude-strip]");
      const labelText = label.querySelector<HTMLElement>("[data-claude-route-label]");

      if (labelText && targetPath) {
        labelText.textContent = ROUTE_NAMES[normalizePath(targetPath)] || "";
      }

      const totalDuration = 900;
      const staggerDelay = 50;
      const stripDuration = totalDuration - staggerDelay * (COLS - 1);
      const startScale = direction === "in" ? 0 : 1;
      const endScale = direction === "in" ? 1 : 0;
      const origin = direction === "in" ? "top center" : "bottom center";

      let completedCount = 0;

      strips.forEach((strip, index) => {
        const distFromCenter = Math.abs(index - (COLS - 1) / 2);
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
          const eased =
            progress < 0.5
              ? 4 * progress * progress * progress
              : 1 - Math.pow(-2 * progress + 2, 3) / 2;

          const currentScale = startScale + (endScale - startScale) * eased;
          strip.style.transform = `scaleY(${currentScale})`;

          if (progress < 1) {
            requestAnimationFrame(animate);
            return;
          }

          completedCount += 1;
          if (completedCount === COLS) {
            onComplete();
          }
        };

        requestAnimationFrame(animate);
      });

      if (direction === "in") {
        const labelDelay = totalDuration * 0.4;
        const labelDuration = 400;

        window.setTimeout(() => {
          label.style.opacity = "1";
          label.style.transition = `opacity ${labelDuration}ms cubic-bezier(0.16, 1, 0.3, 1)`;
        }, labelDelay);
      } else {
        const labelDuration = 300;
        label.style.transition = `opacity ${labelDuration}ms ease-out`;
        label.style.opacity = "0";
      }
    },
    [],
  );

  const handleLeave = useCallback(
    (next: () => void, _from?: string, to?: string) => {
      animateStrips("in", next, to);
    },
    [animateStrips],
  );

  const handleEnter = useCallback(
    (next: () => void) => {
      animateStrips("out", next);
    },
    [animateStrips],
  );

  const colWidth = 100 / COLS;
  const rects = Array.from({ length: COLS }, (_, index) => (
    <rect
      key={index}
      data-claude-strip
      className={styles.stripCol}
      x={`${index * colWidth}%`}
      y="0"
      width={`${colWidth + 0.5}%`}
      height="100%"
      fill={`hsl(${72 + index * 2}, 100%, ${50 + index * 2}%)`}
    />
  ));

  return (
    <TransitionRouter leave={handleLeave} enter={handleEnter} auto>
      <div ref={overlayRef} className={styles.transitionOverlay}>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {rects}
        </svg>
      </div>

      <div ref={labelRef} className={styles.routeLabelOverlay}>
        <span data-claude-route-label className={styles.routeLabelText} />
      </div>

      {children}
    </TransitionRouter>
  );
}
