import { m } from 'framer-motion';
import { Users, Maximize, Waves } from 'lucide-react';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';

interface RoomCardProps {
  name: string;
  description: string;
  image: string;
  imageSrcSet?: string;
  guests: number | string;
  size: string;
  features: string[];
  price: string;
  index: number;
  slug: string;
}

const RoomCard = ({ name, description, image, imageSrcSet, guests, size, features, price, index, slug }: RoomCardProps) => {
  const navigate = useNavigate();
  
  return (
    <m.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-card rounded-sm overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500"
    >
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img
          src={image}
          srcSet={imageSrcSet}
          alt={`Habitación ${name} en Casa Azulik`}
          loading="lazy"
          decoding="async"
          width={600}
          height={400}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/60 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-serif text-2xl md:text-3xl text-primary-foreground">{name}</h3>
        </div>
      </div>
      
      <div className="p-6 md:p-8">
        <p className="font-sans text-muted-foreground leading-relaxed mb-6">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-4 mb-6">
          <div className="flex items-center gap-2 text-ocean">
            <Users size={18} />
            <span className="font-sans text-sm">{guests} Huéspedes</span>
          </div>
          <div className="flex items-center gap-2 text-ocean">
            <Maximize size={18} />
            <span className="font-sans text-sm">{size}</span>
          </div>
          <div className="flex items-center gap-2 text-ocean">
            <Waves size={18} />
            <span className="font-sans text-sm">Vista al mar</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {features.map((feature) => (
            <span
              key={feature}
              className="font-sans text-xs px-3 py-1 bg-sand rounded-full text-foreground/80"
            >
              {feature}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div>
            <p className="font-sans text-xs text-muted-foreground uppercase tracking-wider">Desde</p>
            <p className="font-serif text-2xl text-ocean-deep">{price}<span className="text-sm text-muted-foreground">/noche</span></p>
          </div>
          <Button variant="ocean" size="sm" onClick={() => navigate(`/habitacion/${slug}`)}>
            Ver detalles
          </Button>
        </div>
      </div>
    </m.div>
  );
};

export default RoomCard;
