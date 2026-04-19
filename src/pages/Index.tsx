import { useEffect, lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Hero from '@/components/Hero';

const About = lazy(() => import('@/components/About'));
const Rooms = lazy(() => import('@/components/Rooms'));
const Experiences = lazy(() => import('@/components/Experiences'));
const Location = lazy(() => import('@/components/Location'));
const Contact = lazy(() => import('@/components/Contact'));
const Footer = lazy(() => import('@/components/Footer'));

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    const scrollTo = (location.state as { scrollTo?: string })?.scrollTo;
    if (scrollTo) {
      setTimeout(() => {
        document.getElementById(scrollTo)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      window.history.replaceState({}, '');
    }
  }, [location.state]);

  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Suspense fallback={null}>
        <About />
        <Rooms />
        <Experiences />
        <Location />
        <Contact />
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;
