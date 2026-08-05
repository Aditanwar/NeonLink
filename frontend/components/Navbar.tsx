'use client';

import Link from 'next/link';
import { Terminal, Activity } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-custom glass">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-primary/30 bg-surface/50 transition-all duration-300 group-hover:border-primary/80 group-hover:shadow-[0_0_15px_rgba(255,0,60,0.4)]">
            <Terminal className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
            <div className="absolute -inset-0.5 rounded-lg bg-primary/20 opacity-0 blur-sm group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="text-xl font-black tracking-tighter text-white uppercase">
            Neon<span className="text-primary neon-text">Link</span>
          </span>
        </Link>

        {/* Navigation links */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold tracking-wide text-foreground/75">
          <Link href="#features" className="hover:text-primary transition-colors">FEATURES</Link>
          <Link href="#performance" className="hover:text-primary transition-colors">PERFORMANCE</Link>
          <Link href="#architecture" className="hover:text-primary transition-colors">ARCHITECTURE</Link>
          <Link href="#pricing" className="hover:text-primary transition-colors">PRICING</Link>
        </nav>

        {/* CTA Buttons */}
        <div className="flex items-center space-x-4">
          <Link
            href="/dashboard"
            className="relative inline-flex items-center justify-center px-4 py-2 text-sm font-bold tracking-wider text-white uppercase rounded-md border border-primary bg-primary/10 transition-all duration-300 hover:bg-primary hover:shadow-[0_0_20px_rgba(255,0,60,0.5)] active:scale-95"
          >
            <Activity className="mr-2 h-4 w-4 animate-pulse" />
            Dashboard
          </Link>
        </div>
      </div>
    </header>
  );
}
