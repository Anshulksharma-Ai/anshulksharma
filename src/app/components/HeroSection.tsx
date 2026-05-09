'use client';

import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const floatingCards = [
  {
    id: 1,
    label: 'Systems Designed',
    value: '40+',
    sub: 'Growth Systems Built',
    icon: 'CpuChipIcon',
    color: 'primary',
    pos: 'top-[18%] left-[3%]',
    delay: '0s',
  },
  {
    id: 2,
    label: 'Projects Built',
    value: '50+',
    sub: 'Across 10+ Industries',
    icon: 'RocketLaunchIcon',
    color: 'accent',
    pos: 'top-[15%] right-[2%]',
    delay: '1.5s',
  },
  {
    id: 3,
    label: 'Workflows Created',
    value: '30+',
    sub: 'Automation Pipelines',
    icon: 'BoltIcon',
    color: 'primary',
    pos: 'bottom-[28%] left-[2%]',
    delay: '0.8s',
  },
  {
    id: 4,
    label: 'Businesses Helped',
    value: '25+',
    sub: 'Digital Transformations',
    icon: 'ArrowTrendingUpIcon',
    color: 'accent',
    pos: 'bottom-[20%] right-[2%]',
    delay: '2s',
  },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cursorBlobRef = useRef<HTMLDivElement>(null);
  const cursorGlowRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setMousePos({ x, y });

      if (cursorBlobRef.current) {
        cursorBlobRef.current.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
      }
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.transform = `translate(${e.clientX - 12}px, ${e.clientY - 12}px)`;
        setCursorVisible(true);
      }
    };

    const handleMouseLeave = () => setCursorVisible(false);

    const section = sectionRef.current;
    section?.addEventListener('mousemove', handleMouseMove);
    section?.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      section?.removeEventListener('mousemove', handleMouseMove);
      section?.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden gradient-mesh noise-overlay"
    >
      {/* Premium cursor glow */}
      <div
        ref={cursorGlowRef}
        className="pointer-events-none fixed w-6 h-6 rounded-full z-50 transition-opacity duration-300"
        style={{
          background: 'radial-gradient(circle, rgba(77,163,255,0.8) 0%, rgba(0,229,255,0.3) 50%, transparent 70%)',
          filter: 'blur(4px)',
          opacity: cursorVisible ? 1 : 0,
          willChange: 'transform',
        }}
      />

      {/* Cursor-reactive blob */}
      <div
        ref={cursorBlobRef}
        className="pointer-events-none fixed w-[400px] h-[400px] blob-primary opacity-40 transition-transform duration-700 ease-out z-0"
        style={{ willChange: 'transform' }}
      />

      {/* Background blobs */}
      <div className="absolute top-20 left-1/4 w-[600px] h-[600px] blob-primary opacity-30 animate-blob-morph" />
      <div className="absolute bottom-20 right-1/4 w-[500px] h-[500px] blob-accent opacity-20 animate-blob-morph" style={{ animationDelay: '3s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] blob-silver opacity-10 animate-blob-morph" style={{ animationDelay: '6s' }} />

      {/* Animated grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(77,163,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(77,163,255,1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Floating Cards */}
      {floatingCards.map((card) => (
        <div
          key={card.id}
          className={`absolute ${card.pos} hidden xl:flex z-10`}
          style={{ animation: `float-slow 6s ease-in-out infinite`, animationDelay: card.delay }}
        >
          <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3 min-w-[160px] glow-border-blue">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${card.color === 'primary' ? 'bg-primary/20' : 'bg-accent/20'}`}>
              <Icon name={card.icon as 'CpuChipIcon'} size={18} className={card.color === 'primary' ? 'text-primary' : 'text-accent'} />
            </div>
            <div>
              <p className={`text-lg font-extrabold leading-none ${card.color === 'primary' ? 'text-primary' : 'text-accent'}`}>{card.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{card.sub}</p>
            </div>
          </div>
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-28 pb-16">
        {/* Status badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '0.1s' }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
            Available for new projects
          </span>
        </div>

        {/* Main headline */}
        <h1
          className={`text-hero font-extrabold text-foreground mb-6 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          style={{ transitionDelay: '0.2s' }}
        >
          I Build{' '}
          <span className="text-gradient-blue glow-text-blue">Intelligent Systems</span>
          <br />
          That Grow{' '}
          <span className="text-gradient-cyan">Businesses.</span>
        </h1>

        {/* Subheadline */}
        <p
          className={`text-hero-sub text-muted-foreground max-w-2xl mx-auto mb-10 leading-loose font-medium transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '0.4s' }}
        >
          I help businesses build a premium digital presence through modern websites, automation systems,
          strategic branding, and intelligent customer experiences.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '0.6s' }}
        >
          <button
            onClick={() => scrollToSection('projects')}
            className="btn-spring-primary tap-target px-8 py-4 rounded-2xl font-bold text-base text-primary-foreground bg-primary glow-blue flex items-center gap-2"
          >
            View Projects
            <Icon name="ArrowRightIcon" size={18} />
          </button>
          <button
            onClick={() => scrollToSection('services')}
            className="btn-spring-glass tap-target px-8 py-4 rounded-2xl font-bold text-base text-foreground glass flex items-center gap-2"
          >
            Explore Services
            <Icon name="BoltIcon" size={18} className="text-primary" />
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="btn-spring-glass tap-target px-8 py-4 rounded-2xl font-bold text-base text-accent glass-light border border-accent/30 flex items-center gap-2"
          >
            Contact Me
            <Icon name="ChatBubbleLeftRightIcon" size={18} />
          </button>
        </div>

        {/* Hero visual: Cinematic portrait */}
        <div
          className={`relative mx-auto max-w-4xl transition-all duration-1200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
          style={{
            transitionDelay: '0.8s',
            transform: `perspective(1200px) rotateX(${mousePos.y * 2}deg) rotateY(${mousePos.x * -2}deg) translateY(${isLoaded ? 0 : 64}px)`,
            transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 1.2s ease',
          }}
        >
          {/* Outer glow ring */}
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-r from-primary/20 via-accent/10 to-primary/20 blur-2xl" />

          <div className="relative glass rounded-[2rem] p-1 glow-border-blue overflow-hidden">
            {/* Cinematic portrait placeholder */}
            <div
              className="relative w-full rounded-[1.75rem] overflow-hidden flex items-center justify-center"
              style={{ minHeight: '420px', background: 'linear-gradient(135deg, #0D0D0D 0%, #151515 40%, #1a1a2e 70%, #0D0D0D 100%)' }}
            >
              {/* Atmospheric glow layers */}
              <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 80% at 50% 100%, rgba(77,163,255,0.12) 0%, transparent 70%)' }} />
              <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 40% 40% at 30% 20%, rgba(0,229,255,0.06) 0%, transparent 60%)' }} />

              {/* Silhouette / portrait area */}
              <div className="relative z-10 flex flex-col items-center justify-center py-16 px-8 text-center">
                {/* Abstract portrait ring */}
                <div className="relative mb-8">
                  <div className="w-40 h-40 rounded-full border border-primary/20 flex items-center justify-center" style={{ boxShadow: '0 0 60px rgba(77,163,255,0.15), inset 0 0 40px rgba(77,163,255,0.05)' }}>
                    <div className="w-32 h-32 rounded-full border border-accent/20 flex items-center justify-center" style={{ background: 'radial-gradient(circle, rgba(77,163,255,0.08) 0%, transparent 70%)' }}>
                      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center glow-border-blue">
                        <Icon name="UserIcon" size={36} className="text-primary/60" />
                      </div>
                    </div>
                  </div>
                  {/* Orbiting dot */}
                  <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-accent animate-pulse" style={{ boxShadow: '0 0 12px rgba(0,229,255,0.8)' }} />
                </div>

                <h3 className="text-2xl font-extrabold text-foreground mb-2">Anshul Kumar Sharma</h3>
                <p className="text-sm text-muted-foreground font-medium mb-6 max-w-xs leading-relaxed">
                  Digital Systems Creator · Growth Strategist · Modern Brand Architect
                </p>

                {/* Stat row */}
                <div className="flex items-center gap-8">
                  {[
                    { val: '50+', lbl: 'Projects' },
                    { val: '30+', lbl: 'Workflows' },
                    { val: '25+', lbl: 'Businesses' },
                  ].map((s) => (
                    <div key={s.lbl} className="text-center">
                      <p className="text-xl font-extrabold text-gradient-blue">{s.val}</p>
                      <p className="text-xs text-muted-foreground font-medium">{s.lbl}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Scan line effect */}
              <div className="absolute inset-0 pointer-events-none" style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(77,163,255,0.015) 2px, rgba(77,163,255,0.015) 4px)' }} />
            </div>
          </div>

          {/* Bottom reflection */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent rounded-b-[2rem]" />
        </div>

        {/* Scroll indicator */}
        <div className={`mt-12 flex flex-col items-center gap-2 transition-all duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '1.4s' }}>
          <span className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Scroll to explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-primary/60 to-transparent animate-pulse-glow" />
        </div>
      </div>
    </section>
  );
}
