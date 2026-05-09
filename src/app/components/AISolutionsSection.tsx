'use client';

import React, { useState, useRef, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const tabs = [
{
  id: 'calling',
  label: 'AI Calling Agents',
  icon: 'PhoneIcon',
  headline: 'Voice Agents That Never Sleep',
  desc: 'Deploy intelligent AI calling agents that handle inbound/outbound calls, qualify leads, book appointments, and resolve support queries — 24/7 without human intervention.',
  stats: [
  { value: '500+', label: 'Daily Calls Handled' },
  { value: '98%', label: 'Accuracy Rate' },
  { value: '60%', label: 'Cost Reduction' }],

  image: "https://img.rocket.new/generatedImages/rocket_gen_img_166c1463e-1767094845288.png",
  imageAlt: 'AI voice calling interface with dark futuristic design, waveform visualization, call analytics dashboard, and agent status panels',
  features: ['Natural language processing', 'CRM integration', 'Real-time transcription', 'Custom voice personas']
},
{
  id: 'chat',
  label: 'AI Chat Workflows',
  icon: 'ChatBubbleLeftRightIcon',
  headline: 'Conversational AI That Converts',
  desc: 'Build intelligent chat workflows that guide customers through the buying journey, answer complex queries, and hand off to humans only when it truly matters.',
  stats: [
  { value: '3x', label: 'Faster Response' },
  { value: '85%', label: 'Resolution Rate' },
  { value: '24/7', label: 'Availability' }],

  image: "https://img.rocket.new/generatedImages/rocket_gen_img_184b4eb99-1766261790974.png",
  imageAlt: 'AI chat workflow interface with dark theme, conversation flow diagram, automated response templates, and customer interaction analytics',
  features: ['Multi-platform deployment', 'Sentiment analysis', 'Lead qualification', 'Automated follow-ups']
},
{
  id: 'automation',
  label: 'Business Automation',
  icon: 'CpuChipIcon',
  headline: 'Automate Everything That Slows You Down',
  desc: 'Connect your entire business stack with intelligent automation pipelines. From lead capture to invoice generation — every repetitive task eliminated.',
  stats: [
  { value: '40hrs', label: 'Saved Per Week' },
  { value: '99.9%', label: 'Uptime' },
  { value: '10x', label: 'Output Speed' }],

  image: "https://img.rocket.new/generatedImages/rocket_gen_img_15de4852b-1772539704039.png",
  imageAlt: 'Business automation workflow diagram with dark UI, connected system nodes, data pipeline visualization, and real-time process monitoring',
  features: ['Zapier & Make integrations', 'Custom API workflows', 'Data enrichment', 'Automated reporting']
},
{
  id: 'websites',
  label: 'AI Website Generation',
  icon: 'GlobeAltIcon',
  headline: 'Launch Premium Websites in Days',
  desc: 'AI-accelerated website development that delivers Awwwards-quality results in a fraction of the traditional timeline. Premium design, zero compromise.',
  stats: [
  { value: '7 days', label: 'Average Launch' },
  { value: '100%', label: 'Mobile Optimized' },
  { value: '4.9/5', label: 'Client Rating' }],

  image: "https://img.rocket.new/generatedImages/rocket_gen_img_125fa34cf-1772268798161.png",
  imageAlt: 'AI website generation interface with dark modern design, component library, design system preview, and responsive layout editor',
  features: ['AI content generation', 'Conversion optimization', 'SEO architecture', 'CMS integration']
}];


export default function AISolutionsSection() {
  const [activeTab, setActiveTab] = useState('calling');
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  const activeContent = tabs.find((t) => t.id === activeTab)!;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {if (entry.isIntersecting) setVisible(true);},
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="ai-solutions" ref={sectionRef} className="py-24 lg:py-32 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-mesh opacity-60" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] blob-primary opacity-10 animate-blob-morph" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className={`mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-bold uppercase tracking-widest text-accent mb-6">
            <Icon name="CpuChipIcon" size={14} />
            AI Solutions
          </span>
          <h2 className="text-display font-extrabold text-foreground max-w-3xl">
            Intelligent Systems That{' '}
            <span className="text-gradient-blue">Work While You Sleep</span>
          </h2>
        </div>

        {/* Tab Interface */}
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left: Tab buttons */}
          <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 lg:w-64 shrink-0">
            {tabs.map((tab) =>
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-5 py-4 rounded-2xl font-bold text-sm whitespace-nowrap transition-all duration-300 ${
              activeTab === tab.id ?
              'bg-primary/15 text-primary border border-primary/30 glow-border-blue' : 'glass text-muted-foreground hover:text-foreground'}`
              }>
              
                <Icon
                name={tab.icon as 'PhoneIcon'}
                size={18}
                className={activeTab === tab.id ? 'text-primary' : 'text-muted-foreground'} />
              
                {tab.label}
              </button>
            )}
          </div>

          {/* Right: Content */}
          <div className="flex-1">
            <div className="tab-panel" key={activeTab}>
              <div className="grid lg:grid-cols-2 gap-8 items-start">
                {/* Text content */}
                <div className="space-y-6">
                  <h3 className="text-section-title font-extrabold text-foreground">{activeContent.headline}</h3>
                  <p className="text-muted-foreground leading-relaxed font-medium">{activeContent.desc}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    {activeContent.stats.map((stat) =>
                    <div key={stat.label} className="glass rounded-2xl p-4 text-center service-card">
                        <p className="text-xl font-extrabold text-gradient-blue">{stat.value}</p>
                        <p className="text-xs text-muted-foreground mt-1 font-medium">{stat.label}</p>
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-3">
                    {activeContent.features.map((feature) =>
                    <div key={feature} className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        <Icon name="CheckCircleIcon" size={16} className="text-accent shrink-0" />
                        {feature}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="btn-magnetic inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm text-primary-foreground bg-primary glow-blue">
                    
                    Get This Solution
                    <Icon name="ArrowRightIcon" size={16} />
                  </button>
                </div>

                {/* Visual */}
                <div className="relative">
                  <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-primary/15 to-accent/10 blur-2xl" />
                  <div className="relative glass rounded-[2rem] overflow-hidden p-1">
                    <AppImage
                      src={activeContent.image}
                      alt={activeContent.imageAlt}
                      width={600}
                      height={400}
                      className="w-full object-cover rounded-[1.75rem]"
                      style={{ maxHeight: '340px' }} />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-card/50 to-transparent rounded-[1.75rem]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}