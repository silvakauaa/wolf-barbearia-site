import { useEffect, useRef, useState } from "react";
import { Instagram } from "lucide-react";
import barber1 from "@/assets/barber-1.jpg";
import barber2 from "@/assets/barber-2.jpg";

const team = [
  {
    name: "Vinicius Wolf",
    role: "Lobo Chefe & Fundador",
    image: barber1,
  },
  {
    name: "Junior Barber",
    role: "Especialista em Cortes",
    image: barber2,
  },
];

const WolfTeam = () => {
  const [visibleCards, setVisibleCards] = useState<boolean[]>(new Array(2).fill(false));
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            team.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards(prev => {
                  const newState = [...prev];
                  newState[index] = true;
                  return newState;
                });
              }, index * 200);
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
      id="equipe"
      ref={sectionRef}
      className="py-24 md:py-32 bg-background"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center uppercase tracking-tight">
          Nossa Equipe
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <div
              key={index}
              className={`text-center transition-all duration-700 ${
                visibleCards[index] ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
            >
              <div className="mb-6 overflow-hidden rounded-sm">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-96 object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
              <h3 className="text-3xl font-bold mb-2 uppercase">{member.name}</h3>
              <p className="text-lg text-muted-foreground">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WolfTeam;
