export default function Home() {
  return (
    <div className="page-container home-accent noise-bg">
      <div className="grid-pattern" />

      {/* Gradient orbs */}
      <div
        className="gradient-orb"
        style={{
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, #c8ff00 0%, transparent 70%)",
          top: "10%",
          right: "-10%",
        }}
      />
      <div
        className="gradient-orb"
        style={{
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, #00d4ff 0%, transparent 70%)",
          bottom: "5%",
          left: "-5%",
          animationDelay: "3s",
        }}
      />

      {/* Decorative circles */}
      <div
        className="page-deco-circle"
        style={{ width: "300px", height: "300px", top: "15%", left: "10%" }}
      />
      <div
        className="page-deco-circle"
        style={{
          width: "200px",
          height: "200px",
          bottom: "20%",
          right: "15%",
          animationDelay: "2s",
        }}
      />

      {/* Decorative lines */}
      <div
        className="page-deco-line"
        style={{ height: "120px", top: "10%", left: "25%" }}
      />
      <div
        className="page-deco-line"
        style={{ height: "80px", bottom: "15%", right: "30%" }}
      />

      {/* Decorative dots */}
      <div className="page-deco-dot" style={{ top: "25%", right: "20%" }} />
      <div
        className="page-deco-dot"
        style={{ bottom: "30%", left: "18%", animationDelay: "1.5s" }}
      />

      {/* Corner accents */}
      <div className="corner-accent corner-accent--tl" />
      <div className="corner-accent corner-accent--br" />

      {/* Content */}
      <h1 className="page-title">HOME</h1>
      <p className="page-subtitle">Welcome to the experience</p>

      {/* Page number */}
      <div className="page-number">01 / 03</div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <span>Explore</span>
        <div className="scroll-line" />
      </div>
    </div>
  );
}
