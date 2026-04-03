"use client";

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
      className="transition-overlay"
      data-ready={isReady ? "true" : "false"}
      data-stage={stage}
      data-sequence={sequence}
    >
      <div className="transition-overlay__wash" />

      <svg
        aria-hidden="true"
        className="transition-overlay__mesh"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
      >
        <defs>
          <linearGradient id="transition-mesh-gradient" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--transition-accent-soft)" stopOpacity="0.95" />
            <stop offset="52%" stopColor="var(--transition-accent)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--transition-ink)" stopOpacity="0.08" />
          </linearGradient>
          <filter id="transition-mesh-blur">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>

        <g className="transition-overlay__mesh-glow" filter="url(#transition-mesh-blur)">
          <circle cx="240" cy="180" r="140" />
          <circle cx="1220" cy="210" r="210" />
          <circle cx="980" cy="740" r="320" />
        </g>

        <g className="transition-overlay__mesh-lines" stroke="url(#transition-mesh-gradient)">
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

      <div className="transition-overlay__curtain transition-overlay__curtain--top">
        <svg
          aria-hidden="true"
          className="transition-overlay__curtain-svg"
          preserveAspectRatio="none"
          viewBox="0 0 1440 260"
        >
          <path d={curtainPath} />
        </svg>
      </div>

      <div className="transition-overlay__curtain transition-overlay__curtain--bottom">
        <svg
          aria-hidden="true"
          className="transition-overlay__curtain-svg transition-overlay__curtain-svg--bottom"
          preserveAspectRatio="none"
          viewBox="0 0 1440 260"
        >
          <path d={curtainPath} />
        </svg>
      </div>

      <div className="transition-overlay__copy">
        <p className="transition-overlay__eyebrow">
          {stage === "leaving" ? "DEPARTING" : stage === "entering" ? "ARRIVING" : "READY"}
        </p>
        <span key={sequence} className="transition-overlay__title">
          {headline}
        </span>
        <p className="transition-overlay__subline">{subline}</p>
      </div>
    </div>
  );
}
