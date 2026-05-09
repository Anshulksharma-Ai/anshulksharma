'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

const socialLinks = [
  { icon: 'GlobeAltIcon', label: 'Instagram', href: 'https://instagram.com/anshulksharma.lux' },
  { icon: 'EnvelopeIcon', label: 'Email', href: 'mailto:sharmaanshul75799@gmail.com' },
  { icon: 'PhoneIcon', label: 'Phone', href: 'tel:+919756865281' },
];

export default function Footer() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer className="border-t border-border/50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left: Logo + tagline */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-3">
              <AppLogo size={32} />
              <span className="font-extrabold text-lg tracking-tight text-foreground">
                Anshul<span className="text-primary">.</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm">Building futuristic digital experiences with AI.</p>
          </div>

          {/* Center: Nav links */}
          <div className="flex items-center gap-8 text-sm font-semibold text-muted-foreground">
            {['About', 'Services', 'Projects', 'Contact'].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-foreground transition-colors duration-200"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Right: Social */}
          <div className="flex items-center gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300"
              >
                <Icon name={s.icon as 'GlobeAltIcon'} size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>{year ? `© ${year} Anshul Kumar Sharma. All rights reserved.` : '© Anshul Kumar Sharma. All rights reserved.'}</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}