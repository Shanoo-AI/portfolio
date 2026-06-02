import { useEffect, useState, type RefObject } from 'react';
import type Lenis from 'lenis';

interface NavigationProps {
  lenisRef: RefObject<Lenis | null>;
}

export default function Navigation({ lenisRef }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (target: string) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.2 });
    } else {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'About', target: '#about' },
    { label: 'Experience', target: '#experience' },
    { label: 'Skills', target: '#skills' },
    { label: 'Projects', target: '#projects' },
    { label: 'Contact', target: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] h-[72px] flex items-center justify-between px-[5vw] transition-all duration-300 ${
        scrolled ? 'glass-nav' : 'bg-transparent'
      }`}
    >
      <button
        onClick={() => scrollTo('#hero')}
        className="font-heading font-bold text-[16px] sm:text-[18px] md:text-[20px] tracking-[-0.02em] text-[#E8E8EC] hover:text-[#7CFCA0] transition-colors duration-300"
      >
        Muhammad Soban Bashir
      </button>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <button
            key={link.label}
            onClick={() => scrollTo(link.target)}
            className="font-body font-medium text-[13px] uppercase tracking-[0.1em] text-[#6B6B78] hover:text-[#E8E8EC] transition-colors duration-300"
          >
            {link.label}
          </button>
        ))}
        <button
          onClick={() => scrollTo('#contact')}
          className="font-body font-medium text-[13px] uppercase tracking-[0.1em] text-[#7CFCA0] border border-[rgba(124,252,160,0.3)] rounded-full px-5 py-2 hover:bg-[rgba(124,252,160,0.1)] transition-all duration-300"
        >
          Hire Me
        </button>
      </div>
    </nav>
  );
}
