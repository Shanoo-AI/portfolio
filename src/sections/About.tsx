import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    // Clip-path scroll wipe
    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      end: 'top 20%',
      scrub: 0.5,
      onUpdate: (self) => {
        const radius = self.progress * 150;
        content.style.setProperty('--radius', `${radius}%`);
      },
    });

    // Text entrance animations
    const textElements = content.querySelectorAll('.animate-in');
    const imgElement = content.querySelector('.animate-img');

    const entranceTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 40%',
        toggleActions: 'play none none none',
      },
    });

    if (imgElement) {
      entranceTl.fromTo(
        imgElement,
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' }
      );
    }

    entranceTl.fromTo(
      textElements,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out', stagger: 0.12 },
      '-=0.6'
    );

    return () => {
      st.kill();
      entranceTl.kill();
    };
  }, []);

  return (
    <div ref={sectionRef} className="relative min-h-screen">
      <div
        ref={contentRef}
        className="section-wipe sticky top-0 min-h-screen flex items-center"
        style={{ clipPath: 'circle(var(--radius, 0%) at 50% 50%)' }}
      >
        <div className="w-full max-w-[1200px] mx-auto px-[5vw] py-[120px]">
          <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-16 items-center">
            {/* Text Content */}
            <div className="order-2 lg:order-1">
              <p className="label-caption animate-in mb-6">ABOUT</p>
              <h2 className="font-heading font-bold text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.04em] text-[#E8E8EC] mb-10 animate-in">
                The Mind Behind the Code
              </h2>

              <div className="space-y-6 mb-10">
                <p className="font-body text-[16px] leading-[1.65] text-[#6B6B78] animate-in">
                  I'm Muhammad Soban Bashir, a Python & AI Engineer with a deep passion for building intelligent systems that solve real problems. My work lives at the intersection of machine learning, natural language processing, and robust backend architecture.
                </p>
                <p className="font-body text-[16px] leading-[1.65] text-[#6B6B78] animate-in">
                  Currently based in Rawalpindi, Pakistan, I've architected AI-driven applications — from LLM-powered educational platforms to conversational ERP agents — that transform how businesses operate and how people learn.
                </p>
                <p className="font-body text-[16px] leading-[1.65] text-[#6B6B78] animate-in">
                  I write clean, testable code and thrive in cross-functional teams where complex requirements become production-ready software. Every project is an opportunity to push the boundaries of what's possible with AI.
                </p>
              </div>

              <a
                href="#experience"
                className="inline-flex items-center gap-2 text-[#7CFCA0] font-body font-medium text-[15px] hover:underline underline-offset-4 transition-all duration-300 animate-in"
              >
                View My Experience
                <span className="text-lg">→</span>
              </a>
            </div>

            {/* Image */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <div
                className="animate-img relative w-full max-w-[420px] aspect-[3/4] rounded-2xl overflow-hidden"
                style={{
                  border: '1px solid rgba(124, 252, 160, 0.15)',
                  boxShadow: '0 0 60px rgba(124, 252, 160, 0.08)',
                }}
              >
                <img
                  src="/images/about-portrait.jpg"
                  alt="Muhammad Soban Bashir - Portrait"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/40 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
