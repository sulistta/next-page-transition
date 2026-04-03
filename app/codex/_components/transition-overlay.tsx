"use client";

import styles from "./codex-shell.module.css";

const curtainPath =
  "M0 0H1440V126C1200 196 1014 214 832 188C644 161 492 112 304 136C180 152 76 182 0 222V0Z";

type TransitionStage = "none" | "leaving" | "entering";

type TransitionOverlayProps = {
  stage: TransitionStage;
  isReady: boolean;
  fromLabel: string;
  toLabel: string;
  sequence: number;
};

export function TransitionOverlay({
  stage,
  isReady,
  fromLabel,
  toLabel,
  sequence,
}: TransitionOverlayProps) {
  const headline = stage === "entering" ? toLabel : fromLabel;
  const subline =
    stage === "entering"
      ? `${fromLabel} / reveal`
      : `${toLabel} / departure`;

  return (
    <div
      aria-hidden="true"
      className={styles.transitionOverlay}
      data-ready={isReady ? "true" : "false"}
      data-stage={stage}
      data-sequence={sequence}
    >
      <div className={styles.transitionOverlayWash} />

      <svg
        aria-hidden="true"
        className={styles.transitionOverlayMesh}
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
      >
        <defs>
          <linearGradient id="codex-transition-mesh-gradient" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--codex-transition-accent-soft)" stopOpacity="0.95" />
            <stop offset="52%" stopColor="var(--codex-transition-accent)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--codex-transition-ink)" stopOpacity="0.08" />
          </linearGradient>
          <filter id="codex-transition-mesh-blur">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>

        <g className={styles.transitionOverlayMeshGlow} filter="url(#codex-transition-mesh-blur)">
          <circle cx="240" cy="180" r="140" />
          <circle cx="1220" cy="210" r="210" />
          <circle cx="980" cy="740" r="320" />
        </g>

        <g
          className={styles.transitionOverlayMeshLines}
          stroke="url(#codex-transition-mesh-gradient)"
        >
          <path d="M-80 108H1520" />
          <path d="M-120 214H1490" />
          <path d="M-80 322H1520" />
          <path d="M-120 430H1490" />
          <path d="M-80 538H1520" />
          <path d="M-120 646H1490" />
          <path d="M-80 754H1520" />
          <path d="M190 40L1260 860" />
          <path d="M40 820L1400 120" />
        </g>
      </svg>

      <div className={`${styles.transitionOverlayCurtain} ${styles.transitionOverlayCurtainTop}`}>
        <svg
          aria-hidden="true"
          className={styles.transitionOverlayCurtainSvg}
          preserveAspectRatio="none"
          viewBox="0 0 1440 260"
        >
          <path d={curtainPath} />
        </svg>
      </div>

      <div
        className={`${styles.transitionOverlayCurtain} ${styles.transitionOverlayCurtainBottom}`}
      >
        <svg
          aria-hidden="true"
          className={`${styles.transitionOverlayCurtainSvg} ${styles.transitionOverlayCurtainSvgBottom}`}
          preserveAspectRatio="none"
          viewBox="0 0 1440 260"
        >
          <path d={curtainPath} />
        </svg>
      </div>

      <div className={styles.transitionOverlayCopy}>
        <p className={styles.transitionOverlayEyebrow}>
          {stage === "leaving" ? "DEPARTING" : stage === "entering" ? "ARRIVING" : "READY"}
        </p>
        <span key={sequence} className={styles.transitionOverlayTitle}>
          {headline}
        </span>
        <p className={styles.transitionOverlaySubline}>{subline}</p>
      </div>
    </div>
  );
}
