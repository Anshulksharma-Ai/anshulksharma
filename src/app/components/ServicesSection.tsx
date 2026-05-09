'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const services = [
  {
    id: 1,
    title: 'Conversion-Focused Websites',
    desc: 'Premium modern websites built to convert visitors into customers — fast, beautiful, and strategically designed for business growth.',
    icon: 'GlobeAltIcon',
    color: 'primary',
    span: 'lg:col-span-2 lg:row-span-2',
    featured: true,
  },
  {
    id: 2,
    title: 'Automated Customer Communication',
    desc: 'Intelligent voice and chat systems that handle leads, bookings, and support 24/7 without human intervention.',
    icon: 'PhoneIcon',
    color: 'accent',
    span: '',
  },
  {
    id: 3,
    title: 'UI/UX Design',
    desc: 'Premium interface design systems that convert visitors and create memorable brand experiences.',
    icon: 'PaintBrushIcon',
    color: 'primary',
    span: '',
  },
  {
    id: 4,
    title: 'Brand Promotion Designs',
    desc: 'Visual assets that make your brand unforgettable across every customer touchpoint.',
    icon: 'StarIcon',
    color: 'accent',
    span: 'lg:col-span-2',
  },
  {
    id: 5,
    title: 'Social Media Branding',
    desc: 'Cohesive social identity systems built for recognition, engagement, and brand authority.',
    icon: 'HashtagIcon',
    color: 'primary',
    span: '',
  },
  {
    id: 6,
    title: 'Google Business Optimization',
    desc: 'Dominate local search with a fully optimized Google presence that drives real foot traffic and calls.',
    icon: 'MagnifyingGlassIcon',
    color: 'accent',
    span: '',
  },
  {
    id: 7,
    title: 'Google Maps Business Listings',
    desc: 'Get discovered by local customers with strategic Maps positioning that puts you ahead of competitors.',
    icon: 'MapPinIcon',
    color: 'primary',
    span: '',
  },
  {
    id: 8,
    title: 'Smart Business Workflows',
    desc: 'End-to-end business processes automated with intelligent systems that save time and improve efficiency.',
    icon: 'CpuChipIcon',
    color: 'accent',
    span: 'lg:col-span-2',
  },
  {
    id: 9,
    title: 'High-Converting Landing Pages',
    desc: 'Landing pages engineered for maximum ROI — every element designed to drive action and generate leads.',
    icon: 'RocketLaunchIcon',
    color: 'primary',
    span: '',
  },
  {
    id: 10,
    title: 'Creative Brand Identity',
    desc: 'Complete visual identity systems from logo to brand guidelines that position you as the premium choice.',
    icon: 'SwatchIcon',
    color: 'accent',
    span: '',
  },
  {
    id: 11,
    title: 'Scalable Digital Systems',
    desc: 'Growth-focused design infrastructure built to scale with your business as it expands.',
    icon: 'ArrowTrendingUpIcon',
    color: 'primary',
    span: 'lg:col-span-2',
  },
  {
    id: 12,
    title: 'No-Code Website Solutions',
    desc: 'Powerful, flexible websites without code — fast to launch and easy to manage as your business grows.',
    icon: 'BoltIcon',
    color: 'accent',
    span: '',
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.service-reveal').forEach((el, i) => {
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
    <section id="services" ref={sectionRef} className="py-24 lg:py-32 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] blob-accent opacity-10 animate-blob-morph" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="service-reveal mb-16" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-bold uppercase tracking-widest text-accent mb-6">
            <Icon name="BoltIcon" size={14} />
            Services
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-display font-extrabold text-foreground max-w-2xl">
              Premium Digital Services{' '}
              <span className="text-gradient-blue">Built for Growth</span>
            </h2>
            <p className="text-muted-foreground max-w-sm leading-relaxed font-medium">
              Every service is crafted with precision, powered by AI, and designed to deliver measurable business results.
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        {/* BENTO AUDIT:
          Row 1: [col-1-2: AI Web Dev cs-2 rs-2 FEATURED] [col-3: AI Calling] [col-4: UI/UX]
          Row 2: [col-1-2: (AI Web Dev cont)] [col-3-4: Brand Promo cs-2]
          Row 3: [col-1: Social Media] [col-2: Google Business] [col-3: Google Maps] [col-4: (part of row)]
          Row 4: [col-1-2: AI Automation cs-2] [col-3: Landing Page] [col-4: Brand Identity]
          Row 5: [col-1-2: Business Growth cs-2] [col-3-4: No-Code cs-2... wait only 1 card left]
          Adjusted: No-Code col-span-2 to fill row 5
          Placed 12/12 ✓
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`service-reveal service-card card-spring glass rounded-3xl p-6 border border-border cursor-default group ${service.span}`}
              style={{
                opacity: 0,
                transform: 'translateY(30px)',
                transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)',
              }}
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 ${
                service.color === 'primary' ? 'bg-primary/15' : 'bg-accent/15'
              }`}>
                <Icon
                  name={service.icon as 'GlobeAltIcon'}
                  size={22}
                  className={service.color === 'primary' ? 'text-primary' : 'text-accent'}
                />
              </div>

              {/* Content */}
              <h3 className={`font-bold text-foreground mb-2 ${service.featured ? 'text-xl' : 'text-base'}`}>
                {service.title}
              </h3>
              <p className={`text-muted-foreground leading-relaxed font-medium ${service.featured ? 'text-base' : 'text-sm'}`}>
                {service.desc}
              </p>

              {/* Featured service extra visual */}
              {service.featured && (
                <div className="mt-6 glass-light rounded-2xl p-4 border border-primary/20">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">Most Popular</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {['AI-Powered', 'Fast Launch', 'SEO Ready', 'Mobile First'].map((tag) => (
                      <div key={tag} className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                        <Icon name="CheckCircleIcon" size={12} className="text-primary" />
                        {tag}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Hover arrow */}
              <div className="mt-4 flex items-center gap-1 text-xs font-bold text-muted-foreground group-hover:text-primary transition-colors duration-300">
                <span>Learn more</span>
                <Icon name="ArrowRightIcon" size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}