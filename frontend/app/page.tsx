import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Metrics from '@/components/Metrics';
import Architecture from '@/components/Architecture';
import AnalyticsPreview from '@/components/AnalyticsPreview';
import Pricing from '@/components/Pricing';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Features />
        <Metrics />
        <Architecture />
        <AnalyticsPreview />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
