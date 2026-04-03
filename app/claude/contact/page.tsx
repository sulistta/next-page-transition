import { PageScene } from "../_components/page-scene";

export default function ClaudeContactPage() {
  return (
    <PageScene
      accent="contact"
      pageNumber="03 / 03"
      subtitle="Let's build something together"
      title="CONTACT"
      orbs={[
        {
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, #ff6b9d 0%, transparent 70%)",
          bottom: "0%",
          left: "50%",
          transform: "translateX(-50%)",
        },
        {
          width: "300px",
          height: "300px",
          background: "radial-gradient(circle, #fbbf24 0%, transparent 70%)",
          top: "10%",
          right: "10%",
          animationDelay: "5s",
        },
      ]}
      circles={[
        { width: "400px", height: "400px", top: "5%", left: "20%" },
        {
          width: "180px",
          height: "180px",
          bottom: "25%",
          right: "20%",
          animationDelay: "1s",
        },
      ]}
      lines={[
        { height: "100px", top: "15%", left: "40%" },
        { height: "90px", bottom: "10%", right: "18%" },
      ]}
      dots={[
        { top: "18%", left: "30%" },
        { bottom: "35%", right: "15%", animationDelay: "0.8s" },
        { top: "50%", left: "12%", animationDelay: "2.5s" },
      ]}
    />
  );
}
