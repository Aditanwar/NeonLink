import { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DashboardClient from '@/components/DashboardClient';

export const metadata = {
  title: 'NeonLink | Operations Dashboard',
  description: 'Manage shortened URLs and inspect real-time click distributions, referral domains, and browser details.',
};

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow py-8 bg-black/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="text-white text-center py-12 font-mono animate-pulse">Loading dashboard interface...</div>}>
            <DashboardClient />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
