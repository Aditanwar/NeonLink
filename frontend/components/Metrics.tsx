'use client';

import { Activity, Database, CheckCircle2, ShieldAlert } from 'lucide-react';

const stats = [
  {
    icon: Activity,
    value: '< 2ms',
    label: 'Redirect Latency',
    sublabel: 'Redis hit redirection',
    status: 'OPTIMAL',
    statusColor: 'text-primary',
  },
  {
    icon: Database,
    value: '80%',
    label: 'DB Load Reduction',
    sublabel: 'Bypassed PostgreSQL',
    status: 'ACTIVE',
    statusColor: 'text-green-500',
  },
  {
    icon: CheckCircle2,
    value: '94.2%',
    label: 'Redis Cache Hit Rate',
    sublabel: 'Memory cache coverage',
    status: 'EFFICIENT',
    statusColor: 'text-primary',
  },
  {
    icon: ShieldAlert,
    value: '99.99%',
    label: 'API Service Uptime',
    sublabel: 'Docker health monitored',
    status: 'STABLE',
    statusColor: 'text-green-500',
  },
];

export default function Metrics() {
  return (
    <section id="performance" className="py-24 border-t border-border-custom relative bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,0,60,0.05),transparent_60%)]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-black tracking-widest text-primary uppercase mb-3">Performance Data</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
            BLAZING FAST <span className="text-primary neon-text">BENCHMARKS</span>
          </h3>
          <p className="mt-4 text-lg font-medium text-foreground/60">
            Speed is a feature. NeonLink is optimized for high-throughput scenarios, routing links via memory caches to save database CPU cycles.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="group relative p-8 rounded-xl border border-border-custom bg-surface/30 glass overflow-hidden transition-all duration-300"
              >
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div>
                    {/* Header line with status indicator */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="p-2 rounded border border-border-custom bg-black/55 text-foreground/60">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className={`text-[10px] font-mono font-bold tracking-widest ${stat.statusColor}`}>
                        // {stat.status}
                      </span>
                    </div>

                    {/* Metric Value */}
                    <div className="text-4xl sm:text-5xl font-black tracking-tighter text-white group-hover:text-primary transition-colors duration-300 font-mono mb-2">
                      {stat.value}
                    </div>

                    {/* Metric Label */}
                    <h4 className="text-base font-bold text-white uppercase tracking-tight">
                      {stat.label}
                    </h4>

                    {/* Metric Description */}
                    <p className="text-xs font-semibold text-foreground/40 mt-1">
                      {stat.sublabel}
                    </p>
                  </div>
                  
                  {/* Decorative glowing lines/particles inside */}
                  <div className="mt-8 pt-4 border-t border-border-custom/50 flex items-center justify-between text-[9px] font-mono text-foreground/30">
                    <span>SYS_LATENCY_METRIC</span>
                    <span>0x9F30F</span>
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
