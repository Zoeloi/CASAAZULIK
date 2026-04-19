import { m, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Waves, UtensilsCrossed } from 'lucide-react';
import menuQR from '@/assets/menu-qr.jpeg';

const experiences = [
  {
    icon: Waves,
    title: 'Surf',
    description: 'Nuestra playa Popoyo es famosa mundialmente por sus olas perfectas. Ya seas principiante o experto, aquí encontrarás las condiciones ideales para surfear.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Gastronomía',
    description: 'Cocina Nicaragüense a tu deleite. Disfruta de los sabores auténticos de nuestra tierra con ingredientes frescos del Pacífico y productos locales.',
  },
];

const Experiences = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experiencias" className="py-24 md:py-32 bg-ocean-deep text-primary-foreground cv-auto">
      <div className="container mx-auto px-6">
        <m.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="font-sans text-sm tracking-[0.2em] uppercase text-ocean-light mb-4">
            Descubre
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
            Experiencias Únicas
          </h2>
          <div className="w-20 h-0.5 bg-sunset mx-auto mb-8" />
          <p className="font-sans text-primary-foreground/80 leading-relaxed">
            Más allá del alojamiento, Casa Azulik te invita a vivir momentos 
            inolvidables en uno de los destinos más auténticos de Centroamérica.
          </p>
        </m.div>

        <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {experiences.map((exp, index) => (
            <m.div
              key={exp.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group text-center p-8 rounded-sm bg-ocean/20 hover:bg-ocean/30 transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-sunset/20 mb-6 group-hover:bg-sunset/30 transition-colors">
                <exp.icon size={28} className="text-sunset" />
              </div>
              <h3 className="font-serif text-2xl mb-4">{exp.title}</h3>
              <p className="font-sans text-sm text-primary-foreground/70 leading-relaxed">
                {exp.description}
              </p>
            </m.div>
          ))}
        </div>

        {/* Menu Section */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 max-w-md mx-auto text-center"
        >
          <div className="p-10 rounded-sm bg-ocean/20 backdrop-blur-sm border border-ocean-light/10">
            <p className="font-serif text-3xl md:text-4xl text-primary-foreground mb-2">
              Conoce Nuestro Menú
            </p>
            <div className="w-16 h-0.5 bg-sunset mx-auto mb-4" />
            <p className="font-sans text-sm text-primary-foreground/70 mb-8 leading-relaxed">
              Escanea el código y descubre los sabores que te esperan
            </p>
            <div className="inline-block p-3 bg-white rounded-lg shadow-lg">
              <img
                src={menuQR}
                alt="QR Code del menú de Casa Azulik"
                className="w-48 h-48 object-contain"
                loading="lazy"
                decoding="async"
                width={192}
                height={192}
              />
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
};

export default Experiences;
