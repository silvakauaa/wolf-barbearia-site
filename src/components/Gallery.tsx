import { useEffect, useRef, useState } from "react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const galleryImages = [
  { src: gallery1, alt: "Paisagem dramática ao pôr do sol", className: "md:row-span-2" },
  { src: gallery2, alt: "Fotografia urbana noturna com bokeh", className: "" },
  { src: gallery3, alt: "Retrato de casamento romântico", className: "" },
  { src: gallery4, alt: "Arquitetura moderna minimalista", className: "md:row-span-2" },
  { src: gallery5, alt: "Retrato fashion editorial", className: "md:row-span-2" },
  { src: gallery6, alt: "Fotografia macro de flores", className: "" },
];

const Gallery = () => {
  const [visibleImages, setVisibleImages] = useState<boolean[]>(new Array(6).fill(false));
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate images one by one
            galleryImages.forEach((_, index) => {
              setTimeout(() => {
                setVisibleImages(prev => {
                  const newState = [...prev];
                  newState[index] = true;
                  return newState;
                });
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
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
      id="galeria"
      ref={sectionRef}
      className="py-24 md:py-32 bg-secondary"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            Galeria
          </h2>
          <div className="h-1 w-16 bg-accent mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Uma seleção dos meus trabalhos recentes
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto auto-rows-[280px]">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-sm shadow-elegant hover:shadow-hover transition-all duration-500 ${
                image.className
              } ${
                visibleImages[index] ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
