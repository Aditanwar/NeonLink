'use client';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white p-6 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,rgba(255,0,60,0.15),rgba(255,255,255,0))]" />
      
      <div className="relative z-10 text-center space-y-6 max-w-xl">
        <h1 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase">
          Neon<span className="text-primary neon-text">Link</span>
        </h1>
        <p className="text-xs font-mono tracking-widest text-primary uppercase animate-pulse">
          STATUS // PHASE_1_ENVIRONMENT_ACTIVE
        </p>
        <p className="text-sm font-semibold text-foreground/60 leading-relaxed">
          Production-grade URL shortening platform with real-time analytics. 
          Phase 1 Environment Setup & Architecture Design is fully operational.
        </p>
        <div className="pt-4">
          <span className="px-4 py-2 border border-primary/30 rounded bg-primary/5 text-xs font-mono text-primary font-bold">
            SECURE_NODE // LOCALHOST_3000
          </span>
        </div>
      </div>
    </div>
  );
}
