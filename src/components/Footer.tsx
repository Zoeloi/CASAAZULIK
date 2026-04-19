const Footer = () => {
  return (
    <footer className="bg-ocean-deep text-primary-foreground py-16 cv-auto">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <p className="font-serif text-3xl mb-4">Casa Azulik</p>
            <p className="font-sans text-sm text-primary-foreground/70 leading-relaxed max-w-xs">
              Un refugio tropical donde el océano Pacífico se encuentra 
              con la serenidad absoluta.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-sans text-sm tracking-wider uppercase mb-6 text-ocean-light">
              Enlaces
            </p>
            <nav className="space-y-3">
              {['Habitaciones', 'Experiencias', 'Ubicación', 'Contacto'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block font-sans text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="font-sans text-sm tracking-wider uppercase mb-6 text-ocean-light">
              Contacto
            </p>
            <div className="space-y-3 font-sans text-sm text-primary-foreground/70">
              <p>Playa Popoyo, Tola, Rivas</p>
              <p>Nicaragua, Centroamérica</p>
              <p className="pt-2">+505 7624-0484</p>
            </div>
          </div>
        </div>

        <div className="h-px bg-primary-foreground/20 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs text-primary-foreground/50 text-center md:text-left">
            © 2024 Casa Azulik - Todos los derechos reservados. | Desarrollado por{' '}
            <a
              href="https://valtecweb.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-foreground transition-colors"
            >
              Valtecweb
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;