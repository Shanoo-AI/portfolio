import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    type: 'work',
    icon: Briefcase,
    title: 'Backend / Oracle APEX Developer',
    company: 'Orbit Systems',
    location: 'Rawalpindi, Pakistan',
    period: 'Jun 2024 – Sep 2024',
    bullets: [
      'Delivered a database-driven business application in a full-time professional environment, contributing to the complete software development lifecycle.',
      'Implemented core backend logic, CRUD operations, and reporting modules; collaborated with senior developers to translate complex requirements into scalable features.',
      'Assisted with rigorous testing, debugging, and performance optimization, resulting in a live product actively utilized by real-world enterprise clients.',
    ],
  },
  {
    type: 'education',
    icon: GraduationCap,
    title: 'BS Computer Science',
    company: 'Arid Agriculture University',
    location: '',
    period: 'Graduated May 2026',
    detail: 'CGPA: 3.0',
  },
  {
    type: 'education',
    icon: GraduationCap,
    title: 'HSSC Pre-Engineering',
    company: 'Aslam Foundation Model College',
    location: '',
    period: '',
    detail: 'Grade: A+ (83%)',
  },
];

export default function Experience() {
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

    // Card entrance animations
    const cards = content.querySelectorAll('.exp-card');
    const dots = content.querySelectorAll('.timeline-dot');
    const labels = content.querySelectorAll('.animate-in');

    const entranceTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 40%',
        toggleActions: 'play none none none',
      },
    });

    entranceTl.fromTo(
      labels,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out', stagger: 0.12 }
    );

    entranceTl.fromTo(
      dots,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.7)', stagger: 0.2 },
      '-=0.4'
    );

    entranceTl.fromTo(
      cards,
      { x: -30, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.2 },
      '-=0.3'
    );

    return () => {
      st.kill();
      entranceTl.kill();
    };
  }, []);

  return (
    <div ref={sectionRef} id="experience" className="relative min-h-screen">
      <div
        ref={contentRef}
        className="section-wipe sticky top-0 min-h-screen flex items-center"
        style={{ clipPath: 'circle(var(--radius, 0%) at 50% 50%)' }}
      >
        <div className="w-full max-w-[1200px] mx-auto px-[5vw] py-[120px]">
          <p className="label-caption animate-in mb-6">EXPERIENCE</p>
          <h2 className="font-heading font-bold text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.04em] text-[#E8E8EC] mb-16 animate-in">
            Where I've Built
          </h2>

          <div className="relative">
            {/* Timeline Line */}
            <div
              className="absolute left-[19px] md:left-[23px] top-0 bottom-0 w-[1px]"
              style={{ background: 'rgba(124, 252, 160, 0.2)' }}
            />

            <div className="space-y-10">
              {experiences.map((exp, index) => {
                const Icon = exp.icon;
                return (
                  <div key={index} className="relative flex gap-6 md:gap-8">
                    {/* Timeline Dot */}
                    <div className="timeline-dot relative z-10 flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center"
                      style={{
                        background: 'rgba(18, 18, 26, 0.9)',
                        border: '1px solid rgba(124, 252, 160, 0.3)',
                        boxShadow: '0 0 20px rgba(124, 252, 160, 0.15)',
                      }}
                    >
                      <Icon className="w-4 h-4 md:w-5 md:h-5 text-[#7CFCA0]" />
                    </div>

                    {/* Card */}
                    <div className="exp-card glass-card glass-card-hover rounded-xl p-6 md:p-8 flex-1 transition-all duration-300">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                        <div>
                          <h3 className="font-heading font-bold text-[18px] md:text-[20px] text-[#E8E8EC]">
                            {exp.title}
                          </h3>
                          <p className="font-body text-[14px] text-[#6B6B78] mt-1">
                            {exp.company}{exp.location ? ` • ${exp.location}` : ''}
                          </p>
                        </div>
                        {exp.period && (
                          <span className="font-mono text-[12px] text-[#7CFCA0] bg-[rgba(124,252,160,0.08)] px-3 py-1 rounded-full whitespace-nowrap">
                            {exp.period}
                          </span>
                        )}
                      </div>

                      {exp.detail && (
                        <p className="font-mono text-[13px] text-[#6B6B78] mb-3">
                          {exp.detail}
                        </p>
                      )}

                      {exp.bullets && (
                        <ul className="space-y-3">
                          {exp.bullets.map((bullet, i) => (
                            <li key={i} className="flex gap-3">
                              <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#7CFCA0] mt-2 opacity-60" />
                              <span className="font-body text-[14px] md:text-[15px] text-[#6B6B78] leading-relaxed">
                                {bullet}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
