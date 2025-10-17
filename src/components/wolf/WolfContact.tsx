import { useEffect, useRef, useState } from "react";
import { Phone, MapPin, Instagram, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";

const WolfContact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      id="contato"
      ref={sectionRef}
      className="py-24 md:py-32 bg-background"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center uppercase tracking-tight">
          Onde nos Encontrar
        </h2>

        <div
          className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Pronto para transformar seu visual? Agende seu horário ou tire suas dúvidas.
          </p>

          <div className="space-y-6 mb-12">
            <div className="flex items-center justify-center gap-3">
              <Phone className="w-6 h-6 text-primary" />
              <a
                href="tel:+556399198437"
                className="text-3xl font-bold hover:text-primary transition-colors"
              >
                (63) 99198-8437
              </a>
            </div>

            <div className="flex items-center justify-center gap-3 text-muted-foreground">
              <MapPin className="w-5 h-5" />
              <p className="text-lg">
                R. Santa Catarina, 1295 - ABV II, Tocantinópolis - TO
              </p>
            </div>
          </div>

          <Button
            onClick={() => window.open("https://wa.me/556399198437", "_blank")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 uppercase tracking-wider font-headings font-semibold mb-8"
          >
            Chamar no WhatsApp
          </Button>

          <div className="flex items-center justify-center gap-6 mt-8">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-secondary border border-border flex items-center justify-center hover:bg-primary hover:border-primary transition-all"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-secondary border border-border flex items-center justify-center hover:bg-primary hover:border-primary transition-all"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WolfContact;
