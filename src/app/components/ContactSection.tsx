'use client';

import React, { useState, useRef, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

const budgetOptions = ['< ₹10,000', '₹10,000 – ₹25,000', '₹25,000 – ₹75,000', '₹75,000+', "Let\'s Discuss"];
const businessTypes = ['Startup', 'Small Business', 'Agency', 'Enterprise', 'Personal Brand', 'E-commerce', 'Other'];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    businessType: '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" ref={sectionRef} className="py-20 lg:py-28 px-6 relative overflow-hidden">
      {/* Backgrounds */}
      <div className="absolute inset-0 gradient-mesh opacity-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] blob-primary opacity-15 animate-blob-morph" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] blob-accent opacity-10 animate-blob-morph" style={{ animationDelay: '4s' }} />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-bold uppercase tracking-widest text-accent mb-6">
            <Icon name="ChatBubbleLeftRightIcon" size={14} />
            Contact
          </span>
          <h2 className="text-display font-extrabold text-foreground mb-4">
            Let&apos;s Build Something{' '}
            <span className="text-gradient-blue">Meaningful Together</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-loose font-medium">
            Ready to build a smarter digital presence? Whether it&apos;s a premium website, automation system, or a complete brand overhaul — let&apos;s make it happen.
          </p>
        </div>

        <div className={`grid lg:grid-cols-5 gap-8 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '0.2s' }}>
          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-5">
            {/* Quick contact */}
            {[
              { icon: 'EnvelopeIcon', label: 'Email', value: 'sharmaanshul75799@gmail.com', href: 'mailto:sharmaanshul75799@gmail.com', color: 'primary' },
              { icon: 'PhoneIcon', label: 'Phone / WhatsApp', value: '+91 97568 65281', href: 'tel:+919756865281', color: 'accent' },
              { icon: 'GlobeAltIcon', label: 'Instagram', value: '@anshulksharma.lux', href: 'https://instagram.com/anshulksharma.lux', color: 'primary' },
            ].map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.href.startsWith('http') ? '_blank' : undefined}
                rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="social-spring flex items-center gap-4 glass rounded-2xl p-5 border border-border service-card group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${contact.color === 'primary' ? 'bg-primary/15' : 'bg-accent/15'}`}>
                  <Icon name={contact.icon as 'EnvelopeIcon'} size={20} className={contact.color === 'primary' ? 'text-primary' : 'text-accent'} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">{contact.label}</p>
                  <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{contact.value}</p>
                </div>
                <Icon name="ArrowRightIcon" size={16} className="ml-auto text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </a>
            ))}

            {/* Premium Availability card */}
            <div className="glass rounded-2xl p-6 border border-primary/20 glow-border-blue relative overflow-hidden">
              <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(77,163,255,0.06) 0%, transparent 70%)' }} />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative flex h-3 w-3">
                    <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-accent" style={{ boxShadow: '0 0 10px rgba(0,229,255,0.8)' }} />
                  </div>
                  <span className="text-sm font-bold text-accent">Currently Available</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed font-medium">
                  Available for freelance projects, startup collaborations, business automation systems, and remote creative opportunities. Response within 24 hours.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            <div className="glass rounded-[2rem] p-8 border border-border">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center glow-blue">
                    <Icon name="CheckCircleIcon" size={40} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-foreground">Message Sent!</h3>
                  <p className="text-muted-foreground font-medium max-w-sm leading-relaxed">
                    Thank you for reaching out. I&apos;ll get back to you within 24 hours to discuss your project.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', businessType: '', budget: '', message: '' }); }}
                    className="btn-spring-glass tap-target px-6 py-3 rounded-2xl font-bold text-sm text-primary glass border border-primary/30"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Rahul Sharma"
                        className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="rahul@company.com"
                        className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Business Type</label>
                      <select
                        name="businessType"
                        value={form.businessType}
                        onChange={handleChange}
                        required
                        className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all appearance-none"
                      >
                        <option value="" className="bg-secondary">Select type...</option>
                        {businessTypes.map((t) => (
                          <option key={t} value={t} className="bg-secondary">{t}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Project Budget</label>
                      <select
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        required
                        className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all appearance-none"
                      >
                        <option value="" className="bg-secondary">Select budget...</option>
                        {budgetOptions.map((b) => (
                          <option key={b} value={b} className="bg-secondary">{b}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Your Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell me about your project, goals, and timeline..."
                      className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-spring-primary tap-target w-full py-4 rounded-2xl font-bold text-base text-primary-foreground bg-primary glow-blue flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Icon name="ArrowPathIcon" size={18} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Icon name="PaperAirplaneIcon" size={18} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}