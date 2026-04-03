import type { CSSProperties } from "react";

import styles from "./claude.module.css";

type DecorativeItemStyle = CSSProperties;

type Accent = "home" | "about" | "contact";

type PageSceneProps = {
  accent: Accent;
  title: string;
  subtitle: string;
  pageNumber: string;
  orbs: DecorativeItemStyle[];
  circles: DecorativeItemStyle[];
  lines: DecorativeItemStyle[];
  dots: DecorativeItemStyle[];
};

const accentClassNames: Record<Accent, string> = {
  home: styles.homeAccentTitle,
  about: styles.aboutAccentTitle,
  contact: styles.contactAccentTitle,
};

export function PageScene({
  accent,
  title,
  subtitle,
  pageNumber,
  orbs,
  circles,
  lines,
  dots,
}: PageSceneProps) {
  return (
    <div className={`${styles.pageContainer} ${styles.noiseBg}`}>
      <div className={styles.gridPattern} />

      {orbs.map((orb, index) => (
        <div key={`orb-${index}`} className={styles.gradientOrb} style={orb} />
      ))}

      {circles.map((circle, index) => (
        <div
          key={`circle-${index}`}
          className={styles.pageDecoCircle}
          style={circle}
        />
      ))}

      {lines.map((line, index) => (
        <div key={`line-${index}`} className={styles.pageDecoLine} style={line} />
      ))}

      {dots.map((dot, index) => (
        <div key={`dot-${index}`} className={styles.pageDecoDot} style={dot} />
      ))}

      <div className={`${styles.cornerAccent} ${styles.cornerAccentTl}`} />
      <div className={`${styles.cornerAccent} ${styles.cornerAccentBr}`} />

      <h1 className={`${styles.pageTitle} ${accentClassNames[accent]}`}>{title}</h1>
      <p className={styles.pageSubtitle}>{subtitle}</p>

      <div className={styles.pageNumber}>{pageNumber}</div>

      <div className={styles.scrollIndicator}>
        <span>Explore</span>
        <div className={styles.scrollLine} />
      </div>
    </div>
  );
}
