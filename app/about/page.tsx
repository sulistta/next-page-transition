export default function About() {
  return (
    <div className="page-container about-accent noise-bg">
      <div className="grid-pattern" />

      {/* Gradient orbs */}
      <div
        className="gradient-orb"
        style={{
          width: "450px",
          height: "450px",
          background: "radial-gradient(circle, #00d4ff 0%, transparent 70%)",
          top: "5%",
          left: "-8%",
        }}
      />
      <div
        className="gradient-orb"
        style={{
          width: "350px",
          height: "350px",
          background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
          bottom: "10%",
          right: "-5%",
          animationDelay: "4s",
        }}
      />

      {/* Decorative circles */}
      <div
        className="page-deco-circle"
        style={{ width: "250px", height: "250px", top: "20%", right: "12%" }}
      />
      <div
        className="page-deco-circle"
        style={{
          width: "350px",
          height: "350px",
          bottom: "10%",
          left: "8%",
          animationDelay: "3s",
        }}
      />

      {/* Decorative lines */}
      <div
        className="page-deco-line"
        style={{ height: "150px", top: "8%", right: "22%" }}
      />
      <div
        className="page-deco-line"
        style={{ height: "60px", bottom: "25%", left: "35%" }}
      />

      {/* Decorative dots */}
      <div className="page-deco-dot" style={{ top: "35%", left: "22%" }} />
      <div
        className="page-deco-dot"
        style={{ bottom: "20%", right: "25%", animationDelay: "2s" }}
      />

      {/* Corner accents */}
      <div className="corner-accent corner-accent--tl" />
      <div className="corner-accent corner-accent--br" />

      {/* Content */}
      <h1 className="page-title">ABOUT</h1>
      <p className="page-subtitle">Crafting digital experiences</p>

      {/* Page number */}
      <div className="page-number">02 / 03</div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <span>Explore</span>
        <div className="scroll-line" />
      </div>
    </div>
  );
}
