import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import AboutSection from '@/app/components/AboutSection';
import WhyIBuildSection from '@/app/components/WhyIBuildSection';
import ServicesSection from '@/app/components/ServicesSection';
import HowIWorkSection from '@/app/components/HowIWorkSection';
import ProjectsSection from '@/app/components/ProjectsSection';
import AISolutionsSection from '@/app/components/AISolutionsSection';
import BusinessGrowthSection from '@/app/components/BusinessGrowthSection';
import ToolsSection from '@/app/components/ToolsSection';
import IndustriesSection from '@/app/components/IndustriesSection';
import SkillsTestimonialsSection from '@/app/components/SkillsTestimonialsSection';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import ContactSection from '@/app/components/ContactSection';

export default function HomePage() {
  return (
    <main className="relative bg-background text-foreground overflow-hidden">
      <Header />
      <HeroSection />
      <AboutSection />
      <WhyIBuildSection />
      <ServicesSection />
      <HowIWorkSection />
      <ProjectsSection />
      <AISolutionsSection />
      <BusinessGrowthSection />
      <ToolsSection />
      <IndustriesSection />
      <TestimonialsSection />
      <SkillsTestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}