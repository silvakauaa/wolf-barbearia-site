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
        <div className="aurora-blob w-96 h-96 bg-primary/30 -top-20 -left-20" style={{ animationDuration: "25s" }} />
        <div className="aurora-blob w-80 h-80 bg-primary/20 -bottom-10 -right-10" style={{ animationDuration: "20s", animationDelay: "-5s" }} />
        <div className="aurora-blob w-72 h-72 bg-primary/25 top-1/2 left-1/2" style={{ animationDuration: "30s", animationDelay: "-10s" }} />
      </div>

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Wolf Barbearia"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-overlay" />
      </div>

      {/* Content */}
      <div
        className={`relative z-10 text-center px-6 max-w-4xl transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h1 className="text-6xl md:text-8xl font-bold text-foreground mb-6 tracking-tight uppercase leading-tight">
          Estilo Que Deixa Uma Marca
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground font-light tracking-wide mb-8">
          Onde a precisão encontra a arte. Bem-vindo à Wolf Barbearia.
        </p>
        <Button
          onClick={scrollToNext}
          className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 uppercase tracking-wider font-headings font-semibold"
        >
          Conheça os Serviços
        </Button>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-foreground/60 hover:text-primary transition-colors animate-bounce"
        aria-label="Scroll para próxima seção"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
};

export default WolfHero;
