import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { m } from 'framer-motion';
import { ArrowLeft, Users, Maximize, Waves, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { roomsDetail, getWhatsAppUrl } from '@/data/rooms';

const RoomDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [currentImage, setCurrentImage] = useState(0);
  const room = slug ? roomsDetail[slug] : null;

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-4xl text-ocean-deep mb-4">Habitación no encontrada</h1>
          <button onClick={() => navigate('/')} className="text-ocean hover:underline">Volver al inicio</button>
        </div>
      </div>
    );
  }

  const whatsappUrl = getWhatsAppUrl(`Hola, me interesa reservar la ${room.name}. ¿Podrían darme más información?`);

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Back Button */}
          <m.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <button 
              onClick={() => navigate('/', { state: { scrollTo: 'habitaciones' } })}
              className="inline-flex items-center gap-2 text-ocean hover:text-ocean-deep transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-sans">Volver a habitaciones</span>
            </button>
          </m.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Carousel */}
            <m.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-elevated group">
                <img
                  src={room.images[currentImage]}
                  srcSet={room.imagesSrcSet?.[currentImage]}
                  alt={`${room.name} - ${currentImage + 1}`}
                  loading={currentImage === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  width={800}
                  height={600}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full object-cover transition-opacity duration-300"
                />
                {room.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentImage((prev) => (prev === 0 ? room.images.length - 1 : prev - 1))}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                      aria-label="Foto anterior"
                    >
                      <ChevronLeft size={22} className="text-ocean-deep" />
                    </button>
                    <button
                      onClick={() => setCurrentImage((prev) => (prev === room.images.length - 1 ? 0 : prev + 1))}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                      aria-label="Siguiente foto"
                    >
                      <ChevronRight size={22} className="text-ocean-deep" />
                    </button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {room.images.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImage(idx)}
                          className={`w-2.5 h-2.5 rounded-full transition-all ${idx === currentImage ? 'bg-white scale-110' : 'bg-white/50 hover:bg-white/80'}`}
                          aria-label={`Ver foto ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            </m.div>

            {/* Room Info */}
            <m.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-6"
            >
              <div>
                <p className="font-sans text-sm tracking-[0.2em] uppercase text-ocean mb-2">
                  Casa Azulik
                </p>
                <h1 className="font-serif text-4xl md:text-5xl text-ocean-deep mb-4">
                  {room.name}
                </h1>
                <div className="w-16 h-0.5 bg-sunset mb-6" />
              </div>

              <p className="font-sans text-muted-foreground leading-relaxed text-lg">
                {room.longDescription}
              </p>

              {/* Quick Info */}
              <div className="flex flex-wrap gap-6 py-4 border-y border-border">
                <div className="flex items-center gap-2 text-ocean">
                  <Users size={20} />
                  <span className="font-sans">{room.guests} Huéspedes</span>
                </div>
                <div className="flex items-center gap-2 text-ocean">
                  <Maximize size={20} />
                  <span className="font-sans">{room.size}</span>
                </div>
                <div className="flex items-center gap-2 text-ocean">
                  <Waves size={20} />
                  <span className="font-sans">Vista al mar</span>
                </div>
              </div>

              {/* Features */}
              <div>
                <h3 className="font-serif text-xl text-ocean-deep mb-4">Características</h3>
                <div className="flex flex-wrap gap-2">
                  {room.features.map((feature) => (
                    <span
                      key={feature}
                      className="font-sans text-sm px-4 py-2 bg-sand rounded-full text-foreground/80"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="font-serif text-xl text-ocean-deep mb-4">Amenidades</h3>
                <ul className="grid grid-cols-2 gap-2">
                  {room.amenities.map((amenity) => (
                    <li key={amenity} className="font-sans text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-sunset" />
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price & CTA */}
              <div className="bg-cream p-6 rounded-sm">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-sans text-xs text-muted-foreground uppercase tracking-wider">Desde</p>
                    <p className="font-serif text-3xl text-ocean-deep">
                      {room.price}
                      <span className="text-base text-muted-foreground">/noche</span>
                    </p>
                  </div>
                </div>
                <Button
                  variant="ocean"
                  size="lg"
                  className="w-full"
                  onClick={() => window.open(whatsappUrl, '_blank')}
                >
                  <MessageCircle className="mr-2" size={20} />
                  Reservar por WhatsApp
                </Button>
              </div>
            </m.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RoomDetail;
