'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const tools = [
  { name: 'ChatGPT', category: 'AI Language', icon: 'CpuChipIcon', color: 'primary', desc: 'Content & Strategy' },
  { name: 'Claude', category: 'AI Language', icon: 'SparklesIcon', color: 'accent', desc: 'Analysis & Writing' },
  { name: 'Framer', category: 'Web Design', icon: 'BoltIcon', color: 'primary', desc: 'Premium Websites' },
  { name: 'Figma', category: 'UI Design', icon: 'PaintBrushIcon', color: 'accent', desc: 'Interface Design' },
  { name: 'Midjourney', category: 'AI Visual', icon: 'PhotoIcon', color: 'primary', desc: 'Visual Creation' },
  { name: 'Canva', category: 'Design', icon: 'SwatchIcon', color: 'accent', desc: 'Brand Assets' },
  { name: 'Photoshop', category: 'Creative', icon: 'CameraIcon', color: 'primary', desc: 'Image Editing' },
  { name: 'Zapier', category: 'Automation', icon: 'CogIcon', color: 'accent', desc: 'Workflow Automation' },
  { name: 'Notion', category: 'Productivity', icon: 'DocumentTextIcon', color: 'primary', desc: 'Systems & Docs' },
];

export default function ToolsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.tools-reveal').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0) scale(1)';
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
    <section id="tools" ref={sectionRef} className="py-20 lg:py-28 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] blob-primary opacity-10 animate-blob-morph" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="tools-reveal mb-14" style={{ opacity: 0, transform: 'translateY(30px) scale(0.98)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-bold uppercase tracking-widest text-accent mb-6">
            <Icon name="WrenchScrewdriverIcon" size={14} />
            Tools I Use
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-display font-extrabold text-foreground max-w-2xl">
              The Stack Behind{' '}
              <span className="text-gradient-cyan">Every Solution</span>
            </h2>
            <p className="text-muted-foreground max-w-sm leading-loose font-medium">
              A curated set of modern tools that power premium digital experiences, smart automation, and scalable growth systems.
            </p>
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
          {tools.map((tool, i) => (
            <div
              key={tool.name}
              className="tools-reveal glass rounded-3xl p-6 border border-border service-card group relative overflow-hidden cursor-default"
              style={{ opacity: 0, transform: 'translateY(30px) scale(0.97)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}
            >
              {/* Hover glow bg */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                style={{ background: tool.color === 'primary' ? 'radial-gradient(ellipse 80% 80% at 50% 0%, rgba(77,163,255,0.06) 0%, transparent 70%)' : 'radial-gradient(ellipse 80% 80% at 50% 0%, rgba(0,229,255,0.06) 0%, transparent 70%)' }}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 ${tool.color === 'primary' ? 'bg-primary/15' : 'bg-accent/15'}`}>
                  <Icon name={tool.icon as 'CpuChipIcon'} size={22} className={tool.color === 'primary' ? 'text-primary' : 'text-accent'} />
                </div>

                <h3 className="font-extrabold text-foreground text-lg mb-1">{tool.name}</h3>
                <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${tool.color === 'primary' ? 'text-primary' : 'text-accent'}`}>{tool.category}</p>
                <p className="text-muted-foreground text-sm font-medium">{tool.desc}</p>
              </div>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: tool.color === 'primary' ? 'linear-gradient(90deg, transparent, rgba(77,163,255,0.6), transparent)' : 'linear-gradient(90deg, transparent, rgba(0,229,255,0.6), transparent)' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
