'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const steps = [
  {
    number: '01',
    icon: 'MagnifyingGlassIcon',
    title: 'Discovery',
    desc: 'Deep-diving into your business goals, target audience, and competitive landscape to understand what success truly looks like for you.',
    color: 'primary',
    tags: ['Goals', 'Audience', 'Research'],
  },
  {
    number: '02',
    icon: 'LightBulbIcon',
    title: 'Strategy',
    desc: 'Mapping out a growth-focused digital roadmap — from positioning and messaging to conversion architecture and automation opportunities.',
    color: 'accent',
    tags: ['Roadmap', 'Positioning', 'Planning'],
  },
  {
    number: '03',
    icon: 'PaintBrushIcon',
    title: 'Design System',
    desc: 'Crafting a premium visual identity and UI/UX system that communicates trust, authority, and modern sophistication at every touchpoint.',
    color: 'primary',
    tags: ['UI/UX', 'Branding', 'Visual Identity'],
  },
  {
    number: '04',
    icon: 'CpuChipIcon',
    title: 'Automation',
    desc: 'Integrating smart workflows, automated customer communication systems, and intelligent business processes that save time and scale effortlessly.',
    color: 'accent',
    tags: ['Workflows', 'Systems', 'Integration'],
  },
  {
    number: '05',
    icon: 'ArrowTrendingUpIcon',
    title: 'Optimization',
    desc: 'Refining conversion rates, page speed, user experience, and messaging to ensure every element of your digital presence performs at its peak.',
    color: 'primary',
    tags: ['Conversion', 'Speed', 'UX'],
  },
  {
    number: '06',
    icon: 'RocketLaunchIcon',
    title: 'Launch',
    desc: 'Delivering a polished, production-ready digital experience with full handoff, documentation, and ongoing support to ensure lasting success.',
    color: 'accent',
    tags: ['Delivery', 'Support', 'Growth'],
  },
];

export default function HowIWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.process-reveal').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0) scale(1)';
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="py-20 lg:py-28 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] blob-accent opacity-10 animate-blob-morph" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="process-reveal mb-16 text-center" style={{ opacity: 0, transform: 'translateY(30px) scale(0.98)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-bold uppercase tracking-widest text-primary mb-6">
            <Icon name="MapIcon" size={14} />
            Process
          </span>
          <h2 className="text-display font-extrabold text-foreground mb-4">
            How I{' '}
            <span className="text-gradient-blue">Work</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-loose font-medium">
            A structured, agency-level process designed to deliver premium results with clarity, speed, and zero guesswork.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="process-reveal glass rounded-3xl p-7 border border-border service-card group relative overflow-hidden"
              style={{ opacity: 0, transform: 'translateY(30px) scale(0.97)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}
            >
              {/* Step number watermark */}
              <div
                className="absolute top-4 right-5 text-6xl font-extrabold leading-none pointer-events-none select-none"
                style={{ color: step.color === 'primary' ? 'rgba(77,163,255,0.06)' : 'rgba(0,229,255,0.06)' }}
              >
                {step.number}
              </div>

              {/* Icon */}
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 ${step.color === 'primary' ? 'bg-primary/15' : 'bg-accent/15'}`}>
                <Icon name={step.icon as 'MagnifyingGlassIcon'} size={22} className={step.color === 'primary' ? 'text-primary' : 'text-accent'} />
              </div>

              {/* Step number badge */}
              <div className="flex items-center gap-3 mb-3">
                <span className={`text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${step.color === 'primary' ? 'bg-primary/15 text-primary' : 'bg-accent/15 text-accent'}`}>
                  Step {step.number}
                </span>
              </div>

              <h3 className="font-extrabold text-foreground text-xl mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-medium mb-5">{step.desc}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {step.tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-lg glass text-xs font-semibold text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: step.color === 'primary' ? 'linear-gradient(90deg, transparent, rgba(77,163,255,0.6), transparent)' : 'linear-gradient(90deg, transparent, rgba(0,229,255,0.6), transparent)' }}
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="process-reveal mt-12 text-center" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-magnetic inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-base text-primary-foreground bg-primary glow-blue"
          >
            Start Your Project
            <Icon name="ArrowRightIcon" size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
