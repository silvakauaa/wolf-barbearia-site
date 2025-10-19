import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/wolf-hero.jpg";

const WolfHero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToNext = () => {
    const servicos = document.getElementById("servicos");
    if (servicos) {
      servicos.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Aurora Effect Background */}
      <div className="absolute inset-0 bg-gradient-aurora">
        <div className="aurora-blob w-[500px] h-[500px] bg-primary/25 -top-32 -left-32" style={{ animationDuration: "25s" }} />
        <div className="aurora-blob w-[400px] h-[400px] bg-primary/20 -bottom-20 -right-20" style={{ animationDuration: "20s", animationDelay: "-5s" }} />
        <div className="aurora-blob w-[350px] h-[350px] bg-primary/15 top-1/2 left-1/2" style={{ animationDuration: "30s", animationDelay: "-10s" }} />
      </div>

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Wolf Barbearia"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-overlay" />
      </div>

      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 z-[1] opacity-[0.015] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`
        }}
      />

      {/* Content */}
      <div
        className={`relative z-10 text-center px-6 max-w-5xl transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-foreground mb-8 tracking-tighter uppercase leading-[0.95] drop-shadow-2xl">
          Estilo Que <span className="text-gradient">Deixa</span> Uma Marca
        </h1>
        <p className="text-xl md:text-2xl text-foreground/80 font-light tracking-wide mb-12 max-w-3xl mx-auto">
          Onde a precisão encontra a arte. Bem-vindo à Wolf Barbearia.
        </p>
        <Button
          onClick={scrollToNext}
          className="bg-primary hover:bg-primary/90 hover:scale-105 text-primary-foreground text-lg px-10 py-7 uppercase tracking-wider font-headings font-semibold shadow-glow transition-all duration-300"
        >
          Conheça os Serviços
        </Button>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 text-foreground/50 hover:text-primary transition-all duration-300 animate-bounce hover:scale-110"
        aria-label="Scroll para próxima seção"
      >
        <ChevronDown size={36} strokeWidth={2} />
      </button>
    </section>
  );
};

export default WolfHero;
