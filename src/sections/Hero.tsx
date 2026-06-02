import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAsciiParticles } from '@/hooks/useAsciiParticles';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const roles = [
  'AI Engineer',
  'Machine Learning Engineer',
  'Data Scientist',
  'Python Developer',
  'LLM Specialist',
  'NLP Developer',
  'Deep Learning Engineer',
  'Backend Architect',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const asciiTextRef = useAsciiParticles(canvasRef);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Entrance animations for subtitle and bio
    const tl = gsap.timeline();

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 34 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out', delay: 1.1 }
    );

    tl.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.45'
    );

    tl.fromTo(
      bioRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.5'
    );

    // Scroll indicator fade out
    const handleScroll = () => {
      if (chevronRef.current && window.scrollY > 100) {
        gsap.to(chevronRef.current, { opacity: 0, duration: 0.3 });
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Explosion timeline controlled by scroll
    const explosionTl = gsap.timeline({ paused: true });
    explosionTl.call(() => asciiTextRef.current?.startExplosion(), [], 0);
    explosionTl.call(() => asciiTextRef.current?.startReturn(), [], 0.4);

    // Pin hero briefly so the entrance effect feels responsive without trapping scroll.
    const st = ScrollTrigger.create({
      trigger: wrapperRef.current,
      start: 'top top',
      end: 'bottom bottom',
      pin: '.hero-section',
      scrub: 1,
      onUpdate: (self) => {
        explosionTl.progress(self.progress);
      },
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      st.kill();
      explosionTl.kill();
    };
  }, [asciiTextRef]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 2200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div ref={wrapperRef} className="hero-wrapper relative" style={{ height: '125vh' }}>
      <section
        id="hero"
        className="hero-section relative h-screen overflow-hidden"
        style={{ position: 'sticky', top: 0 }}
      >
        {/* ASCII Canvas */}
        <canvas
          ref={canvasRef}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            zIndex: 0,
          }}
        />

        {/* Content Overlay */}
        <div
          className="relative z-10 flex flex-col items-center justify-end h-full pb-[15vh]"
          style={{ pointerEvents: 'none' }}
        >
          {/* Hero Portrait - floating */}
          <div
            className="absolute bottom-[-5vh] right-[-36vw] h-[clamp(440px,58vh,540px)] w-[clamp(360px,48vw,470px)] md:bottom-[-6vh] md:right-[-27vw] md:h-[clamp(500px,62vh,600px)] md:w-[clamp(430px,48vw,540px)] lg:right-[-20vw] lg:h-[clamp(520px,64vh,650px)] lg:w-[clamp(460px,42vw,580px)] 2xl:bottom-[-9vh] 2xl:right-[-16vw] 2xl:h-[900px] 2xl:w-[810px]"
            style={{
              animation: 'float 6s ease-in-out infinite',
              pointerEvents: 'auto',
              perspective: '1000px',
            }}
          >
            <div
              className="absolute bottom-[9%] right-[24%] z-0 h-[78%] w-[78%] rounded-full"
              style={{
                background:
                  'radial-gradient(circle at 50% 56%, rgba(124, 252, 160, 0.62) 0%, rgba(54, 211, 120, 0.36) 36%, rgba(11, 83, 50, 0.14) 66%, transparent 100%)',
                filter: 'blur(40px)',
              }}
            />
            <div
              className="absolute bottom-[4%] right-[31%] z-0 h-[76%] w-[50%] rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, rgba(124, 252, 160, 0.48), rgba(198, 255, 214, 0.2), transparent)',
                filter: 'blur(52px)',
              }}
            />
            <img
              src="/images/edited-photo.png"
              alt="Muhammad Soban Bashir"
              className="absolute bottom-0 right-0 z-10 h-[108%] w-auto max-w-none 2xl:h-[124%]"
              style={{
                filter:
                  'drop-shadow(0 30px 70px rgba(0, 0, 0, 0.55)) drop-shadow(0 0 28px rgba(124, 252, 160, 0.16))',
                maskImage: 'linear-gradient(to bottom, black 0%, black 82%, transparent 98%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 82%, transparent 98%)',
                transform: 'translateY(8%) scale(1.02)',
                transformOrigin: 'bottom center',
              }}
            />
          </div>

          <div
            ref={titleRef}
            className="absolute left-[5vw] top-[18vh] z-20 max-w-[760px] opacity-0 text-left md:top-[24vh]"
            style={{ pointerEvents: 'auto' }}
          >
            <div className="mb-5 h-px w-24 bg-gradient-to-r from-[#7CFCA0] to-transparent" />
            <p className="font-mono-accent mb-3 text-[12px] uppercase tracking-[0.26em] text-[#7CFCA0]">
              Portfolio / AI Engineer
            </p>
            <h1
              className="font-heading text-[clamp(42px,8.5vw,128px)] font-bold leading-[0.9] text-[#E8E8EC]"
              style={{
                textShadow: '0 10px 45px rgba(0,0,0,0.7), 0 0 34px rgba(124,252,160,0.12)',
              }}
            >
              <span className="block">Muhammad</span>
              <span className="block text-gradient">Soban</span>
              <span className="block text-[0.72em] text-[#BFC0C8]">Bashir</span>
            </h1>
          </div>

          <div ref={subtitleRef} className="opacity-0 text-center" style={{ pointerEvents: 'auto' }}>
            <p
              key={roles[roleIndex]}
              className="font-heading text-[clamp(24px,3.6vw,48px)] font-bold leading-tight text-[#E8E8EC] mb-4"
              style={{ textShadow: '0 2px 20px rgba(10,10,15,0.8)' }}
            >
              <span className="role-text inline-block text-gradient">
                {roles[roleIndex]}
              </span>
            </p>
          </div>

          <div ref={bioRef} className="opacity-0 text-center max-w-[480px] px-4" style={{ pointerEvents: 'auto' }}>
            <p
              className="font-body text-[15px] md:text-[16px] text-[#6B6B78] leading-relaxed"
              style={{ textShadow: '0 2px 20px rgba(10,10,15,0.8)' }}
            >
              Building intelligent systems at the intersection of AI, NLP, and scalable backend architecture.
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          ref={chevronRef}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-chevron-bounce"
        >
          <ChevronDown className="w-6 h-6 text-[#6B6B78]" />
        </div>

        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
          }

          @keyframes role-enter {
            0% {
              opacity: 0;
              transform: translateY(18px) scale(0.98);
              filter: blur(8px);
            }
            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
              filter: blur(0);
            }
          }

          .role-text {
            animation: role-enter 0.55s ease both;
          }
        `}</style>
      </section>
    </div>
  );
}
