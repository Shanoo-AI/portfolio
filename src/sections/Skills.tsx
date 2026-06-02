import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    label: 'PROGRAMMING',
    skills: ['Python', 'C++', 'SQL'],
    size: 'large',
  },
  {
    label: 'AI & DATA',
    skills: ['NLP', 'LLMs', 'Deep Learning', 'Pandas', 'NumPy', 'Scikit-learn'],
    size: 'medium',
  },
  {
    label: 'BACKEND',
    skills: ['Flask', 'REST APIs', 'Oracle APEX'],
    size: 'medium',
  },
];

export default function Skills() {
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

    // Pill entrance animations with spring
    const pills = content.querySelectorAll('.skill-pill');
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
      pills,
      { scale: 0.5, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)', stagger: 0.04 },
      '-=0.3'
    );

    return () => {
      st.kill();
      entranceTl.kill();
    };
  }, []);

  return (
    <div ref={sectionRef} id="skills" className="relative min-h-screen">
      <div
        ref={contentRef}
        className="section-wipe sticky top-0 min-h-screen flex items-center"
        style={{ clipPath: 'circle(var(--radius, 0%) at 50% 50%)' }}
      >
        <div className="w-full max-w-[1200px] mx-auto px-[5vw] py-[120px]">
          <p className="label-caption animate-in mb-6">SKILLS</p>
          <h2 className="font-heading font-bold text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.04em] text-[#E8E8EC] mb-16 animate-in">
            Tools I Wield
          </h2>

          <div className="space-y-14">
            {skillCategories.map((category) => (
              <div key={category.label}>
                <p className="font-body font-medium text-[12px] uppercase tracking-[0.12em] text-[#6B6B78] mb-5">
                  {category.label}
                </p>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`skill-pill cursor-default ${
                        category.size === 'large'
                          ? 'text-[15px] px-7 py-3'
                          : 'text-[13px] px-6 py-2.5'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
