import { useEffect, useRef, useState } from "react";
import { Scissors, Sparkles, Droplets } from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "Corte de Cabelo",
    description: "Tesoura, máquina ou navalha. Um corte preciso para o líder da alcateia.",
    price: "R$ 50,00",
  },
  {
    icon: Sparkles,
    title: "Barbas",
    description: "Design, hidratação e o clássico ritual da toalha quente para uma barba impecável.",
    price: "R$ 40,00",
  },
  {
    icon: Droplets,
    title: "Tratamento de Cabelo",
    description: "Hidratação profunda para cabelo e barba, recuperando a vitalidade e o brilho.",
    price: "R$ 35,00",
  },
];

const WolfServices = () => {
  const [visibleCards, setVisibleCards] = useState<boolean[]>(new Array(3).fill(false));
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            services.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards(prev => {
                  const newState = [...prev];
                  newState[index] = true;
                  return newState;
                });
              }, index * 150);
            });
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
      id="servicos"
      ref={sectionRef}
      className="py-24 md:py-32 bg-secondary relative overflow-hidden"
    >
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/50 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-bold mb-4 uppercase tracking-tighter">
            Nossos Serviços
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Serviços premium para homens que valorizam qualidade e estilo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`group bg-gradient-card p-10 rounded-sm border border-border hover:border-primary transition-all duration-500 hover:-translate-y-3 hover:shadow-glow relative overflow-hidden ${
                  visibleCards[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="mb-8 w-16 h-16 bg-primary/10 rounded-sm flex items-center justify-center group-hover:bg-primary/20 transition-all duration-500 group-hover:scale-110">
                    <Icon className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform duration-500" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 uppercase group-hover:text-primary transition-colors duration-300">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed text-base">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <span className="text-4xl font-headings font-bold text-primary group-hover:scale-110 transition-transform duration-300 inline-block">
                      {service.price}
                    </span>
                    <span className="text-sm text-muted-foreground uppercase tracking-wider">
                      Por serviço
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WolfServices;
