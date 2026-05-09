'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const industries = [
  { name: 'Real Estate', icon: 'HomeIcon', desc: 'Premium property platforms and lead generation systems', color: 'primary' },
  { name: 'Fashion Brands', icon: 'SparklesIcon', desc: 'Luxury e-commerce and editorial brand experiences', color: 'accent' },
  { name: 'SaaS Startups', icon: 'RocketLaunchIcon', desc: 'Conversion-focused landing pages and onboarding flows', color: 'primary' },
  { name: 'Local Businesses', icon: 'MapPinIcon', desc: 'Google presence optimization and digital growth systems', color: 'accent' },
  { name: 'Creators', icon: 'StarIcon', desc: 'Personal brand portfolios and audience growth systems', color: 'primary' },
  { name: 'Agencies', icon: 'BriefcaseIcon', desc: 'White-label digital solutions and scalable workflows', color: 'accent' },
  { name: 'Personal Brands', icon: 'UserIcon', desc: 'Premium positioning and authority-building digital presence', color: 'primary' },
  { name: 'E-commerce', icon: 'ShoppingBagIcon', desc: 'High-converting stores and automated customer journeys', color: 'accent' },
];

export default function IndustriesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.industry-reveal').forEach((el, i) => {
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
    <section id="industries" ref={sectionRef} className="py-20 lg:py-28 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] blob-accent opacity-10 animate-blob-morph" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="industry-reveal mb-14 text-center" style={{ opacity: 0, transform: 'translateY(30px) scale(0.98)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-bold uppercase tracking-widest text-primary mb-6">
            <Icon name="BuildingOfficeIcon" size={14} />
            Industries
          </span>
          <h2 className="text-display font-extrabold text-foreground mb-4">
            Industries I{' '}
            <span className="text-gradient-blue">Work With</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-loose font-medium">
            From luxury fashion to local businesses — I build digital systems that drive growth across every industry.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((industry, i) => (
            <div
              key={industry.name}
              className="industry-reveal glass rounded-3xl p-6 border border-border service-card group relative overflow-hidden cursor-default"
              style={{ opacity: 0, transform: 'translateY(30px) scale(0.97)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                style={{ background: industry.color === 'primary' ? 'radial-gradient(ellipse 80% 80% at 50% 0%, rgba(77,163,255,0.07) 0%, transparent 70%)' : 'radial-gradient(ellipse 80% 80% at 50% 0%, rgba(0,229,255,0.07) 0%, transparent 70%)' }}
              />

              <div className="relative z-10">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 ${industry.color === 'primary' ? 'bg-primary/15' : 'bg-accent/15'}`}>
                  <Icon name={industry.icon as 'HomeIcon'} size={22} className={industry.color === 'primary' ? 'text-primary' : 'text-accent'} />
                </div>
                <h3 className="font-extrabold text-foreground text-base mb-2">{industry.name}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed font-medium">{industry.desc}</p>
              </div>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: industry.color === 'primary' ? 'linear-gradient(90deg, transparent, rgba(77,163,255,0.6), transparent)' : 'linear-gradient(90deg, transparent, rgba(0,229,255,0.6), transparent)' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
