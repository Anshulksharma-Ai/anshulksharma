'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const testimonials = [
{
  id: 1,
  quote: "Anshul redesigned our entire digital presence and the results were immediate. Our website now actually converts visitors into clients.",
  name: "Rajiv Mehta",
  role: "Founder, TechScale Ventures",
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1971c4a33-1772126947956.png",
  rating: 5,
  highlight: 'Conversion-focused design'
},
{
  id: 2,
  quote: "The website he built for us performs 3x better than our old one. Clean, fast, and built with real business thinking behind every decision.",
  name: "Priya Kapoor",
  role: "CEO, LuxeStyle Boutique",
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1696e6804-1768816375604.png",
  rating: 5,
  highlight: 'Premium web experience'
},
{
  id: 3,
  quote: "Our Google Business profile visibility improved dramatically. More calls, more walk-ins, more revenue. Straightforward and effective.",
  name: "Arjun Singh",
  role: "Owner, Singh Properties",
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_128e2db3d-1765193351211.png",
  rating: 5,
  highlight: 'Local business growth'
}];


export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.testi-reveal').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0) scale(1)';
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
    <section id="testimonials" ref={sectionRef} className="py-20 lg:py-28 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] blob-primary opacity-10 animate-blob-morph" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="testi-reveal mb-14 text-center" style={{ opacity: 0, transform: 'translateY(30px) scale(0.98)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-bold uppercase tracking-widest text-accent mb-6">
            <Icon name="StarIcon" size={14} />
            Testimonials
          </span>
          <h2 className="text-display font-extrabold text-foreground mb-4">
            What Clients Say About{' '}
            <span className="text-gradient-cyan">Working Together</span>
          </h2>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) =>
          <div
            key={t.id}
            className="testi-reveal glass rounded-3xl p-7 border border-border service-card relative overflow-hidden"
            style={{ opacity: 0, transform: 'translateY(30px) scale(0.97)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
            
              {/* Highlight tag */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-5">
                <Icon name="CheckCircleIcon" size={12} className="text-primary" />
                <span className="text-xs font-bold text-primary">{t.highlight}</span>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, si) =>
              <Icon key={si} name="StarIcon" size={14} variant="solid" className="text-primary" />
              )}
              </div>

              {/* Quote */}
              <p className="text-foreground font-medium leading-loose text-sm mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <AppImage
                src={t.avatar}
                alt={`Portrait of ${t.name}, ${t.role}`}
                width={44}
                height={44}
                className="w-11 h-11 rounded-full object-cover" />
              
                <div>
                  <p className="font-bold text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground font-medium">{t.role}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}