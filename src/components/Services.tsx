import { useEffect, useRef, useState } from "react";
import { Camera, Video, Users, Building2 } from "lucide-react";
import { Card } from "@/components/ui/card";

const services = [
  {
    icon: Camera,
    title: "Fotografia de Casamentos",
    description: "Capture os momentos mais especiais do seu grande dia com sensibilidade e arte.",
  },
  {
    icon: Users,
    title: "Retratos Pessoais",
    description: "Sessões fotográficas personalizadas que revelam sua essência e personalidade.",
  },
  {
    icon: Video,
    title: "Produção Audiovisual",
    description: "Vídeos profissionais para eventos, empresas e projetos criativos.",
  },
  {
    icon: Building2,
    title: "Fotografia Corporativa",
    description: "Imagens profissionais para empresas, produtos e marketing institucional.",
  },
];

const Services = () => {
  const [visibleCards, setVisibleCards] = useState<boolean[]>(new Array(4).fill(false));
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
      className="py-24 md:py-32 bg-background"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            Serviços
          </h2>
          <div className="h-1 w-16 bg-accent mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Soluções profissionais para cada necessidade
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className={`p-8 hover:shadow-hover transition-all duration-500 border-border bg-card ${
                  visibleCards[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <div className="mb-6">
                  <div className="w-14 h-14 rounded-sm bg-accent/10 flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
