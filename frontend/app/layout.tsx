import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NeonLink | Production-Grade URL Shortener & Real-Time Analytics",
  description: "Enterprise-grade URL shortening powered by FastAPI, Redis and PostgreSQL. Cyberpunk performance, sub-2ms redirect latency, and advanced analytics tracking.",
  keywords: ["URL Shortener", "FastAPI", "Next.js", "Analytics", "Redis", "Cyberpunk", "Phonk", "Docker"],
  authors: [{ name: "NeonLink Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased selection:bg-primary selection:text-white">
      <body className="min-h-full bg-background text-foreground relative cyber-grid">
        {/* Futuristic scanline filters */}
        <div className="scanline-overlay" />
        <div className="scanline-line" />
        
        {/* Glow ambient lights */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-[20%] right-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

        <div className="relative z-10 flex min-h-screen flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}

