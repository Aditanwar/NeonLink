'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'Why does NeonLink use Redis caching for redirect routing?',
    answer: 'Redirect performance is vital for user experience and link conversions. Redis serves as an in-memory database storing short_code -> original_url mappings. By retrieving mappings directly from memory, NeonLink avoids slower PostgreSQL queries, delivering responses in under 2 milliseconds.',
  },
  {
    question: 'What is the purpose of using FastAPI BackgroundTasks?',
    answer: 'Standard click tracking requires parsing User-Agents, extracting domains, and making writes to SQL. Doing this synchronously blocks the redirection response. FastAPI BackgroundTasks allow us to send a 307 Temporary Redirect immediately back to the user first, while executing the click metrics processing asynchronously in the background.',
  },
  {
    question: 'How does NeonLink handle custom short code slugs?',
    answer: 'When creating a shortened URL, users can specify an optional custom alphanumeric slug. The system validates availability on the database. If available, it reserves the slug. If left blank, it automatically generates a high-entropy 6-character Base62 string.',
  },
  {
    question: 'How do the Docker configurations and volumes work?',
    answer: 'The repository includes a docker-compose setup containing postgres, redis, api, and frontend containers. PostgreSQL is configured with db persistence volumes, and Redis is set up with memory snapshots to ensure data survives container updates/restarts.',
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-24 border-t border-border-custom relative bg-black/40">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-black tracking-widest text-primary uppercase mb-3">Support Core</h2>
          <h3 className="text-3xl sm:text-4xl font-black tracking-tight text-white uppercase">
            TECHNICAL <span className="text-primary neon-text">F.A.Q.</span>
          </h3>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-lg border border-border-custom bg-surface/35 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-bold text-white uppercase text-sm hover:bg-surface/60 transition-colors"
                >
                  <div className="flex items-center space-x-3 pr-4">
                    <HelpCircle className="h-4 w-4 text-primary shrink-0" />
                    <span>{faq.question}</span>
                  </div>
                  <ChevronDown className={`h-4 w-4 text-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Animated collapse block */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-40 border-t border-border-custom/30' : 'max-h-0'
                  }`}
                >
                  <p className="p-5 text-xs font-medium text-foreground/50 leading-relaxed bg-black/30">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
