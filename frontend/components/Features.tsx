'use client';

import { Zap, Database, BarChart3, Box, Cpu } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Fast Redirects',
    description: 'Blazing fast redirection router built on top of async FastAPI handlers. Optimized to serve requests in fractions of a millisecond.',
  },
  {
    icon: Database,
    title: 'Redis Caching',
    description: 'In-memory key-value database caching that bypasses PostgreSQL lookups for hot links, reducing DB load by up to 80%.',
  },
  {
    icon: BarChart3,
    title: 'Click Analytics',
    description: 'Detailed client breakdown including daily visits, referrer origins (Twitter, Google, Direct), device classes, and user agents.',
  },
  {
    icon: Box,
    title: 'Docker Deployment',
    description: 'Production-ready multi-container configuration defining isolated api, db, and caching services with integrated healthchecks.',
  },
  {
    icon: Cpu,
    title: 'CI/CD Automation',
    description: 'GitHub Actions workflow ready to run test suites, check styles, and compile docker builds on every code commit.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 border-t border-border-custom relative bg-black/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-black tracking-widest text-primary uppercase mb-3">Core Features</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
            POWERED BY A MODERN <span className="text-primary neon-text">TECH STACK</span>
          </h3>
          <p className="mt-4 text-lg font-medium text-foreground/60">
            A production-ready infrastructure built from the ground up to achieve maximum throughput, scalability, and ease of deployment.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative p-6 rounded-xl border border-border-custom bg-surface/50 glass glass-hover transition-all duration-300 overflow-hidden"
              >
                {/* Background glowing line */}
                <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                
                <div className="flex flex-col h-full justify-between">
                  <div>
                    {/* Icon frame */}
                    <div className="relative mb-5 inline-flex items-center justify-center h-12 w-12 rounded-lg border border-primary/20 bg-primary/5 text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary/15 group-hover:shadow-[0_0_15px_rgba(255,0,60,0.3)]">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h4 className="text-xl font-bold text-white uppercase tracking-tight mb-2 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h4>

                    <p className="text-sm font-medium text-foreground/50 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Tech specs inside feature card */}
                  <div className="mt-6 flex items-center justify-between text-[10px] font-mono text-foreground/30 border-t border-border-custom/50 pt-4">
                    <span className="uppercase">SYSTEM_MODULE</span>
                    <span className="text-primary/60 font-bold">ACTIVE // STACK</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
