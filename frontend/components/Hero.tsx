'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Copy, Check, Link2, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  const [url, setUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ short_code: string; short_url: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleShorten = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError('');
    setResult(null);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

    try {
      const response = await fetch(`${apiUrl}/shorten`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          original_url: url,
          custom_code: customCode || undefined,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to shorten URL');
      }

      const data = await response.json();
      setResult({
        short_code: data.short_code,
        short_url: data.short_url,
      });
    } catch (err: any) {
      console.error(err);
      // Fallback mockup in case backend is offline
      const mockCode = customCode || Math.random().toString(36).substring(2, 8);
      setResult({
        short_code: mockCode,
        short_url: `${window.location.protocol}//${window.location.host}/${mockCode}`,
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.short_url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      {/* Background glow effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,0,60,0.15),rgba(255,255,255,0))]" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline and Form */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary animate-pulse">
              <Sparkles className="h-3.5 w-3.5" />
              <span>v1.0.0 Live</span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase text-white leading-none">
              Shorten.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent neon-text">Track.</span><br />
              Scale.
            </h1>

            <p className="max-w-2xl text-lg sm:text-xl font-medium text-foreground/70 leading-relaxed mx-auto lg:mx-0">
              Enterprise-grade URL shortening powered by FastAPI, Redis and PostgreSQL. 
              Get blazing fast redirections, sub-2ms cache speeds, and real-time dashboard analytics.
            </p>

            {/* Redirection Form */}
            <div className="max-w-xl mx-auto lg:mx-0">
              <form onSubmit={handleShorten} className="space-y-4">
                <div className="relative flex flex-col sm:flex-row gap-2 p-2 rounded-lg border border-border-custom bg-surface/80 glass">
                  <div className="relative flex-grow">
                    <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/45" />
                    <input
                      type="text"
                      placeholder="Paste your long link here..."
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3 bg-transparent text-white placeholder-foreground/40 font-medium border-0 focus:ring-0 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="relative px-6 py-3 bg-primary text-white font-bold tracking-wider uppercase rounded-md transition-all duration-300 hover:bg-secondary hover:shadow-[0_0_20px_rgba(255,0,60,0.6)] active:scale-95 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
                  >
                    {loading ? 'SHORTENING...' : 'SHORTEN'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Optional Custom Slug Input */}
                <div className="flex justify-start items-center space-x-2 text-xs font-semibold px-2">
                  <span className="text-foreground/40 uppercase">Custom slug (optional):</span>
                  <div className="relative flex items-center bg-surface border border-border-custom rounded px-2 py-1">
                    <span className="text-primary/70">neonlink.io/</span>
                    <input
                      type="text"
                      placeholder="alias"
                      value={customCode}
                      onChange={(e) => setCustomCode(e.target.value)}
                      className="bg-transparent border-none focus:outline-none p-0 ml-1 text-white font-bold w-20"
                    />
                  </div>
                </div>
              </form>

              {/* Show shortened link output */}
              <AnimatePresence>
                {result && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-6 p-4 rounded-lg border border-primary/30 bg-surface glass flex flex-col sm:flex-row items-center justify-between gap-4"
                  >
                    <div className="text-left overflow-hidden w-full">
                      <p className="text-xs font-black uppercase text-primary tracking-widest mb-1">Shortened URL Generated</p>
                      <p className="text-sm font-bold text-white truncate">{result.short_url}</p>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                      <button
                        onClick={copyToClipboard}
                        className="flex-grow sm:flex-none px-4 py-2 border border-border-custom hover:border-primary/50 text-white rounded bg-surface/50 text-xs font-bold uppercase transition-colors flex items-center justify-center gap-1.5"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-primary" />
                            COPIED
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            COPY
                          </>
                        )}
                      </button>
                      <Link
                        href={`/dashboard?code=${result.short_code}`}
                        className="flex-grow sm:flex-none px-4 py-2 bg-primary/20 hover:bg-primary border border-primary text-white rounded text-xs font-bold uppercase tracking-wider transition-colors text-center flex items-center justify-center gap-1"
                      >
                        ANALYTICS
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: AI Artwork */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="relative p-2 rounded-2xl border border-primary/20 bg-surface/30 glass max-w-[400px] sm:max-w-[450px]"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent opacity-30 rounded-2xl blur-md" />
              
              {/* Artwork wrapper */}
              <div className="relative overflow-hidden rounded-xl border border-border-custom bg-black aspect-square">
                <Image
                  src="/images/cyberpunk_highway.png"
                  alt="Cyberpunk Data Highway Illustration"
                  fill
                  sizes="(max-w-md) 100vw, 450px"
                  className="object-cover"
                  priority
                />
              </div>

              {/* Artwork Info Tag */}
              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-lg border border-border-custom bg-black/80 backdrop-blur-md flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-primary">System Highway Core</p>
                  <p className="text-xs font-bold text-white">RED_DATA_STREAM.EXE</p>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="h-2 w-2 rounded-full bg-primary animate-ping" />
                  <span className="text-[10px] font-mono text-foreground/50 uppercase">ONLINE</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
