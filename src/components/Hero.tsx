import { m } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import heroImageSrc from '@/assets/hero-hotel.webp?w=1280&format=webp';
import heroImageSrcSet from '@/assets/hero-hotel.webp?w=640;960;1280;1600;1920&format=webp&as=srcset';

const Hero = () => {
  return (
    <section id="inicio" className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImageSrc}
          srcSet={heroImageSrcSet}
          alt="Casa Azulik - Vista panorámica del hotel frente al océano Pacífico en Playa Popoyo"
          className="w-full h-full object-cover"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          width={1920}
          height={1080}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-deep/70 via-ocean-deep/60 to-ocean-deep/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl"
        >
          <m.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-light text-primary-foreground mb-6 leading-tight"
            style={{ textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 2px 8px rgba(0,0,0,0.6)' }}
          >
            Hotel en Playa Popoyo Nicaragua
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="block text-xl md:text-2xl lg:text-3xl font-sans font-normal mt-4 tracking-widest uppercase text-primary-foreground"
            style={{ textShadow: '0 2px 12px rgba(0,0,0,0.8)' }}
          >
            Casa Azulik
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button variant="hero" size="xl" onClick={() => document.getElementById('habitaciones')?.scrollIntoView({ behavior: 'smooth' })}>
              Reservar Ahora
            </Button>
            <Button variant="heroOutline" size="xl" onClick={() => document.getElementById('habitaciones')?.scrollIntoView({ behavior: 'smooth' })}>
              Explorar
            </Button>
          </m.div>
        </m.div>

        {/* Scroll Indicator */}
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <m.a
            href="#sobre-nosotros"
            aria-label="Desplazarse hacia la sección Sobre Nosotros"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
          >
            <span className="text-xs tracking-widest uppercase">Descubre</span>
            <ChevronDown size={24} />
          </m.a>
        </m.div>
      </div>
    </section>
  );
};

export default Hero;
