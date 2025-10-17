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
      className="py-24 md:py-32 bg-secondary"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center uppercase tracking-tight">
          Nossos Serviços
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`bg-card p-8 rounded-sm border border-border hover:border-primary transition-all duration-500 hover:-translate-y-2 hover:shadow-glow ${
                  visibleCards[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <div className="mb-6 w-14 h-14 bg-primary/10 rounded-sm flex items-center justify-center">
                  <Icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold mb-3 uppercase">{service.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {service.description}
                </p>
                <span className="text-3xl font-headings font-bold text-primary">
                  {service.price}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WolfServices;
