import { useEffect, useRef, useState } from "react";
import { Phone, MapPin, MessageCircle, Instagram } from "lucide-react";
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
      className="py-24 md:py-32 bg-background relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 via-background to-secondary/50 pointer-events-none" />
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="mb-20">
          <h2
            className={`text-5xl md:text-7xl font-bold mb-4 uppercase tracking-tighter transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Entre em Contato
          </h2>
          <p
            className={`text-muted-foreground text-lg max-w-2xl mx-auto transition-all duration-1000 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Pronto para transformar seu visual? Entre em contato conosco
          </p>
        </div>

        <div
          className={`max-w-4xl mx-auto bg-gradient-card border border-border rounded-sm p-10 md:p-14 shadow-elegant mb-12 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid md:grid-cols-2 gap-10">
            {/* Contact Info */}
            <div className="space-y-8 text-left">
              <div className="flex items-start gap-5 group cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-all duration-300">
                  <Phone className="text-primary w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Telefone / WhatsApp</p>
                  <a href="tel:+556399198437" className="text-2xl font-headings font-bold hover:text-primary transition-colors">
                    (63) 9919-8437
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5 group">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-all duration-300">
                  <MapPin className="text-primary w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Endereço</p>
                  <p className="text-lg text-foreground/90">
                    R. Santa Catarina, 1295<br />
                    ABV II, Tocantinópolis - TO
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5 group">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-all duration-300">
                  <Instagram className="text-primary w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Redes Sociais</p>
                  <a href="#" className="text-lg text-foreground/90 hover:text-primary transition-colors">
                    @wolfbarbearia
                  </a>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="flex flex-col justify-center items-center bg-background/50 rounded-sm p-8 border border-border/50">
              <MessageCircle className="w-16 h-16 text-primary mb-6 animate-float" />
              <h3 className="text-2xl font-bold mb-4 uppercase">Agende Agora</h3>
              <p className="text-muted-foreground mb-8 text-center">
                Fale conosco via WhatsApp e garanta seu horário
              </p>
              <Button
                onClick={() => window.open("https://wa.me/556399198437", "_blank")}
                className="bg-primary hover:bg-primary/90 hover:scale-105 text-primary-foreground text-lg px-8 py-6 uppercase tracking-wider font-headings font-semibold shadow-glow transition-all duration-300 w-full"
              >
                Chamar no WhatsApp
              </Button>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div
          className={`flex justify-center gap-6 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-full border-2 border-border hover:border-primary flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-glow"
          >
            <Instagram className="w-6 h-6" />
          </a>
          <a 
            href="https://wa.me/556399198437" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-full border-2 border-border hover:border-primary flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-glow"
          >
            <MessageCircle className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default WolfContact;
