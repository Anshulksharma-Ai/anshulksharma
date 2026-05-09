'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const values = [
  {
    icon: 'LightBulbIcon',
    title: 'Design Meets Intelligence',
    desc: 'I believe the best digital experiences are born when creative design and smart systems work together seamlessly.',
    color: 'primary',
  },
  {
    icon: 'ArrowTrendingUpIcon',
    title: 'Growth Over Aesthetics',
    desc: 'Beautiful design is only valuable when it drives real business outcomes — leads, conversions, and lasting brand trust.',
    color: 'accent',
  },
  {
    icon: 'BoltIcon',
    title: 'Automation as a Superpower',
    desc: 'Smart workflows free businesses from repetitive tasks, letting them focus on what truly matters — growth and people.',
    color: 'primary',
  },
  {
    icon: 'SparklesIcon',
    title: 'Premium for Everyone',
    desc: 'World-class digital presence shouldn\'t be reserved for big corporations. Every business deserves to look and operate at the highest level.',
    color: 'accent',
  },
];

export default function WhyIBuildSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.why-reveal').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 120);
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
    <section id="why-i-build" ref={sectionRef} className="py-20 lg:py-28 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-mesh opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] blob-primary opacity-10 animate-blob-morph" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Story */}
          <div>
            <div className="why-reveal mb-6" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-bold uppercase tracking-widest text-accent mb-6">
                <Icon name="HeartIcon" size={14} />
                Why I Build
              </span>
              <h2 className="text-display font-extrabold text-foreground mb-6 leading-tight">
                I Build Because{' '}
                <span className="text-gradient-blue">Business Should Be Beautiful</span>
                {' '}and Smart.
              </h2>
            </div>

            <div className="why-reveal space-y-5" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
              <p className="text-base text-muted-foreground leading-loose font-medium">
                I started building digital systems because I saw a gap — businesses with incredible products and services were being held back by outdated digital presence, manual workflows, and generic branding that failed to communicate their true value.
              </p>
              <p className="text-base text-muted-foreground leading-loose font-medium">
                I&apos;m passionate about combining design, automation, and intelligent systems to help modern businesses grow faster and operate smarter. Every project I take on is driven by one question: <span className="text-foreground font-semibold">&ldquo;How does this create real, measurable value?&rdquo;</span>
              </p>
              <p className="text-base text-muted-foreground leading-loose font-medium">
                Whether it&apos;s a conversion-focused website, a smart automation workflow, or a premium brand identity — I approach every challenge with a founder&apos;s mindset and a designer&apos;s eye for detail.
              </p>
            </div>

            <div className="why-reveal mt-8" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
              <div className="glass rounded-2xl p-6 border border-primary/20 glow-border-blue">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center shrink-0 mt-1">
                    <Icon name="ChatBubbleBottomCenterTextIcon" size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-foreground font-semibold leading-relaxed italic text-sm">
                      &ldquo;The goal isn&apos;t just to build something that looks good — it&apos;s to build something that works, converts, and grows with your business.&rdquo;
                    </p>
                    <p className="text-xs text-muted-foreground mt-2 font-medium">— Anshul Kumar Sharma</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Values grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((v, i) => (
              <div
                key={v.title}
                className="why-reveal glass rounded-3xl p-6 border border-border service-card group"
                style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 ${v.color === 'primary' ? 'bg-primary/15' : 'bg-accent/15'}`}>
                  <Icon name={v.icon as 'LightBulbIcon'} size={22} className={v.color === 'primary' ? 'text-primary' : 'text-accent'} />
                </div>
                <h3 className="font-bold text-foreground text-base mb-2 leading-snug">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-medium">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
