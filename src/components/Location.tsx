import { m, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin } from 'lucide-react';
import locationImageSrc from '@/assets/location-popoyo.webp?w=1200&format=webp';
import locationImageSrcSet from '@/assets/location-popoyo.webp?w=600;900;1200;1600&format=webp&as=srcset';

const Location = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="ubicacion" className="relative py-24 md:py-32 overflow-hidden cv-auto">
      {/* Decorative background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={locationImageSrc}
          srcSet={locationImageSrcSet}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
          width={1200}
          height={800}
          sizes="100vw"
        />
        
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-center">
          <m.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="bg-white/80 backdrop-blur-sm p-8 rounded-sm"
          >
            <p className="font-sans text-sm tracking-[0.2em] uppercase text-ocean mb-4">
              Ubicación
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ocean-deep mb-6 leading-tight">
              Cómo Llegar
            </h2>
            <div className="w-20 h-0.5 bg-sunset mb-8" />
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-ocean/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-ocean" size={20} />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-ocean-deep mb-1">Dirección</h3>
                  <p className="font-sans text-muted-foreground">
                    Playa Popoyo, Tola, Rivas<br />Nicaragua, Centroamérica
                  </p>
                </div>
              </div>
            </div>
          </m.div>

          <m.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-elevated">
              <a
                href="https://waze.com/ul/hd44c0u8qh"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block h-full w-full"
                aria-label="Abrir ubicacion de Casa Azulik en Waze"
              >
                <img
                  src={locationImageSrc}
                  srcSet={locationImageSrcSet}
                  alt="Mapa de ubicacion de Casa Azulik en Playa Popoyo"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={800}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-ocean-deep/30 transition-colors group-hover:bg-ocean-deep/20" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <div className="inline-flex items-center gap-2 rounded-sm bg-white/90 px-4 py-2 text-sm text-ocean-deep shadow">
                    <MapPin size={16} />
                    Ver en Waze
                  </div>
                </div>
              </a>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default Location;
