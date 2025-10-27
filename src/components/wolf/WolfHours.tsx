import { useEffect, useRef, useState } from "react";
import { Clock, Calendar } from "lucide-react";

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
      className="py-24 md:py-32 bg-secondary/50 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/30 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div
          className={`max-w-5xl mx-auto bg-gradient-card border border-border rounded-sm p-12 md:p-16 shadow-elegant hover:border-primary/50 transition-all duration-1000 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
                  <Clock className="w-7 h-7 text-primary" />
                </div>
                <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter">
                  Horários
                </h2>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Escolha o melhor momento para transformar seu visual. Estamos prontos para te receber com excelência.
              </p>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Calendar className="w-5 h-5" />
                <span>Agendamento recomendado para melhor atendimento</span>
              </div>
            </div>

            <div className="space-y-6 font-headings">
              <div className="bg-background/50 rounded-sm p-6 border border-border/50 hover:border-primary/50 transition-all duration-300">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-sm text-muted-foreground uppercase tracking-wider block mb-2">Segunda a Sábado</span>
                    <span className="text-2xl font-bold text-primary">9:00 - 20:00</span>
                  </div>
                  <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                </div>
              </div>
              
              <div className="bg-background/30 rounded-sm p-6 border border-border/30 opacity-60">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-sm text-muted-foreground uppercase tracking-wider block mb-2">Domingo</span>
                    <span className="text-2xl font-bold">Fechado</span>
                  </div>
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WolfHours;
