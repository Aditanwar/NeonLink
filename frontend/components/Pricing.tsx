'use client';

import { Check, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

const tiers = [
  {
    name: 'Free core',
    price: '$0',
    frequency: 'forever',
    description: 'Basic shortening and redirection routing for side projects.',
    features: [
      '1,000 links / month limit',
      'Auto-generated slugs',
      'Standard redirect router',
      '7-day analytics retention',
      'Community support channels',
    ],
    buttonText: 'GET STARTED',
    buttonLink: '/dashboard',
    popular: false,
  },
  {
    name: 'Pro node',
    price: '$29',
    frequency: 'monthly',
    description: 'High priority cache routing and custom branded domains.',
    features: [
      'Unlimited shortened links',
      'Custom alias support (slugs)',
      'Pre-warmed Redis cache routes',
      '90-day analytics retention',
      'Device & Referrer aggregation',
      'Priority email support SLA',
    ],
    buttonText: 'UPGRADE TO PRO',
    buttonLink: '/dashboard',
    popular: true,
  },
  {
    name: 'Enterprise core',
    price: 'Custom',
    frequency: 'contract',
    description: 'Ultra-low latency cluster for enterprise volume.',
    features: [
      'Multi-region Redis caching replicas',
      'Dedicated PostgreSQL databases',
      'Custom branded domains',
      'Raw analytics streams API',
      '99.999% Service-level agreement',
      'Dedicated solution engineer',
    ],
    buttonText: 'TALK TO SYSTEM',
    buttonLink: 'mailto:enterprise@neonlink.io',
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 border-t border-border-custom relative bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,0,60,0.03),transparent_50%)]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-black tracking-widest text-primary uppercase mb-3">Upgrade Path</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
            STABLE & PREDICTABLE <span className="text-primary neon-text">PRICING</span>
          </h3>
          <p className="mt-4 text-lg font-medium text-foreground/60">
            Scale your links without scaling your bills. Choose the tier that matches your system throughput needs.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={`relative flex flex-col justify-between p-8 rounded-2xl border transition-all duration-300 ${
                tier.popular
                  ? 'border-primary bg-primary/5 shadow-[0_0_25px_rgba(255,0,60,0.15)] md:scale-105 z-10'
                  : 'border-border-custom bg-surface/40 hover:border-primary/30'
              }`}
            >
              {/* Popular Tag */}
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                  <ShieldCheck className="h-3 w-3" />
                  RECOMMENDED
                </div>
              )}

              {/* Top part */}
              <div>
                <h4 className="text-sm font-black uppercase text-foreground/45 tracking-widest mb-1">{tier.name}</h4>
                <div className="flex items-baseline mb-4">
                  <span className="text-4xl sm:text-5xl font-black text-white">{tier.price}</span>
                  <span className="text-xs font-mono text-foreground/40 ml-2">/ {tier.frequency}</span>
                </div>
                <p className="text-sm font-semibold text-foreground/60 leading-relaxed mb-6">{tier.description}</p>
                
                {/* Features List */}
                <ul className="space-y-3 pt-6 border-t border-border-custom/50 mb-8">
                  {tier.features.map((feat, fidx) => (
                    <li key={fidx} className="flex items-start text-xs font-medium text-foreground/75">
                      <Check className="h-4 w-4 text-primary mr-2.5 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Button */}
              <Link
                href={tier.buttonLink}
                className={`w-full py-3 rounded-md text-xs font-black uppercase tracking-wider text-center transition-all duration-300 ${
                  tier.popular
                    ? 'bg-primary hover:bg-secondary text-white shadow-[0_0_20px_rgba(255,0,60,0.5)] active:scale-95'
                    : 'bg-surface hover:bg-surface/80 border border-border-custom hover:border-primary/50 text-white'
                }`}
              >
                {tier.buttonText}
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
