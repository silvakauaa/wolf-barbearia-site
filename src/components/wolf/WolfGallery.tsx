import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import gallery1 from "@/assets/gallery-haircut.jpg";
import gallery2 from "@/assets/gallery-beard.jpg";
import gallery3 from "@/assets/gallery-client.jpg";

const images = [
  { src: gallery1, alt: "Corte de cabelo moderno" },
  { src: gallery2, alt: "Barba bem desenhada" },
  { src: gallery3, alt: "Cliente satisfeito" },
];

const WolfGallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="galeria" className="py-24 md:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background/20 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-bold mb-4 uppercase tracking-tighter">
            Nossa Arte
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Veja alguns dos nossos melhores trabalhos e transformações
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden rounded-sm shadow-elegant border border-border/50 hover:border-primary/30 transition-all duration-500">
            <img
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
              className="w-full h-[500px] md:h-[650px] object-cover transition-all duration-700"
            />
            {/* Image overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-primary hover:scale-110 w-14 h-14 rounded-full shadow-glow border border-border/50 transition-all duration-300"
          >
            <ChevronLeft className="w-7 h-7" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-primary hover:scale-110 w-14 h-14 rounded-full shadow-glow border border-border/50 transition-all duration-300"
          >
            <ChevronRight className="w-7 h-7" />
          </Button>

          {/* Indicators */}
          <div className="flex justify-center gap-3 mt-8">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-primary w-12" : "bg-muted w-8 hover:w-10 hover:bg-muted-foreground"
                }`}
                aria-label={`Ir para imagem ${index + 1}`}
              />
            ))}
          </div>

          {/* Image counter */}
          <div className="text-center mt-6 text-sm text-muted-foreground font-headings tracking-wider">
            {currentIndex + 1} / {images.length}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WolfGallery;
