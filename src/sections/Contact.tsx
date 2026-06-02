import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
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

    // Entrance animations
    const headings = content.querySelectorAll('.animate-in');
    const contacts = content.querySelectorAll('.contact-item');
    const socials = content.querySelectorAll('.social-item');
    const cta = content.querySelector('.cta-btn');

    const entranceTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 40%',
        toggleActions: 'play none none none',
      },
    });

    entranceTl.fromTo(
      headings,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', stagger: 0.12 }
    );

    entranceTl.fromTo(
      contacts,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', stagger: 0.1 },
      '-=0.4'
    );

    entranceTl.fromTo(
      socials,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', stagger: 0.1 },
      '-=0.3'
    );

    if (cta) {
      entranceTl.fromTo(
        cta,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' },
        '-=0.2'
      );
    }

    return () => {
      st.kill();
      entranceTl.kill();
    };
  }, []);

  return (
    <div ref={sectionRef} id="contact" className="relative min-h-screen">
      <div
        ref={contentRef}
        className="section-wipe sticky top-0 min-h-screen flex items-center"
        style={{ clipPath: 'circle(var(--radius, 0%) at 50% 50%)' }}
      >
        <div className="w-full max-w-[1200px] mx-auto px-[5vw] py-[120px] text-center">
          <p className="label-caption animate-in mb-6">GET IN TOUCH</p>
          <h2 className="font-heading font-bold text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.04em] text-[#E8E8EC] mb-6 max-w-[700px] mx-auto animate-in">
            Let's Build Something Extraordinary
          </h2>
          <p className="font-body text-[16px] text-[#6B6B78] max-w-[480px] mx-auto mb-14 animate-in">
            I'm always open to discussing AI-powered products, backend architecture challenges, or ambitious engineering roles.
          </p>

          {/* Contact Details */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 mb-10">
            <a
              href="mailto:soban.bscs@gmail.com"
              className="contact-item flex items-center gap-3 text-[#6B6B78] hover:text-[#7CFCA0] transition-colors duration-300"
            >
              <Mail className="w-4 h-4 text-[#7CFCA0]" />
              <span className="font-body text-[14px] md:text-[15px]">soban.bscs@gmail.com</span>
            </a>
            <a
              href="tel:+923125621477"
              className="contact-item flex items-center gap-3 text-[#6B6B78] hover:text-[#7CFCA0] transition-colors duration-300"
            >
              <Phone className="w-4 h-4 text-[#7CFCA0]" />
              <span className="font-body text-[14px] md:text-[15px]">+92 312 5621477</span>
            </a>
            <div className="contact-item flex items-center gap-3 text-[#6B6B78]">
              <MapPin className="w-4 h-4 text-[#7CFCA0]" />
              <span className="font-body text-[14px] md:text-[15px]">Rawalpindi, Pakistan</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-6 mb-12">
            <a
              href="https://linkedin.com/in/msb433"
              target="_blank"
              rel="noopener noreferrer"
              className="social-item flex items-center gap-2 text-[#6B6B78] hover:text-[#7CFCA0] transition-colors duration-300"
            >
              <Linkedin className="w-4 h-4" />
              <span className="font-mono text-[12px]">linkedin.com/in/msb433</span>
            </a>
            <a
              href="https://github.com/Shanoo-Ai"
              target="_blank"
              rel="noopener noreferrer"
              className="social-item flex items-center gap-2 text-[#6B6B78] hover:text-[#7CFCA0] transition-colors duration-300"
            >
              <Github className="w-4 h-4" />
              <span className="font-mono text-[12px]">github.com/Shanoo-Al</span>
            </a>
          </div>

          {/* CTA Button */}
          <a
            href="mailto:soban.bscs@gmail.com"
            className="cta-btn inline-block bg-[#7CFCA0] text-[#0A0A0F] rounded-full px-10 py-4 font-heading font-semibold text-[16px] hover:bg-[#9FFDB8] hover:scale-[1.03] transition-all duration-300"
          >
            Send Me an Email
          </a>
        </div>
      </div>
    </div>
  );
}
