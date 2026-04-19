import { m, useInView } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import about1Src from '@/assets/about-1.webp?w=800&format=webp';
import about1SrcSet from '@/assets/about-1.webp?w=480;800;1200;1600&format=webp&as=srcset';
import about2Src from '@/assets/about-2.webp?w=800&format=webp';
import about2SrcSet from '@/assets/about-2.webp?w=480;800;1200;1600&format=webp&as=srcset';
import about3Src from '@/assets/about-3.webp?w=800&format=webp';
import about3SrcSet from '@/assets/about-3.webp?w=480;800;1200;1600&format=webp&as=srcset';
import about4Src from '@/assets/about-4.webp?w=800&format=webp';
import about4SrcSet from '@/assets/about-4.webp?w=480;800;1200;1600&format=webp&as=srcset';
import about5Src from '@/assets/about-5.webp?w=800&format=webp';
import about5SrcSet from '@/assets/about-5.webp?w=480;800;1200;1600&format=webp&as=srcset';
import about6Src from '@/assets/about-6.webp?w=800&format=webp';
import about6SrcSet from '@/assets/about-6.webp?w=480;800;1200;1600&format=webp&as=srcset';
import about7Src from '@/assets/about-7.webp?w=800&format=webp';
import about7SrcSet from '@/assets/about-7.webp?w=480;800;1200;1600&format=webp&as=srcset';
import about8Src from '@/assets/about-8.webp?w=800&format=webp';
import about8SrcSet from '@/assets/about-8.webp?w=480;800;1200;1600&format=webp&as=srcset';

const images = [
  { src: about1Src, srcSet: about1SrcSet, alt: 'Piscina y terraza de Casa Azulik' },
  { src: about2Src, srcSet: about2SrcSet, alt: 'Pasillo hacia el mar con vista a la piscina' },
  { src: about3Src, srcSet: about3SrcSet, alt: 'Área lounge frente al océano' },
  { src: about4Src, srcSet: about4SrcSet, alt: 'Camastros junto a la piscina con olas del Pacífico' },
  { src: about5Src, srcSet: about5SrcSet, alt: 'Vista aérea del hotel con el océano de fondo' },
  { src: about6Src, srcSet: about6SrcSet, alt: 'Palapa en la playa al atardecer' },
  { src: about7Src, srcSet: about7SrcSet, alt: 'Entrada principal con escaleras de madera' },
  { src: about8Src, srcSet: about8SrcSet, alt: 'Camastros frente a la playa y piscina' },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % images.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  }, []);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [isHovered, next]);

  return (
    <section id="sobre-nosotros" className="py-24 md:py-32 bg-cream cv-auto">
      <div className="container mx-auto px-6">
        {/* Text Header */}
        <m.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="font-sans text-sm tracking-[0.2em] uppercase text-ocean mb-4">
            Bienvenidos
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ocean-deep mb-6 leading-tight">
            Tu Paraíso en la Costa del Pacífico
          </h2>
          <div className="w-20 h-0.5 bg-sunset mx-auto mb-8" />
          <div className="flex justify-center gap-12">
            <div>
              <p className="font-serif text-4xl text-ocean-deep">6</p>
              <p className="font-sans text-sm text-muted-foreground uppercase tracking-wider">Suites</p>
            </div>
            <div>
              <p className="font-serif text-4xl text-ocean-deep">5m</p>
              <p className="font-sans text-sm text-muted-foreground uppercase tracking-wider">De la playa</p>
            </div>
            <div>
              <p className="font-serif text-4xl text-ocean-deep">∞</p>
              <p className="font-sans text-sm text-muted-foreground uppercase tracking-wider">Vistas al mar</p>
            </div>
          </div>
        </m.div>

        {/* Full-width Carousel */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div
            className="relative group overflow-hidden rounded-sm shadow-elevated max-w-6xl mx-auto"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* 16:9 on all screens — perfect for landscape photos */}
            <div className="relative w-full aspect-[16/10] md:aspect-[16/9]">
              {images.map((img, index) => {
                const isVisible = index === current;
                const isAdjacent = index === (current + 1) % images.length || index === (current - 1 + images.length) % images.length;
                if (!isVisible && !isAdjacent) return null;
                return (
                  <img
                    key={index}
                    src={img.src}
                    srcSet={img.srcSet}
                    alt={img.alt}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    width={1600}
                    height={900}
                    sizes="(max-width: 1024px) 100vw, 960px"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                      isVisible ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                );
              })}
            </div>

            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              aria-label="Siguiente foto"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === current
                      ? 'bg-white w-6'
                      : 'bg-white/50 hover:bg-white/80'
                  }`}
                  aria-label={`Ver foto ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
};

export default About;
