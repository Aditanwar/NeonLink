'use client';

import { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Sparkles, ArrowRight, BarChart, Globe, Laptop } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const clickData = [
  { date: 'Jun 07', clicks: 240 },
  { date: 'Jun 08', clicks: 360 },
  { date: 'Jun 09', clicks: 180 },
  { date: 'Jun 10', clicks: 490 },
  { date: 'Jun 11', clicks: 680 },
  { date: 'Jun 12', clicks: 520 },
  { date: 'Jun 13', clicks: 840 },
];

const referrers = [
  { name: 'GitHub', share: '42.5%', clicks: 357, color: 'bg-primary' },
  { name: 'Google Search', share: '28.1%', clicks: 236, color: 'bg-white' },
  { name: 'Direct traffic', share: '15.2%', clicks: 128, color: 'bg-accent' },
  { name: 'Twitter / X', share: '14.2%', clicks: 119, color: 'bg-secondary' },
];

export default function AnalyticsPreview() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="py-24 border-t border-border-custom relative bg-black/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Text and Mock Chart */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="text-xs font-black tracking-widest text-primary uppercase mb-3">Live Reporting</h2>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
                REAL-TIME <span className="text-primary neon-text">ANALYTICS</span> ENGINE
              </h3>
              <p className="mt-4 text-base font-medium text-foreground/60 leading-relaxed">
                Monitor client redirects as they occur. Breakdown incoming traffic by origin referrer (like GitHub, Twitter, or Google), identify dominant device categories, and study geo-distribution profiles.
              </p>
            </div>

            {/* Glowing Analytics Panel */}
            <div className="p-6 rounded-xl border border-border-custom bg-surface/50 glass">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-border-custom/40">
                <div className="flex items-center space-x-2">
                  <BarChart className="h-5 w-5 text-primary" />
                  <span className="text-sm font-bold text-white uppercase tracking-wider">REDIRECT VISITS (LAST 7 DAYS)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-mono text-foreground/40 uppercase">LIVE RECORDING</span>
                </div>
              </div>

              {/* Chart container */}
              <div className="h-48 w-full font-mono text-[10px]">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={clickData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#FF003C" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#FF003C" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="date" stroke="rgba(255, 255, 255, 0.2)" />
                      <YAxis stroke="rgba(255, 255, 255, 0.2)" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0D0D0D',
                          borderColor: 'rgba(255, 0, 60, 0.3)',
                          color: '#fff',
                        }}
                      />
                      <Area type="monotone" dataKey="clicks" stroke="#FF003C" strokeWidth={2} fillOpacity={1} fill="url(#colorClicks)" />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-foreground/35">
                    Syncing graphs...
                  </div>
                )}
              </div>
              
              {/* Traffic sources grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border-custom/40">
                {referrers.map((ref, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center space-x-1.5">
                      <div className={`h-2.5 w-2.5 rounded-full ${ref.color}`} />
                      <span className="text-xs font-bold text-white truncate">{ref.name}</span>
                    </div>
                    <p className="text-lg font-black text-white">{ref.clicks}</p>
                    <p className="text-[10px] font-mono text-foreground/45 uppercase">{ref.share}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: AI Artwork & Info */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <div className="relative p-2 rounded-2xl border border-primary/20 bg-surface/30 glass max-w-[400px] mx-auto lg:mx-0">
              <div className="absolute -inset-1 bg-gradient-to-r from-accent to-primary opacity-20 rounded-2xl blur-md" />
              
              {/* Image Frame */}
              <div className="relative overflow-hidden rounded-xl border border-border-custom bg-black aspect-[4/3]">
                <Image
                  src="/images/analytics_dashboard.png"
                  alt="Futuristic Space Dashboard Illustration"
                  fill
                  sizes="(max-w-md) 100vw, 400px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Quick summary of dashboard navigation */}
            <div className="max-w-[400px] mx-auto lg:mx-0 p-5 rounded-lg border border-border-custom bg-surface/60">
              <h4 className="text-sm font-black uppercase text-white tracking-wider mb-2">EXPLORE FULL REPORTING</h4>
              <p className="text-xs font-medium text-foreground/50 leading-relaxed mb-4">
                Analyze complete metrics for device models (PC, Smartphone, Tablet), web browsers, and precise daily tracking indexes inside the dashboard client.
              </p>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-between w-full p-2 rounded bg-primary/10 border border-primary/45 hover:bg-primary text-xs font-bold text-white uppercase tracking-wider transition-all duration-300"
              >
                <span>OPEN DASHBOARD WRAPPER</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
