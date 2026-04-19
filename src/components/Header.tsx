import { useState, useEffect, useCallback } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from './ui/button';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.pathname, navigate]);

  const navLinks = [
    { name: 'Inicio', sectionId: 'inicio' },
    { name: 'Habitaciones', sectionId: 'habitaciones' },
    { name: 'Experiencias', sectionId: 'experiencias' },
    { name: 'Ubicación', sectionId: 'ubicacion' },
    { name: 'Contacto', sectionId: 'contacto' },
  ];

  return (
    <m.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md shadow-soft py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <button onClick={() => scrollToSection('inicio')} className="flex items-center gap-2 cursor-pointer">
          <span
            className={`font-serif text-2xl md:text-3xl font-semibold tracking-wide transition-colors duration-300 ${
              isScrolled ? 'text-ocean-deep' : 'text-primary-foreground'
            }`}
          >
            Casa Azulik
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.sectionId)}
              className={`font-sans text-sm tracking-wider uppercase transition-colors duration-300 hover:opacity-70 cursor-pointer ${
                isScrolled ? 'text-foreground' : 'text-primary-foreground'
              }`}
            >
              {link.name}
            </button>
          ))}
          <Button
            variant={isScrolled ? 'ocean' : 'heroOutline'}
            size="sm"
            className="ml-4"
            onClick={() => scrollToSection('habitaciones')}
          >
            Reservar
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMobileMenuOpen}
          className={`md:hidden p-2 transition-colors ${
            isScrolled ? 'text-foreground' : 'text-primary-foreground'
          }`}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <m.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/98 backdrop-blur-lg border-t border-border"
          >
            <nav className="container mx-auto px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setTimeout(() => scrollToSection(link.sectionId), 350);
                  }}
                  className="font-sans text-sm tracking-wider uppercase py-2 text-foreground hover:text-ocean transition-colors cursor-pointer"
                >
                  {link.name}
                </button>
              ))}
              <Button 
                variant="ocean" 
                size="lg" 
                className="mt-4"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setTimeout(() => scrollToSection('habitaciones'), 350);
                }}
              >
                Reservar
              </Button>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </m.header>
  );
};

export default Header;
