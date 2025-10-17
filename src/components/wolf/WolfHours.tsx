import { useEffect, useRef, useState } from "react";
import { Clock } from "lucide-react";

const WolfHours = () => {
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
      { threshold: 0.3 }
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
      id="horarios"
      ref={sectionRef}
      className="py-24 md:py-32 bg-background"
    >
      <div className="container mx-auto px-6">
        <div
          className={`max-w-5xl mx-auto border border-border rounded-sm p-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-8 h-8 text-primary" />
                <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight">
                  Estamos Disponíveis
                </h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Escolha o melhor momento para forjar seu estilo. Estamos prontos para te receber.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center py-4 border-b border-border">
                <span className="text-lg font-headings font-semibold uppercase tracking-wider">
                  Seg - Sáb
                </span>
                <span className="text-xl font-bold text-primary">
                  9:00 - 20:00
                </span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-border opacity-50">
                <span className="text-lg font-headings font-semibold uppercase tracking-wider">
                  Domingo
                </span>
                <span className="text-xl font-bold">
                  Fechado
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WolfHours;
