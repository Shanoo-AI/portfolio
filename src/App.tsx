import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import CustomCursor from '@/components/CustomCursor';
import Navigation from '@/sections/Navigation';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Experience from '@/sections/Experience';
import Skills from '@/sections/Skills';
import Projects from '@/sections/Projects';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(updateLenis);
    };
  }, []);

  return (
    <div className="bg-[#0A0A0F] min-h-screen">
      <CustomCursor />
      <Navigation lenisRef={lenisRef} />

      <main>
        <Hero />

        {/* Gap between hero and first content section */}
        <div style={{ height: '50vh' }} />

        <About />

        {/* Gap */}
        <div style={{ height: '50vh' }} />

        <Experience />

        {/* Gap */}
        <div style={{ height: '50vh' }} />

        <Skills />

        {/* Gap */}
        <div style={{ height: '50vh' }} />

        <Projects />

        {/* Gap */}
        <div style={{ height: '50vh' }} />

        <Contact />
      </main>

      <Footer />
    </div>
  );
}
