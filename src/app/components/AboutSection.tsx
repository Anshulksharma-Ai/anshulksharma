'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const identities = [
  { label: 'Digital Systems Creator', icon: 'CpuChipIcon', color: 'primary' },
  { label: 'Growth Strategist', icon: 'ArrowTrendingUpIcon', color: 'accent' },
  { label: 'UI/UX Designer', icon: 'PaintBrushIcon', color: 'primary' },
  { label: 'Automation Specialist', icon: 'BoltIcon', color: 'accent' },
  { label: 'Brand Architect', icon: 'SparklesIcon', color: 'primary' },
  { label: 'Conversion Designer', icon: 'GlobeAltIcon', color: 'accent' },
];

const stats = [
  { value: '50+', label: 'Projects Built' },
  { value: '30+', label: 'Workflows Created' },
  { value: '25+', label: 'Businesses Helped' },
  { value: '10+', label: 'Industries Served' },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-item').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 lg:py-28 px-6 relative overflow-hidden">
      {/* Background blob */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] blob-primary opacity-10 animate-blob-morph" />

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="reveal-item" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-bold uppercase tracking-widest text-primary mb-6">
            <Icon name="UserIcon" size={14} />
            About Me
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left: Visual identity card */}
          <div className="relative reveal-item" style={{ opacity: 0, transform: 'translateY(40px)', transition: 'all 0.8s cubic-bezier(0.34,1.56,0.64,1)' }}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-primary/20 to-accent/10 blur-2xl" />
              <div className="relative glass rounded-[2rem] overflow-hidden p-8 glow-border-blue" style={{ minHeight: '460px' }}>
                {/* Background atmosphere */}
                <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 80%, rgba(77,163,255,0.08) 0%, transparent 70%)' }} />

                <div className="relative z-10 flex flex-col items-center text-center h-full justify-center gap-6">
                  {/* Portrait ring */}
                  <div className="relative">
                    <div className="w-32 h-32 rounded-full border border-primary/25 flex items-center justify-center" style={{ boxShadow: '0 0 50px rgba(77,163,255,0.12)' }}>
                      <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center glow-border-blue">
                        <Icon name="UserIcon" size={40} className="text-primary/70" />
                      </div>
                    </div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent" style={{ boxShadow: '0 0 14px rgba(0,229,255,0.9)' }}>
                      <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-60" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-extrabold text-foreground mb-1">Anshul Kumar Sharma</h3>
                    <p className="text-sm text-muted-foreground font-medium">Digital Systems Creator & Growth Strategist</p>
                  </div>

                  {/* Identity tags */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    {identities.map((id) => (
                      <div
                        key={id.label}
                        className="skill-pill flex items-center gap-1.5 px-3 py-1.5 rounded-full glass border border-border text-xs font-semibold text-foreground"
                      >
                        <Icon name={id.icon as 'CpuChipIcon'} size={12} className={id.color === 'primary' ? 'text-primary' : 'text-accent'} />
                        {id.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Scan lines */}
                <div className="absolute inset-0 pointer-events-none rounded-[2rem]" style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(77,163,255,0.012) 3px, rgba(77,163,255,0.012) 6px)' }} />
              </div>

              {/* Floating stat cards */}
              <div className="absolute -bottom-5 -right-5 glass rounded-2xl px-5 py-4 glow-border-blue animate-float-slow">
                <p className="text-2xl font-extrabold text-primary">50+</p>
                <p className="text-xs text-muted-foreground">Projects Built</p>
              </div>
              <div className="absolute -top-4 -left-4 glass rounded-2xl px-4 py-3 glow-cyan animate-float-medium" style={{ animationDelay: '1.5s' }}>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <p className="text-xs font-bold text-accent uppercase tracking-wider">Available Now</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-7">
            <div className="reveal-item" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
              <h2 className="text-display font-extrabold text-foreground mb-5 leading-tight">
                Hi, I&apos;m{' '}
                <span className="text-gradient-blue">Anshul Kumar Sharma</span>
              </h2>
              <p className="text-base text-muted-foreground leading-loose font-medium max-w-lg">
                I&apos;m a digital systems creator passionate about building premium online presences, smart automation workflows, and conversion-focused brand experiences. I help modern businesses grow faster by combining strategic design with intelligent technology.
              </p>
            </div>

            {/* Stats */}
            <div className="reveal-item grid grid-cols-2 sm:grid-cols-4 gap-4" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
              {stats.map((s) => (
                <div key={s.label} className="glass rounded-2xl p-4 text-center service-card cursor-default">
                  <p className="text-2xl font-extrabold text-gradient-blue">{s.value}</p>
                  <p className="text-xs text-muted-foreground mt-1 font-medium leading-snug">{s.label}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="reveal-item flex gap-4" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-magnetic px-6 py-3 rounded-2xl font-bold text-sm text-primary-foreground bg-primary glow-blue flex items-center gap-2"
              >
                Work With Me
                <Icon name="ArrowRightIcon" size={16} />
              </button>
              <a
                href="mailto:sharmaanshul75799@gmail.com"
                className="btn-magnetic px-6 py-3 rounded-2xl font-bold text-sm text-foreground glass flex items-center gap-2"
              >
                <Icon name="EnvelopeIcon" size={16} className="text-accent" />
                Send Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
