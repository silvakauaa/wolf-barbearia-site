import { useEffect, useRef, useState } from "react";
import aboutPhoto from "@/assets/about-photo.jpg";

const About = () => {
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
      id="sobre"
      ref={sectionRef}
      className="py-24 md:py-32 bg-background"
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center max-w-6xl mx-auto">
          {/* Image */}
          <div
            className={`transition-all duration-1000 delay-100 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative">
              <img
                src={aboutPhoto}
                alt="Alex Morgan"
                className="w-full rounded-sm shadow-elegant"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-sm -z-10" />
            </div>
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              Sobre
            </h2>
            <div className="h-1 w-16 bg-accent mb-8" />
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Com mais de 10 anos de experiência, capturo momentos que contam histórias. 
              Minha paixão pela fotografia e videografia me permite criar imagens que vão 
              além do visual, tocando emoções e preservando memórias.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Especializado em fotografia de casamentos, retratos corporativos e 
              produção audiovisual, trabalho com dedicação para transformar cada 
              projeto em uma obra única e autêntica.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Cada clique é uma oportunidade de criar algo extraordinário.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
