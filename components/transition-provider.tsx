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

const INITIAL_STATE: VisualState = {
  stage: "none",
  fromLabel: "HOME",
  toLabel: "HOME",
  sequence: 0,
};

function routeLabel(pathname?: string) {
  const path = (pathname ?? "/").split("?")[0]?.split("#")[0] ?? "/";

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
  timersRef,
}: {
  children: ReactNode;
  visualState: VisualState;
  timersRef: React.MutableRefObject<number[]>;
}) {
  const { isReady } = useTransitionState();

  useEffect(() => {
    const root = document.documentElement;

    root.dataset.transitionReady = isReady ? "true" : "false";

    if (visualState.stage === "none") {
      delete root.dataset.transitionStage;
      delete root.dataset.transitionFrom;
      delete root.dataset.transitionTo;
      delete root.dataset.transitionSequence;
    } else {
      root.dataset.transitionStage = visualState.stage;
      root.dataset.transitionFrom = visualState.fromLabel;
      root.dataset.transitionTo = visualState.toLabel;
      root.dataset.transitionSequence = String(visualState.sequence);
    }
  }, [isReady, visualState]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current = [];

      const root = document.documentElement;
      delete root.dataset.transitionReady;
      delete root.dataset.transitionStage;
      delete root.dataset.transitionFrom;
      delete root.dataset.transitionTo;
      delete root.dataset.transitionSequence;
    };
  }, [timersRef]);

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
      fromLabel: routeLabel(from ?? current.fromLabel),
      toLabel: routeLabel(to ?? current.toLabel),
      sequence: nextVersion,
    }));

    return nextVersion;
  }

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
      <TransitionShell
        timersRef={timersRef}
        visualState={visualState}
      >
        {children}
      </TransitionShell>
    </TransitionRouter>
  );
}
