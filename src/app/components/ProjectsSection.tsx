'use client';

import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const projects = [
{
  id: 1,
  title: 'Luxury Fashion Brand Website',
  category: 'UI/UX · Web Design',
  desc: 'Cinematic e-commerce experience for a premium fashion house. Full-bleed visuals, editorial layout, and seamless checkout flow.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e6f3656e-1774918508710.png",
  alt: 'Luxury fashion brand website with dark editorial layout, high-fashion photography, and premium typography on black background',
  tags: ['Framer', 'UI/UX', 'E-commerce'],
  color: 'primary',
  span: 'lg:col-span-2',
  tall: false,
  metric: '+280% conversions'
},
{
  id: 2,
  title: 'AI Automation Dashboard',
  category: 'AI · Dashboard',
  desc: 'Real-time analytics platform with intelligent workflow automation and predictive insights.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_193ef0499-1772521869044.png",
  alt: 'AI automation dashboard with dark theme, real-time data charts, workflow automation panels, and analytics metrics',
  tags: ['AI', 'Dashboard', 'Automation'],
  color: 'accent',
  span: 'lg:row-span-2',
  tall: true,
  metric: '15+ AI Integrations'
},
{
  id: 3,
  title: 'Futuristic Real Estate Platform',
  category: 'Web App · AI',
  desc: 'AI-powered property discovery with immersive 3D tours and intelligent matching.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1198741fa-1778304646483.png",
  alt: 'Futuristic real estate platform with dark modern UI, property listings, 3D tour interface, and map integration',
  tags: ['AI', 'Real Estate', 'Web App'],
  color: 'primary',
  span: '',
  tall: false,
  metric: '3x faster search'
},
{
  id: 4,
  title: 'AI Calling Interface System',
  category: 'AI · Voice Tech',
  desc: 'Intelligent voice agent platform managing 500+ calls daily with zero human intervention.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_18c9a97f6-1772716180915.png",
  alt: 'AI calling interface with dark futuristic UI, voice waveform visualization, call analytics, and agent management dashboard',
  tags: ['AI Voice', 'Automation', 'SaaS'],
  color: 'accent',
  span: '',
  tall: false,
  metric: '500+ daily calls'
},
{
  id: 5,
  title: 'Creator Portfolio Experience',
  category: 'Portfolio · Motion',
  desc: 'Award-worthy portfolio with cinematic scroll animations and immersive project reveals.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_177b5fafe-1772406122307.png",
  alt: 'Creative portfolio website with cinematic dark design, motion graphics, project showcase grid, and premium typography',
  tags: ['Framer', 'Motion', 'Portfolio'],
  color: 'primary',
  span: '',
  tall: false,
  metric: 'Awwwards Nominee'
},
{
  id: 6,
  title: 'AI SaaS Landing Page',
  category: 'Landing Page · AI',
  desc: 'High-converting SaaS landing page with interactive demos and social proof architecture.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1106870ed-1772372670046.png",
  alt: 'AI SaaS landing page with dark gradient background, interactive product demo, pricing section, and conversion-focused layout',
  tags: ['SaaS', 'Conversion', 'AI'],
  color: 'accent',
  span: '',
  tall: false,
  metric: '+420% sign-ups'
},
{
  id: 7,
  title: 'Google Business Optimization',
  category: 'SEO · Local',
  desc: 'Complete Google Business transformation generating 10x more local leads in 30 days.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d380b398-1772688535116.png",
  alt: 'Google Business optimization dashboard with analytics charts, local SEO metrics, and business profile management interface',
  tags: ['SEO', 'Google', 'Local Business'],
  color: 'primary',
  span: '',
  tall: false,
  metric: '10x local leads'
},
{
  id: 8,
  title: 'Premium Social Media Branding',
  category: 'Branding · Social',
  desc: 'Full social identity system — templates, guidelines, and content strategy for luxury brand.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1120b9307-1778304645858.png",
  alt: 'Premium social media branding campaign with luxury aesthetic, cohesive template system, and dark elegant visual identity',
  tags: ['Branding', 'Social', 'Identity'],
  color: 'accent',
  span: 'lg:col-span-3',
  tall: false,
  metric: '2M+ organic reach'
}];


export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.project-reveal').forEach((el, i) => {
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
    <section id="projects" ref={sectionRef} className="py-24 lg:py-32 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] blob-primary opacity-10 animate-blob-morph" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="project-reveal mb-16" style={{ opacity: 0, transform: 'translateY(30px) scale(0.98)', transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-bold uppercase tracking-widest text-primary mb-6">
            <Icon name="FolderOpenIcon" size={14} />
            Featured Work
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-display font-extrabold text-foreground max-w-2xl">
              Work That{' '}
              <span className="text-gradient-cyan">Speaks Results</span>
            </h2>
            <p className="text-muted-foreground max-w-xs leading-relaxed font-medium">
              Each project is a story of transformation — from challenge to cinematic digital solution.
            </p>
          </div>
        </div>

        {/* Projects Grid
           AUDIT:
           Row 1: [col-1-2: Fashion(cs-2)] [col-3: AI Dashboard(rs-2)]
           Row 2: [col-1: Real Estate] [col-2: AI Calling] [col-3: (AI Dashboard cont)]
           Row 3: [col-1: Creator Portfolio] [col-2: AI SaaS] [col-3: Google Biz]
           Row 4: [col-1-3: Social Branding(cs-3)]
           Placed 8/8 ✓
          */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, index) =>
          <div
            key={project.id}
            className={`project-reveal project-card card-spring glass rounded-3xl overflow-hidden border border-border group cursor-pointer ${project.span} ${project.tall ? 'lg:row-span-2' : ''}`}
            style={{
              opacity: 0,
              transform: 'translateY(40px) scale(0.97)',
              transition: 'all 0.8s cubic-bezier(0.34,1.56,0.64,1)'
            }}
            onMouseEnter={() => setHoveredId(project.id)}
            onMouseLeave={() => setHoveredId(null)}>
            
              {/* Image */}
              <div className={`relative overflow-hidden ${project.tall ? 'h-80 lg:h-full lg:min-h-[400px]' : 'h-52'}`}>
                <AppImage
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110" />
              
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />

                {/* Category */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-bold glass ${
                project.color === 'primary' ? 'text-primary' : 'text-accent'}`
                }>
                    {project.category}
                  </span>
                </div>

                {/* Metric badge */}
                <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-full glass text-xs font-bold transition-all duration-300 ${
              hoveredId === project.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'} ${
              project.color === 'primary' ? 'text-primary border-primary/30 border' : 'text-accent border-accent/30 border'}`}>
                  {project.metric}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-bold text-foreground text-lg mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-medium mb-4">{project.desc}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) =>
                <span key={tag} className="px-2.5 py-1 rounded-lg glass text-xs font-semibold text-muted-foreground">
                      {tag}
                    </span>
                )}
                </div>

                {/* View link */}
                <div className="flex items-center gap-2 text-sm font-bold text-muted-foreground group-hover:text-primary transition-colors duration-300">
                  <span>View Case Study</span>
                  <Icon name="ArrowRightIcon" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}