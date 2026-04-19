import { m, useInView } from 'framer-motion';
import { useRef } from 'react';
import RoomCard from './RoomCard';
import { roomsSummary } from '@/data/rooms';

const Rooms = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="habitaciones" className="py-24 md:py-32 bg-background cv-auto">
      <div className="container mx-auto px-6">
        <m.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="font-sans text-sm tracking-[0.2em] uppercase text-ocean mb-4">
            Alojamiento
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ocean-deep mb-6">
            Nuestras Habitaciones
          </h2>
          <div className="w-20 h-0.5 bg-sunset mx-auto mb-8" />
          <p className="font-sans text-muted-foreground leading-relaxed">
            Cada habitación ha sido diseñada para ofrecer una experiencia única, 
            combinando el confort moderno con la belleza natural del entorno tropical.
          </p>
        </m.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {roomsSummary.map((room, index) => (
            <RoomCard key={room.slug} {...room} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
