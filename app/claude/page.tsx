import { PageScene } from "./_components/page-scene";

export default function ClaudeHomePage() {
  return (
    <PageScene
      accent="home"
      pageNumber="01 / 03"
      subtitle="Welcome to the experience"
      title="HOME"
      orbs={[
        {
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, #c8ff00 0%, transparent 70%)",
          top: "10%",
          right: "-10%",
        },
        {
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, #00d4ff 0%, transparent 70%)",
          bottom: "5%",
          left: "-5%",
          animationDelay: "3s",
        },
      ]}
      circles={[
        { width: "300px", height: "300px", top: "15%", left: "10%" },
        {
          width: "200px",
          height: "200px",
          bottom: "20%",
          right: "15%",
          animationDelay: "2s",
        },
      ]}
      lines={[
        { height: "120px", top: "10%", left: "25%" },
        { height: "80px", bottom: "15%", right: "30%" },
      ]}
      dots={[
        { top: "25%", right: "20%" },
        { bottom: "30%", left: "18%", animationDelay: "1.5s" },
      ]}
    />
  );
}
