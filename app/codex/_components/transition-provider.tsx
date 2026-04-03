"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { TransitionRouter, useTransitionState } from "next-transition-router";

import { TransitionOverlay } from "./transition-overlay";

type TransitionStage = "none" | "leaving" | "entering";

type VisualState = {
  stage: TransitionStage;
  fromLabel: string;
  toLabel: string;
  sequence: number;
};

const LEAVE_DURATION = 620;
const ENTER_DURATION = 740;
const PREFIX = "/codex";

const INITIAL_STATE: VisualState = {
  stage: "none",
  fromLabel: "HOME",
  toLabel: "HOME",
  sequence: 0,
};

function normalizePath(pathname?: string) {
  const path = (pathname ?? PREFIX).split("?")[0]?.split("#")[0] ?? PREFIX;

  if (!path.startsWith(PREFIX)) {
    return path || "/";
  }

  const suffix = path.slice(PREFIX.length);
  return suffix === "" ? "/" : suffix;
}

function routeLabel(pathname?: string) {
  const path = normalizePath(pathname);

  if (path === "/" || path === "") {
    return "HOME";
  }

  if (path.startsWith("/about")) {
    return "ABOUT";
  }

  if (path.startsWith("/contact")) {
    return "CONTACT";
  }

  const segment = path.replace(/^\/+/, "").split("/")[0];
  return segment ? segment.toUpperCase() : "HOME";
}

function TransitionShell({
  children,
  visualState,
}: {
  children: ReactNode;
  visualState: VisualState;
}) {
  const { isReady } = useTransitionState();

  return (
    <>
      {children}
      <TransitionOverlay
        fromLabel={visualState.fromLabel}
        isReady={isReady}
        sequence={visualState.sequence}
        stage={visualState.stage}
        toLabel={visualState.toLabel}
      />
    </>
  );
}

export function TransitionProvider({ children }: { children: ReactNode }) {
  const [visualState, setVisualState] = useState<VisualState>(INITIAL_STATE);
  const timersRef = useRef<number[]>([]);
  const transitionVersionRef = useRef(0);

  function clearTimers() {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }

  function schedulePhase(
    stage: Exclude<TransitionStage, "none">,
    from?: string,
    to?: string,
  ) {
    const nextVersion = transitionVersionRef.current + 1;
    transitionVersionRef.current = nextVersion;

    setVisualState((current) => ({
      stage,
      fromLabel: from ? routeLabel(from) : current.fromLabel,
      toLabel: to ? routeLabel(to) : current.toLabel,
      sequence: nextVersion,
    }));

    return nextVersion;
  }

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  return (
    <TransitionRouter
      auto
      enter={(next, from, to) => {
        clearTimers();
        const version = schedulePhase("entering", from, to);
        const timer = window.setTimeout(() => {
          if (transitionVersionRef.current === version) {
            next();
          }
        }, ENTER_DURATION);

        timersRef.current.push(timer);

        return () => {
          window.clearTimeout(timer);
        };
      }}
      leave={(next, from, to) => {
        clearTimers();
        const version = schedulePhase("leaving", from, to);
        const timer = window.setTimeout(() => {
          if (transitionVersionRef.current === version) {
            next();
          }
        }, LEAVE_DURATION);

        timersRef.current.push(timer);

        return () => {
          window.clearTimeout(timer);
        };
      }}
    >
      <TransitionShell visualState={visualState}>{children}</TransitionShell>
    </TransitionRouter>
  );
}
