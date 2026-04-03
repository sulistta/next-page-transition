import { PageScene } from "../_components/page-scene";

export default function ClaudeAboutPage() {
  return (
    <PageScene
      accent="about"
      pageNumber="02 / 03"
      subtitle="Crafting digital experiences"
      title="ABOUT"
      orbs={[
        {
          width: "450px",
          height: "450px",
          background: "radial-gradient(circle, #00d4ff 0%, transparent 70%)",
          top: "5%",
          left: "-8%",
        },
        {
          width: "350px",
          height: "350px",
          background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
          bottom: "10%",
          right: "-5%",
          animationDelay: "4s",
        },
      ]}
      circles={[
        { width: "250px", height: "250px", top: "20%", right: "12%" },
        {
          width: "350px",
          height: "350px",
          bottom: "10%",
          left: "8%",
          animationDelay: "3s",
        },
      ]}
      lines={[
        { height: "150px", top: "8%", right: "22%" },
        { height: "60px", bottom: "25%", left: "35%" },
      ]}
      dots={[
        { top: "35%", left: "22%" },
        { bottom: "20%", right: "25%", animationDelay: "2s" },
      ]}
    />
  );
}
