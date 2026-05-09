'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const growthPillars = [
  {
    icon: 'MagnifyingGlassIcon',
    title: 'Google Business Profiles',
    desc: 'Fully optimized profiles that rank #1 in local search and convert searchers into customers.',
    metric: '10x',
    metricLabel: 'More Local Visibility',
    color: 'primary',
  },
  {
    icon: 'MapPinIcon',
    title: 'Google Maps Optimization',
    desc: 'Strategic positioning that puts your business at the top of Maps results when it matters most.',
    metric: '5x',
    metricLabel: 'More Map Clicks',
    color: 'accent',
  },
  {
    icon: 'HashtagIcon',
    title: 'Social Media Branding',
    desc: 'Premium visual identity across all platforms — cohesive, memorable, and conversion-focused.',
    metric: '2M+',
    metricLabel: 'Organic Reach',
    color: 'primary',
  },
  {
    icon: 'GlobeAltIcon',
    title: 'Premium Web Experiences',
    desc: 'Websites that don\'t just look good — they generate leads, build trust, and grow revenue.',
    metric: '+340%',
    metricLabel: 'Conversion Uplift',
    color: 'accent',
  },
  {
    icon: 'CpuChipIcon',
    title: 'AI Customer Interaction',
    desc: 'Intelligent bots and calling agents that engage every lead instantly, never missing an opportunity.',
    metric: '24/7',
    metricLabel: 'Always On',
    color: 'primary',
  },
  {
    icon: 'SwatchIcon',
    title: 'Modern Brand Identity',
    desc: 'Logos, guidelines, and brand systems that position your business as the premium choice.',
    metric: '100%',
    metricLabel: 'Brand Consistency',
    color: 'accent',
  },
];

const timeline = [
  { year: '2021', title: 'The Spark', desc: 'Discovered the power of design thinking and started building digital experiences from scratch.', icon: 'LightBulbIcon' },
  { year: '2022', title: 'Design Mastery', desc: 'Deep-dived into UI/UX, Figma, and brand identity. Built 20+ projects for local businesses.', icon: 'PaintBrushIcon' },
  { year: '2023', title: 'AI Revolution', desc: 'Embraced AI tools — from ChatGPT to Midjourney. Integrated AI into every workflow.', icon: 'CpuChipIcon' },
  { year: '2024', title: 'AI Solutions Launch', desc: 'Launched AI calling agents and automation systems. Helped 30+ businesses scale digitally.', icon: 'RocketLaunchIcon' },
  { year: '2025', title: 'Full-Stack AI Creator', desc: 'Delivering end-to-end digital transformation — from brand identity to AI-powered operations.', icon: 'SparklesIcon' },
];

export default function BusinessGrowthSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.growth-reveal').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 80);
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
    <section id="growth" ref={sectionRef} className="py-24 lg:py-32 px-6 relative overflow-hidden">
      {/* Backgrounds */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] blob-accent opacity-10 animate-blob-morph" />

      <div className="max-w-7xl mx-auto">
        {/* Business Growth */}
        <div className="growth-reveal mb-6" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-bold uppercase tracking-widest text-primary mb-6">
            <Icon name="ArrowTrendingUpIcon" size={14} />
            Business Growth
          </span>
          <h2 className="text-display font-extrabold text-foreground max-w-3xl mb-4">
            How I Help Businesses{' '}
            <span className="text-gradient-blue">Dominate Digitally</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl leading-relaxed font-medium">
            A complete digital ecosystem — from local SEO to AI automation — designed to generate leads, build trust, and scale revenue.
          </p>
        </div>

        {/* Growth Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-24">
          {growthPillars.map((pillar, i) => (
            <div
              key={pillar.title}
              className="growth-reveal glass rounded-3xl p-6 border border-border service-card group"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${pillar.color === 'primary' ? 'bg-primary/15' : 'bg-accent/15'}`}>
                  <Icon name={pillar.icon as 'MagnifyingGlassIcon'} size={22} className={pillar.color === 'primary' ? 'text-primary' : 'text-accent'} />
                </div>
                <div className="text-right">
                  <p className={`text-2xl font-extrabold ${pillar.color === 'primary' ? 'text-primary' : 'text-accent'}`}>{pillar.metric}</p>
                  <p className="text-xs text-muted-foreground font-medium">{pillar.metricLabel}</p>
                </div>
              </div>
              <h3 className="font-bold text-foreground text-base mb-2">{pillar.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-medium">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Creative Journey Timeline */}
        <div className="growth-reveal mb-8" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-bold uppercase tracking-widest text-accent mb-6">
            <Icon name="MapIcon" size={14} />
            Creative Journey
          </span>
          <h2 className="text-section-title font-extrabold text-foreground max-w-2xl">
            From Curiosity to{' '}
            <span className="text-gradient-cyan">AI Mastery</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px timeline-line lg:-translate-x-1/2" />

          <div className="space-y-8">
            {timeline.map((item, i) => (
              <div
                key={item.year}
                className={`growth-reveal relative flex gap-8 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}
              >
                {/* Content */}
                <div className={`lg:w-[calc(50%-3rem)] ${i % 2 === 0 ? 'lg:text-right lg:pr-8' : 'lg:text-left lg:pl-8'} pl-14 lg:pl-0`}>
                  <div className="glass rounded-2xl p-6 border border-border service-card">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-bold text-primary uppercase tracking-widest px-3 py-1 rounded-full bg-primary/15">{item.year}</span>
                    </div>
                    <h4 className="font-extrabold text-foreground text-lg mb-2">{item.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed font-medium">{item.desc}</p>
                  </div>
                </div>

                {/* Center node */}
                <div className="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 top-6 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-muted border-2 border-primary/40 flex items-center justify-center z-10 glow-border-blue">
                    <Icon name={item.icon as 'LightBulbIcon'} size={20} className="text-primary" />
                  </div>
                </div>

                {/* Empty spacer for alternating layout */}
                <div className="hidden lg:block lg:w-[calc(50%-3rem)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}