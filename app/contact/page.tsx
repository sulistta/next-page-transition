export default function Contact() {
  return (
    <div className="page-container contact-accent noise-bg">
      <div className="grid-pattern" />

      {/* Gradient orbs */}
      <div
        className="gradient-orb"
        style={{
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, #ff6b9d 0%, transparent 70%)",
          bottom: "0%",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      />
      <div
        className="gradient-orb"
        style={{
          width: "300px",
          height: "300px",
          background: "radial-gradient(circle, #fbbf24 0%, transparent 70%)",
          top: "10%",
          right: "10%",
          animationDelay: "5s",
        }}
      />

      {/* Decorative circles */}
      <div
        className="page-deco-circle"
        style={{ width: "400px", height: "400px", top: "5%", left: "20%" }}
      />
      <div
        className="page-deco-circle"
        style={{
          width: "180px",
          height: "180px",
          bottom: "25%",
          right: "20%",
          animationDelay: "1s",
        }}
      />

      {/* Decorative lines */}
      <div
        className="page-deco-line"
        style={{ height: "100px", top: "15%", left: "40%" }}
      />
      <div
        className="page-deco-line"
        style={{ height: "90px", bottom: "10%", right: "18%" }}
      />

      {/* Decorative dots */}
      <div className="page-deco-dot" style={{ top: "18%", left: "30%" }} />
      <div
        className="page-deco-dot"
        style={{ bottom: "35%", right: "15%", animationDelay: "0.8s" }}
      />
      <div
        className="page-deco-dot"
        style={{ top: "50%", left: "12%", animationDelay: "2.5s" }}
      />

      {/* Corner accents */}
      <div className="corner-accent corner-accent--tl" />
      <div className="corner-accent corner-accent--br" />

      {/* Content */}
      <h1 className="page-title">CONTACT</h1>
      <p className="page-subtitle">Let&apos;s build something together</p>

      {/* Page number */}
      <div className="page-number">03 / 03</div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <span>Explore</span>
        <div className="scroll-line" />
      </div>
    </div>
  );
}
