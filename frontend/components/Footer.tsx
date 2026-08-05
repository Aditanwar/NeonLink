'use client';

import Link from 'next/link';
import { Terminal, Cpu } from 'lucide-react';

const technologies = [
  { name: 'FastAPI', type: 'Backend API' },
  { name: 'Redis', type: 'Redirection Cache' },
  { name: 'Postgres', type: 'Core Database' },
  { name: 'Next.js', type: 'Frontend System' },
  { name: 'Docker', type: 'Container Core' },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border-custom bg-black/80 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main layout grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="flex h-8 w-8 items-center justify-center rounded border border-primary/30 bg-surface/50">
                <Terminal className="h-4.5 w-4.5 text-primary" />
              </div>
              <span className="text-lg font-black tracking-tighter text-white uppercase">
                Neon<span className="text-primary neon-text">Link</span>
              </span>
            </Link>
            <p className="text-xs font-semibold text-foreground/45 leading-relaxed max-w-sm">
              NeonLink is a high-performance, developer-first URL shortener designed to demonstrate sub-2ms cache redirect structures and real-time dashboard analytics.
            </p>
          </div>

          {/* Technology Badges */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-2 text-xs font-bold text-white uppercase tracking-wider">
              <Cpu className="h-4 w-4 text-primary" />
              <span>SYSTEM INFRASTRUCTURE</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech, idx) => (
                <div
                  key={idx}
                  className="px-2 py-1 rounded bg-surface border border-border-custom/50 text-[10px] font-mono text-foreground/60 flex items-center space-x-1"
                >
                  <span className="text-white font-bold">{tech.name}</span>
                  <span className="text-foreground/35">|</span>
                  <span className="text-primary/70 font-semibold">{tech.type}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">NETWORK NODE</h4>
            <div className="flex items-center space-x-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 border border-border-custom rounded hover:border-primary/50 text-foreground/60 hover:text-primary transition-colors flex items-center justify-center"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.024A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.293 2.747-1.024 2.747-1.024.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 border border-border-custom rounded hover:border-primary/50 text-foreground/60 hover:text-primary transition-colors flex items-center justify-center"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Copy and standard info */}
        <div className="border-t border-border-custom/40 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-foreground/35">
          <span>&copy; {new Date().getFullYear()} NEONLINK PROTOCOL. ALL RIGHTS RESERVED.</span>
          <span className="uppercase tracking-widest text-primary font-bold">STATUS // SECURE_NODE_1A</span>
        </div>

      </div>
    </footer>
  );
}
