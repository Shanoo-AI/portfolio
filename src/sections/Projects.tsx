import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Learnify Platform',
    subtitle: 'AI-Powered Educational Tech',
    description:
      'An intelligent educational platform utilizing NLP and AI. Integrated advanced LLMs to generate dynamic, personalized learning paths and automated assessments, significantly enhancing user engagement and content delivery efficiency.',
    tags: ['Python', 'NLP', 'LLMs', 'Flask'],
    videoSrc: '/videos/Learnify-demo.mp4',
    liveUrl: 'https://learnify-one-omega.vercel.app',
    gradient: 'linear-gradient(135deg, #1a0a2e 0%, #16213e 100%)',
  },
  {
    title: 'Sotima SaaS',
    subtitle: 'Backend Architecture & Integration',
    description:
      'Engineered robust backend infrastructure for a scalable SaaS product. Implemented secure RESTful APIs, deep database architectures, and seamless data pipelines to support advanced analytics and user-facing features.',
    tags: ['Python', 'REST APIs', 'SQL', 'Oracle APEX'],
    videoSrc: '/videos/sotima-demo.mp4',
    liveUrl: 'https://sotima-saas-1.onrender.com',
    gradient: 'linear-gradient(135deg, #0a2e2e 0%, #0a1a2e 100%)',
  },
  {
    title: 'Intelligent ERP Chatbot',
    subtitle: 'NLP Automation',
    description:
      'A conversational AI agent integrated with ERP databases. Applied advanced NLP to interpret user intent, automating data retrieval for inventory and HR metrics, drastically reducing manual query resolution times.',
    tags: ['NLP', 'Deep Learning', 'SQL', 'Flask'],
    videoSrc: '/videos/erpbot-demo.mp4',
    liveUrl: 'https://erpbot.vercel.app/',
    gradient: 'linear-gradient(135deg, #2e1a0a 0%, #1a1a1a 100%)',
  },
];

function ProjectVideo({
  src,
  title,
}: {
  src: string;
  title: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="mt-7 overflow-hidden rounded-[6px] border border-[#7CFCA0]/25 bg-[#050508]/85 shadow-[0_22px_60px_rgba(0,0,0,0.34)]"
        aria-label={`${title} demo video placeholder`}
      >
        <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_25%_20%,rgba(124,252,160,0.16),transparent_30%),linear-gradient(135deg,rgba(124,252,160,0.08),rgba(10,10,15,0.92))]">
          <div className="absolute inset-x-6 top-6 grid gap-2 opacity-50">
            <span className="h-2 w-2/3 rounded-[2px] bg-[#7CFCA0]/30" />
            <span className="h-2 w-1/2 rounded-[2px] bg-[#E8E8EC]/15" />
            <span className="h-2 w-3/4 rounded-[2px] bg-[#E8E8EC]/10" />
          </div>
          <div className="relative flex h-12 w-16 items-center justify-center rounded-[6px] border border-[#7CFCA0]/35 bg-[#7CFCA0]/10 shadow-[0_0_35px_rgba(124,252,160,0.16)]">
            <Play className="h-5 w-5 fill-[#7CFCA0] text-[#7CFCA0]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-7 overflow-hidden rounded-[6px] border border-[#7CFCA0]/25 bg-[#050508]/85 shadow-[0_22px_60px_rgba(0,0,0,0.34)] transition-all duration-300 group-hover:border-[#7CFCA0]/45">
      <div className="relative bg-[#0A0A0F]">
        <video
          className="aspect-[16/10] w-full object-cover"
          controls
          muted
          playsInline
          preload="metadata"
          aria-label={`${title} demo video`}
          onError={() => setHasError(true)}
        >
          <source src={src} type="video/mp4" />
        </video>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#050508]/55 to-transparent" />
      </div>
    </div>
  );
}

export default function Projects() {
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
    const cards = content.querySelectorAll('.project-card');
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
      cards,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.15 },
      '-=0.4'
    );

    return () => {
      st.kill();
      entranceTl.kill();
    };
  }, []);

  return (
    <div ref={sectionRef} id="projects" className="relative min-h-screen">
      <div
        ref={contentRef}
        className="section-wipe sticky top-0 min-h-screen flex items-center"
        style={{ clipPath: 'circle(var(--radius, 0%) at 50% 50%)' }}
      >
        <div className="w-full max-w-[1200px] mx-auto px-[5vw] py-[120px]">
          <p className="label-caption animate-in mb-6">PROJECTS</p>
          <h2 className="font-heading font-bold text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.04em] text-[#E8E8EC] mb-16 animate-in">
            Things I've Built
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {projects.map((project) => (
              <div
                key={project.title}
                className="project-card project-card-shimmer relative rounded-[20px] p-8 md:p-10 min-h-[520px] flex flex-col group cursor-pointer transition-all duration-500 hover:-translate-y-2"
                style={{
                  background: project.gradient,
                  boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
                }}
              >
                {/* Hover shadow */}
                <div
                  className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    boxShadow: '0 20px 60px rgba(124, 252, 160, 0.08)',
                  }}
                />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Top */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7CFCA0] opacity-70 mb-2">
                        {project.subtitle}
                      </p>
                      <h3 className="font-heading font-bold text-[22px] md:text-[24px] text-[#E8E8EC] leading-tight">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="font-body text-[14px] text-[#6B6B78] leading-[1.6] flex-1 mb-6">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] text-[#7CFCA0] px-3 py-1 rounded-full"
                        style={{
                          border: '1px solid rgba(124, 252, 160, 0.25)',
                          background: 'rgba(124, 252, 160, 0.05)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-[6px] border border-[#7CFCA0] bg-[#7CFCA0] px-5 py-3 font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[#050508] shadow-[0_0_30px_rgba(124,252,160,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B7FFC8] hover:shadow-[0_0_42px_rgba(124,252,160,0.42)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7CFCA0]"
                    aria-label={`Open live demo for ${project.title}`}
                  >
                    Live Demo
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <ProjectVideo src={project.videoSrc} title={project.title} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
