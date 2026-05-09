'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const skills = [
{ name: 'AI Website Building', level: 95, icon: 'GlobeAltIcon', color: 'primary' },
{ name: 'UI/UX Design', level: 92, icon: 'PaintBrushIcon', color: 'accent' },
{ name: 'AI Calling Systems', level: 88, icon: 'PhoneIcon', color: 'primary' },
{ name: 'Prompt Engineering', level: 94, icon: 'CpuChipIcon', color: 'accent' },
{ name: 'Figma', level: 90, icon: 'SwatchIcon', color: 'primary' },
{ name: 'Framer', level: 85, icon: 'BoltIcon', color: 'accent' },
{ name: 'Canva', level: 96, icon: 'PhotoIcon', color: 'primary' },
{ name: 'AI Automation', level: 89, icon: 'CogIcon', color: 'accent' },
{ name: 'Creative Direction', level: 91, icon: 'StarIcon', color: 'primary' },
{ name: 'Branding', level: 93, icon: 'SparklesIcon', color: 'accent' },
{ name: 'Social Media Design', level: 95, icon: 'HashtagIcon', color: 'primary' },
{ name: 'No-Code Development', level: 87, icon: 'RocketLaunchIcon', color: 'accent' }];


const testimonials = [
{
  id: 1,
  quote: "Anshul transformed our entire digital presence in just 2 weeks. The AI calling agent alone saved us 40 hours per week. This is next-level work.",
  name: "Rajiv Mehta",
  role: "Founder, TechScale Ventures",
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_105daa2c0-1763295969171.png",
  rating: 5,
  company: 'TechScale'
},
{
  id: 2,
  quote: "The website Anshul built for us converted 3x better than our previous one. His understanding of AI-powered user experience is truly exceptional.",
  name: "Priya Kapoor",
  role: "CEO, LuxeStyle Boutique",
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_12722aa92-1772268797571.png",
  rating: 5,
  company: 'LuxeStyle'
},
{
  id: 3,
  quote: "Our Google Business profile went from page 3 to #1 in 30 days. Anshul\'s digital growth strategies are backed by real AI intelligence.",
  name: "Arjun Singh",
  role: "Owner, Singh Properties",
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_163e501b0-1772180353092.png",
  rating: 5,
  company: 'Singh Properties'
}];


export default function SkillsTestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skills-reveal').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0) scale(1)';
              }, i * 60);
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
    <section id="skills" ref={sectionRef} className="py-24 lg:py-32 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] blob-primary opacity-10 animate-blob-morph" />

      <div className="max-w-7xl mx-auto">
        {/* Skills */}
        <div className="skills-reveal mb-6" style={{ opacity: 0, transform: 'translateY(30px) scale(0.98)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-bold uppercase tracking-widest text-primary mb-6">
            <Icon name="BoltIcon" size={14} />
            Skills & Tools
          </span>
          <h2 className="text-display font-extrabold text-foreground max-w-2xl mb-4">
            The Tech Stack Behind{' '}
            <span className="text-gradient-blue">Every Breakthrough</span>
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-24">
          {skills.map((skill, i) =>
          <div
            key={skill.name}
            className="skills-reveal skill-pill glass rounded-2xl p-5 border border-border group"
            style={{ opacity: 0, transform: 'translateY(30px) scale(0.97)', transition: 'all 0.6s cubic-bezier(0.34,1.56,0.64,1)' }}>
            
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${skill.color === 'primary' ? 'bg-primary/15' : 'bg-accent/15'}`}>
                  <Icon name={skill.icon as 'GlobeAltIcon'} size={18} className={skill.color === 'primary' ? 'text-primary' : 'text-accent'} />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground leading-tight">{skill.name}</p>
                  <p className="text-xs text-muted-foreground font-medium">{skill.level}%</p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                className={`h-full rounded-full transition-all duration-1000 ${skill.color === 'primary' ? 'bg-primary' : 'bg-accent'}`}
                style={{ width: `${skill.level}%` }} />
              
              </div>
            </div>
          )}
        </div>

        {/* Testimonials */}
        <div className="skills-reveal mb-10" style={{ opacity: 0, transform: 'translateY(30px) scale(0.98)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-bold uppercase tracking-widest text-accent mb-6">
            <Icon name="StarIcon" size={14} />
            Testimonials
          </span>
          <h2 className="text-section-title font-extrabold text-foreground max-w-2xl">
            What Clients Say About{' '}
            <span className="text-gradient-cyan">Working Together</span>
          </h2>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) =>
          <div
            key={t.id}
            className="skills-reveal glass rounded-3xl p-8 border border-border service-card"
            style={{ opacity: 0, transform: 'translateY(30px) scale(0.97)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
            
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, si) =>
              <Icon key={si} name="StarIcon" size={16} variant="solid" className="text-primary" />
              )}
              </div>

              {/* Quote */}
              <p className="text-foreground font-medium leading-relaxed text-sm mb-6 italic">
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

        {/* Social Media Section */}
        <div className="mt-20 skills-reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
          <div className="glass rounded-[2rem] p-10 border border-border relative overflow-hidden">
            <div className="absolute inset-0 gradient-mesh opacity-50" />
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-bold uppercase tracking-widest text-primary mb-4">
                  <Icon name="GlobeAltIcon" size={14} />
                  Social Presence
                </span>
                <h3 className="text-section-title font-extrabold text-foreground">
                  Follow the{' '}
                  <span className="text-gradient-blue">Journey</span>
                </h3>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://instagram.com/anshulksharma.lux"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-magnetic flex items-center gap-3 px-6 py-4 rounded-2xl glass border border-primary/30 text-sm font-bold text-foreground hover:text-primary transition-colors">
                  
                  <Icon name="GlobeAltIcon" size={20} className="text-primary" />
                  <div>
                    <p className="font-bold">@anshulksharma.lux</p>
                    <p className="text-xs text-muted-foreground font-medium">Instagram</p>
                  </div>
                </a>
                <a
                  href="mailto:sharmaanshul75799@gmail.com"
                  className="btn-magnetic flex items-center gap-3 px-6 py-4 rounded-2xl glass border border-accent/30 text-sm font-bold text-foreground hover:text-accent transition-colors">
                  
                  <Icon name="EnvelopeIcon" size={20} className="text-accent" />
                  <div>
                    <p className="font-bold">sharmaanshul75799@gmail.com</p>
                    <p className="text-xs text-muted-foreground font-medium">Email</p>
                  </div>
                </a>
                <a
                  href="tel:+919756865281"
                  className="btn-magnetic flex items-center gap-3 px-6 py-4 rounded-2xl glass border border-border text-sm font-bold text-foreground hover:text-primary transition-colors">
                  
                  <Icon name="PhoneIcon" size={20} className="text-primary" />
                  <div>
                    <p className="font-bold">+91 97568 65281</p>
                    <p className="text-xs text-muted-foreground font-medium">Phone / WhatsApp</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}