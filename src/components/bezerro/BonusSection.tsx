import { memo, useRef, useEffect, useState, useMemo } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import f06 from "@/assets/bezerro/ficha-06.webp";
import f06s from "@/assets/bezerro/ficha-06-600.webp";
import f13 from "@/assets/bezerro/ficha-13.webp";
import f13s from "@/assets/bezerro/ficha-13-600.webp";
import f25 from "@/assets/bezerro/ficha-25.webp";
import f25s from "@/assets/bezerro/ficha-25-600.webp";
import f48 from "@/assets/bezerro/ficha-48.webp";
import f48s from "@/assets/bezerro/ficha-48-600.webp";
import f61 from "@/assets/bezerro/ficha-61.webp";
import f61s from "@/assets/bezerro/ficha-61-600.webp";
import f85 from "@/assets/bezerro/ficha-85.webp";
import f85s from "@/assets/bezerro/ficha-85-600.webp";
import f87 from "@/assets/bezerro/ficha-87.webp";
import f87s from "@/assets/bezerro/ficha-87-600.webp";

const PROJECT_IMAGE_WIDTH = 864;
const PROJECT_IMAGE_HEIGHT = 1152;

const BonusSection = memo(() => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  // Só baixa as fichas 3 em diante quando o carrossel estiver chegando na tela,
  // para não disputar banda com a imagem principal e o vídeo no topo.
  const [loadAll, setLoadAll] = useState(false);

  const autoplayPlugin = useMemo(() => Autoplay({ delay: 1400, stopOnInteraction: false }), []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          autoplayPlugin.play();
        } else {
          autoplayPlugin.stop();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadAll(true);
          near.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    near.observe(el);
    return () => {
      observer.disconnect();
      near.disconnect();
    };
  }, [autoplayPlugin]);

  const projects = [
    { image: f06, small: f06s, alt: "Ficha 06: Bezerro nasceu e não respira" },
    { image: f13, small: f13s, alt: "Ficha 13: Colostro: a vacina que vem no leite" },
    { image: f25, small: f25s, alt: "Ficha 25: Umbigo inchado: infecção ou hérnia?" },
    { image: f48, small: f48s, alt: "Ficha 48: Bezerro mancando" },
    { image: f61, small: f61s, alt: "Ficha 61: Quanto leite dar, sem chute" },
    { image: f85, small: f85s, alt: "Ficha 85: Peso sem balança: a fita" },
    { image: f87, small: f87s, alt: "Ficha 87: A hora certa de desmamar" },
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-poppins bg-[linear-gradient(135deg,#e0b03a,#b8860f,#d9a521)] bg-clip-text text-transparent animate-fade-in hover:scale-105 transition-all duration-500 cursor-default">
              VEJA COMO AS FICHAS VÊM MASTIGADAS PRA VOCÊ 👇🏻
            </h2>
          </div>

          <div className="mt-16">
            <div className="relative max-w-4xl mx-auto">
              <Carousel
                plugins={[autoplayPlugin]}
                opts={{ align: "start", loop: true }}
                className="w-full"
              >
                <CarouselContent className="-ml-2 md:-ml-4">
                  {projects.map((project, index) => (
                    <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                      <div className="p-1">
                        <div className="rounded-xl overflow-hidden border-[3px] border-[#2f5a37] bg-[#2f5a37] shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                          <img
                            src={loadAll || index < 2 ? project.image : undefined}
                            srcSet={loadAll || index < 2 ? `${project.small} 600w, ${project.image} 864w` : undefined}
                            sizes="(min-width: 1024px) 290px, (min-width: 768px) 430px, calc(100vw - 40px)"
                            alt={project.alt}
                            width={PROJECT_IMAGE_WIDTH}
                            height={PROJECT_IMAGE_HEIGHT}
                            className="w-full h-auto aspect-[3/4] object-contain bg-[#fbf8f2]"
                            loading={loadAll ? "eager" : "lazy"}
                            decoding="async"
                          />
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
              </Carousel>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

BonusSection.displayName = "BonusSection";

export default BonusSection;
