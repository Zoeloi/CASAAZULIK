import { m, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Phone, Instagram, Facebook, MessageCircle, Clock, LogIn, LogOut } from 'lucide-react';
import { PHONE_DISPLAY, getWhatsAppUrl } from '@/data/rooms';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const whatsappUrl = getWhatsAppUrl('Hola, me interesa hacer una reservación en Casa Azulik');

  return (
    <section id="contacto" className="py-24 md:py-32 bg-background cv-auto">
      <div className="container mx-auto px-6">
        <m.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="font-sans text-sm tracking-[0.2em] uppercase text-ocean mb-4">
            Contacto
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ocean-deep mb-6">
            Contáctanos
          </h2>
          <div className="w-20 h-0.5 bg-sunset mx-auto mb-8" />
          <p className="font-sans text-muted-foreground leading-relaxed italic">
            Esperamos con ansias recibirlos y atenderles como ustedes se merecen.<br />
            Hotel Casa Azulik — regalando momentos para parejas, familias y grupos de amigos.
          </p>
        </m.div>

        {/* Check-in / Check-out / Horarios */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-12"
        >
          <div className="bg-sand p-6 rounded-sm text-center">
            <LogIn size={24} className="text-ocean mx-auto mb-3" />
            <p className="font-sans text-xs tracking-[0.15em] uppercase text-muted-foreground mb-1">Check In</p>
            <p className="font-serif text-xl text-ocean-deep">2:00 PM</p>
          </div>
          <div className="bg-sand p-6 rounded-sm text-center">
            <LogOut size={24} className="text-ocean mx-auto mb-3" />
            <p className="font-sans text-xs tracking-[0.15em] uppercase text-muted-foreground mb-1">Check Out</p>
            <p className="font-serif text-xl text-ocean-deep">12:00 MD</p>
          </div>
          <div className="bg-sand p-6 rounded-sm text-center">
            <Clock size={24} className="text-ocean mx-auto mb-3" />
            <p className="font-sans text-xs tracking-[0.15em] uppercase text-muted-foreground mb-1">Horario de atención</p>
            <p className="font-serif text-xl text-ocean-deep">8 AM – 10 PM</p>
          </div>
          <div className="bg-sand p-6 rounded-sm text-center">
            <MessageCircle size={24} className="text-ocean mx-auto mb-3" />
            <p className="font-sans text-xs tracking-[0.15em] uppercase text-muted-foreground mb-1">WhatsApp / Llamadas</p>
            <p className="font-serif text-xl text-ocean-deep">9 AM – 9 PM</p>
          </div>
        </m.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Contact Info */}
          <m.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-sand p-8 rounded-sm h-full">
              <h3 className="font-serif text-2xl text-ocean-deep mb-6">Información de Contacto</h3>
              
              <div className="space-y-4 mb-8">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-foreground hover:text-ocean transition-colors"
                >
                  <MessageCircle size={20} className="text-ocean" />
                  <span className="font-sans">{PHONE_DISPLAY} (WhatsApp)</span>
                </a>
                <a
                  href="tel:+50576240484"
                  className="flex items-center gap-4 text-foreground hover:text-ocean transition-colors"
                >
                  <Phone size={20} className="text-ocean" />
                  <span className="font-sans">{PHONE_DISPLAY}</span>
                </a>
              </div>
              
              <div className="pt-6 border-t border-sand-dark/30">
                <p className="font-sans text-sm text-muted-foreground mb-4">Síguenos</p>
                <div className="flex gap-4">
                  <a
                    href="https://www.instagram.com/casaazulik"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Síguenos en Instagram"
                    className="w-10 h-10 rounded-full bg-ocean/10 flex items-center justify-center hover:bg-ocean hover:text-primary-foreground transition-all"
                  >
                    <Instagram size={18} />
                  </a>
                  <a
                    href="https://www.facebook.com/casaazulik"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Síguenos en Facebook"
                    className="w-10 h-10 rounded-full bg-ocean/10 flex items-center justify-center hover:bg-ocean hover:text-primary-foreground transition-all"
                  >
                    <Facebook size={18} />
                  </a>
                </div>
              </div>
            </div>
          </m.div>

          {/* WhatsApp CTA */}
          <m.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-stretch"
          >
            <button
              onClick={() => document.getElementById('habitaciones')?.scrollIntoView({ behavior: 'smooth' })}
              className="block w-full text-left bg-[#25D366] text-white p-8 rounded-sm hover:bg-[#128C7E] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <MessageCircle size={32} />
                <div>
                  <h3 className="font-serif text-xl mb-1">¿Listo para reservar?</h3>
                  <p className="font-sans text-sm text-white/90">
                    Explora nuestras habitaciones y reserva por WhatsApp
                  </p>
                </div>
              </div>
            </button>
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
