'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Zap, Server, Database, History, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: Smartphone,
    title: '1. Client Request',
    subtitle: 'User enters short link',
    description: 'The client navigates to a short URL (e.g. neonlink.io/aB9x2D). The browser makes a HTTP GET request to our FastAPI gateway.',
    badge: 'GATEWAY_HIT',
  },
  {
    icon: Server,
    title: '2. FastAPI Router',
    subtitle: 'Fast asynchronous gateway',
    description: 'FastAPI instantly intercepts the request. It first queries our in-memory Redis cache to lookup the original URL, keeping latency minimal.',
    badge: 'ROUTING_CORE',
  },
  {
    icon: Zap,
    title: '3. Redis Cache Lookup',
    subtitle: 'Fast cache lookup (<2ms)',
    description: 'If the short code exists in Redis, the redirect target is immediately retrieved. If it is a cache miss, the system queries PostgreSQL and caches the result for 60s.',
    badge: 'CACHE_WRECK',
  },
  {
    icon: Database,
    title: '4. PostgreSQL DB fallback',
    subtitle: 'Relational data sync',
    description: 'PostgreSQL stores all permanent URL mappings and historical clicks. Used as a persistent fallback layer for any cache misses.',
    badge: 'PERSISTENCE_LAYER',
  },
  {
    icon: History,
    title: '5. Background Analytics',
    subtitle: 'Async non-blocking write',
    description: 'Once redirection is served, FastAPI dispatches an async background task to parse User-Agents, referrers, and IPs, writing click records without delaying the user redirect.',
    badge: 'ASYNC_TRACKING',
  },
];

export default function Architecture() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="architecture" className="py-24 border-t border-border-custom relative bg-black/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-black tracking-widest text-primary uppercase mb-3">System Design</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
            INTERACTIVE <span className="text-primary neon-text">ARCHITECTURE</span>
          </h3>
          <p className="mt-4 text-lg font-medium text-foreground/60">
            Click on each pipeline module below to trace how data routing, caching policies, and asynchronous background tasks work together.
          </p>
        </div>

        {/* Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Steps selector */}
          <div className="lg:col-span-5 space-y-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === activeStep;
              return (
                <button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left p-4 rounded-lg border transition-all duration-300 flex items-center justify-between ${
                    isActive
                      ? 'border-primary bg-primary/10 shadow-[0_0_15px_rgba(255,0,60,0.25)]'
                      : 'border-border-custom bg-surface/50 hover:bg-surface/85 hover:border-primary/40'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-2 rounded ${isActive ? 'bg-primary text-white' : 'bg-black/55 text-foreground/50'}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white uppercase">{step.title}</p>
                      <p className="text-xs font-semibold text-foreground/45">{step.subtitle}</p>
                    </div>
                  </div>
                  <ArrowRight className={`h-4 w-4 text-primary transition-transform ${isActive ? 'translate-x-0' : '-translate-x-2 opacity-0'}`} />
                </button>
              );
            })}
          </div>

          {/* Details visual panel */}
          <div className="lg:col-span-7">
            <div className="relative p-6 sm:p-8 rounded-xl border border-primary/20 bg-surface/30 glass min-h-[350px] flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 bg-primary/10 text-primary border-b border-l border-primary/20 px-3 py-1 font-mono text-[9px] font-black uppercase tracking-widest">
                {steps[activeStep].badge}
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-primary/15 border border-primary/30 rounded-lg text-primary">
                    {(() => {
                      const Icon = steps[activeStep].icon;
                      return <Icon className="h-8 w-8 animate-pulse" />;
                    })()}
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-white uppercase tracking-tight">
                      {steps[activeStep].title.split('. ')[1]}
                    </h4>
                    <p className="text-sm font-bold text-primary">{steps[activeStep].subtitle}</p>
                  </div>
                </div>

                <p className="text-base text-foreground/70 font-medium leading-relaxed">
                  {steps[activeStep].description}
                </p>
              </div>

              {/* Graphical illustration of flow status */}
              <div className="mt-8 border-t border-border-custom/50 pt-6">
                <p className="text-[10px] font-mono text-foreground/40 uppercase mb-4 tracking-widest">Active Pipeline Flow</p>
                
                <div className="flex flex-wrap items-center gap-3">
                  {steps.map((s, idx) => {
                    const StepIcon = s.icon;
                    return (
                      <div key={idx} className="flex items-center">
                        <div
                          className={`p-2 rounded border transition-all duration-300 ${
                            idx <= activeStep
                              ? 'border-primary bg-primary/20 text-white shadow-[0_0_10px_rgba(255,0,60,0.3)]'
                              : 'border-border-custom bg-black/60 text-foreground/35'
                          }`}
                        >
                          <StepIcon className="h-4 w-4" />
                        </div>
                        {idx < steps.length - 1 && (
                          <ArrowRight
                            className={`h-4 w-4 ml-3 transition-colors duration-300 ${
                              idx < activeStep ? 'text-primary' : 'text-foreground/20'
                            }`}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
