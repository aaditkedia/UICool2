import { useEffect } from 'react';
import { initSmoothScroll } from './lib/smoothScroll';
import Nav from './components/nav/Nav';
import HeroPastel from './components/sections/HeroPastel';
import HeroDarkBuilder from './components/sections/HeroDarkBuilder';
import Experts from './components/sections/Experts';
import EditorMock from './components/sections/EditorMock';
import CaseStudies from './components/sections/CaseStudies';
import TemplateGallery from './components/sections/TemplateGallery';
import Underwater from './components/sections/Underwater';
import CTAMagic from './components/sections/CTAMagic';
import Footer from './components/sections/Footer';
import { useNavThemeObserver } from './lib/useNavTheme';

export default function App() {
  useEffect(() => {
    const lenis = initSmoothScroll();
    return () => lenis?.destroy();
  }, []);

  useNavThemeObserver();

  return (
    <>
      <Nav />
      <main>
        <HeroPastel />
        <HeroDarkBuilder />
        <Experts />
        <EditorMock />
        <CaseStudies />
        <TemplateGallery />
        <Underwater />
        <CTAMagic />
        <Footer />
      </main>
    </>
  );
}
