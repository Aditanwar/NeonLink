'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip,
  BarChart, Bar, Cell
} from 'recharts';
import { 
  Search, Copy, Check, ExternalLink, Link2, Plus, 
  BarChart3, Globe, Laptop, Compass, Calendar, ArrowUpRight
} from 'lucide-react';

// Configuration interface
interface ClickStat {
  date: string;
  clicks: number;
}
interface DeviceStat {
  device: string;
  clicks: number;
}
interface ReferrerStat {
  referrer: string;
  clicks: number;
}
interface CountryStat {
  country: string;
  clicks: number;
}
interface URLItem {
  id: number;
  original_url: string;
  short_code: string;
  short_url: string;
  click_count: number;
  created_at: string;
}

const COLORS = ['#FF003C', '#FF1744', '#FF4D6D', '#FF85A1', '#FFB3C6'];

// Rich mock data to pre-populate dashboard visually
const MOCK_URLS: URLItem[] = [
  {
    id: 1,
    original_url: 'https://github.com/fastapi/fastapi',
    short_code: 'fastapi-core',
    short_url: 'http://127.0.0.1:8000/fastapi-core',
    click_count: 730,
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 2,
    original_url: 'https://news.ycombinator.com',
    short_code: 'hn-tech',
    short_url: 'http://127.0.0.1:8000/hn-tech',
    click_count: 1420,
    created_at: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 3,
    original_url: 'https://tailwindcss.com/docs',
    short_code: 'tailwind-v4',
    short_url: 'http://127.0.0.1:8000/tailwind-v4',
    click_count: 310,
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  }
];

const MOCK_ANALYTICS: Record<string, {
  total_clicks: number;
  clicks_over_time: ClickStat[];
  clicks_by_device: DeviceStat[];
  clicks_by_referrer: ReferrerStat[];
  clicks_by_country: CountryStat[];
}> = {
  'fastapi-core': {
    total_clicks: 730,
    clicks_over_time: [
      { date: '06-07', clicks: 65 },
      { date: '06-08', clicks: 95 },
      { date: '06-09', clicks: 80 },
      { date: '06-10', clicks: 120 },
      { date: '06-11', clicks: 105 },
      { date: '06-12', clicks: 145 },
      { date: '06-13', clicks: 120 },
    ],
    clicks_by_device: [
      { device: 'Desktop', clicks: 510 },
      { device: 'Mobile', clicks: 185 },
      { device: 'Tablet', clicks: 35 },
    ],
    clicks_by_referrer: [
      { referrer: 'GitHub', clicks: 390 },
      { referrer: 'Google', clicks: 180 },
      { referrer: 'Direct', clicks: 110 },
      { referrer: 'Twitter', clicks: 50 },
    ],
    clicks_by_country: [
      { country: 'United States', clicks: 310 },
      { country: 'Germany', clicks: 150 },
      { country: 'India', clicks: 120 },
      { country: 'Japan', clicks: 90 },
      { country: 'United Kingdom', clicks: 60 },
    ]
  },
  'hn-tech': {
    total_clicks: 1420,
    clicks_over_time: [
      { date: '06-07', clicks: 180 },
      { date: '06-08', clicks: 210 },
      { date: '06-09', clicks: 160 },
      { date: '06-10', clicks: 230 },
      { date: '06-11', clicks: 190 },
      { date: '06-12', clicks: 250 },
      { date: '06-13', clicks: 200 },
    ],
    clicks_by_device: [
      { device: 'Desktop', clicks: 1120 },
      { device: 'Mobile', clicks: 240 },
      { device: 'Tablet', clicks: 60 },
    ],
    clicks_by_referrer: [
      { referrer: 'Direct', clicks: 750 },
      { referrer: 'Google', clicks: 380 },
      { referrer: 'Twitter', clicks: 190 },
      { referrer: 'GitHub', clicks: 100 },
    ],
    clicks_by_country: [
      { country: 'United States', clicks: 650 },
      { country: 'Canada', clicks: 280 },
      { country: 'United Kingdom', clicks: 210 },
      { country: 'Australia', clicks: 180 },
      { country: 'France', clicks: 100 },
    ]
  },
  'tailwind-v4': {
    total_clicks: 310,
    clicks_over_time: [
      { date: '06-07', clicks: 25 },
      { date: '06-08', clicks: 35 },
      { date: '06-09', clicks: 40 },
      { date: '06-10', clicks: 55 },
      { date: '06-11', clicks: 45 },
      { date: '06-12', clicks: 60 },
      { date: '06-13', clicks: 50 },
    ],
    clicks_by_device: [
      { device: 'Desktop', clicks: 180 },
      { device: 'Mobile', clicks: 110 },
      { device: 'Tablet', clicks: 20 },
    ],
    clicks_by_referrer: [
      { referrer: 'Google', clicks: 130 },
      { referrer: 'Direct', clicks: 80 },
      { referrer: 'Twitter', clicks: 60 },
      { referrer: 'GitHub', clicks: 40 },
    ],
    clicks_by_country: [
      { country: 'United States', clicks: 120 },
      { country: 'India', clicks: 70 },
      { country: 'Germany', clicks: 50 },
      { country: 'Canada', clicks: 40 },
      { country: 'Japan', clicks: 30 },
    ]
  }
};

export default function DashboardClient() {
  const searchParams = useSearchParams();
  const initialCode = searchParams.get('code');

  const [mounted, setMounted] = useState(false);
  const [urls, setUrls] = useState<URLItem[]>(MOCK_URLS);
  const [selectedUrl, setSelectedUrl] = useState<URLItem | null>(null);
  const [search, setSearch] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [customCodeInput, setCustomCodeInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Active Selected Analytics
  const [analytics, setAnalytics] = useState<{
    total_clicks: number;
    clicks_over_time: ClickStat[];
    clicks_by_device: DeviceStat[];
    clicks_by_referrer: ReferrerStat[];
    clicks_by_country: CountryStat[];
  } | null>(null);

  // Mounting checklist
  useEffect(() => {
    setMounted(true);
    // Auto-select starting url if passed via query params, or default to first
    if (urls.length > 0) {
      const target = urls.find(u => u.short_code === initialCode) || urls[0];
      setSelectedUrl(target);
    }
  }, []);

  // Sync analytics whenever selected URL changes
  useEffect(() => {
    if (!selectedUrl) return;
    fetchAnalytics(selectedUrl.short_code);
  }, [selectedUrl]);

  const fetchAnalytics = async (shortCode: string) => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
    try {
      const response = await fetch(`${apiUrl}/analytics/${shortCode}`);
      if (!response.ok) throw new Error();
      const data = await response.json();
      setAnalytics(data);
    } catch {
      // Fallback to rich mockup data if offline or unavailable
      const mock = MOCK_ANALYTICS[shortCode] || {
        total_clicks: selectedUrl?.click_count || 0,
        clicks_over_time: [
          { date: 'Jun 11', clicks: 5 },
          { date: 'Jun 12', clicks: 12 },
          { date: 'Jun 13', clicks: 18 },
        ],
        clicks_by_device: [
          { device: 'Desktop', clicks: 10 },
          { device: 'Mobile', clicks: 20 },
        ],
        clicks_by_referrer: [
          { referrer: 'Direct', clicks: 15 },
          { referrer: 'Google', clicks: 15 },
        ],
        clicks_by_country: [
          { country: 'United States', clicks: 15 },
          { country: 'Germany', clicks: 15 },
        ]
      };
      setAnalytics(mock);
    }
  };

  const handleShorten = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput) return;

    setLoading(true);
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

    try {
      const response = await fetch(`${apiUrl}/shorten`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          original_url: urlInput,
          custom_code: customCodeInput || undefined,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        alert(err.detail || 'Failed to create short URL');
        return;
      }

      const data: URLItem = await response.json();
      setUrls(prev => [data, ...prev]);
      setSelectedUrl(data);
      setUrlInput('');
      setCustomCodeInput('');
    } catch {
      // Mock creation fallback
      const mockCode = customCodeInput || Math.random().toString(36).substring(2, 8);
      const mockShortUrl = `${window.location.protocol}//${window.location.host}/${mockCode}`;
      const mockItem: URLItem = {
        id: Date.now(),
        original_url: urlInput,
        short_code: mockCode,
        short_url: mockShortUrl,
        click_count: 0,
        created_at: new Date().toISOString(),
      };
      
      setUrls(prev => [mockItem, ...prev]);
      setSelectedUrl(mockItem);
      setUrlInput('');
      setCustomCodeInput('');
    } finally {
      setLoading(false);
    }
  };

  const copyLink = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(text);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Filter urls
  const filteredUrls = urls.filter(
    u => 
      u.original_url.toLowerCase().includes(search.toLowerCase()) || 
      u.short_code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start min-h-[600px] text-white">
      
      {/* LEFT COLUMN: URL Control Panel & Listing */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Creator Card */}
        <div className="p-5 rounded-xl border border-border-custom bg-surface/50 glass">
          <h2 className="text-xs font-black uppercase text-primary tracking-widest mb-4 flex items-center gap-1.5">
            <Plus className="h-4 w-4" /> Create Link
          </h2>
          <form onSubmit={handleShorten} className="space-y-4">
            <div className="relative">
              <Link2 className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/45" />
              <input
                type="text"
                placeholder="Destination URL..."
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                required
                className="w-full pl-9 pr-3 py-2 text-sm bg-black/60 rounded border border-border-custom focus:outline-none focus:border-primary text-white font-medium"
              />
            </div>

            <div className="flex items-center gap-2 bg-black/40 border border-border-custom/50 rounded px-2.5 py-1.5 text-xs text-foreground/50">
              <span className="font-bold text-primary/70">neonlink.io/</span>
              <input
                type="text"
                placeholder="custom-slug"
                value={customCodeInput}
                onChange={(e) => setCustomCodeInput(e.target.value)}
                className="bg-transparent border-none focus:outline-none p-0 text-white font-bold flex-grow text-xs placeholder-foreground/30"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-primary hover:bg-secondary text-white font-bold text-xs uppercase tracking-wider rounded transition-all duration-300 active:scale-95 disabled:opacity-50"
            >
              {loading ? 'SHORTENING...' : 'SHORTEN LINK'}
            </button>
          </form>
        </div>

        {/* Search & Listing */}
        <div className="p-5 rounded-xl border border-border-custom bg-surface/50 glass space-y-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/45" />
            <input
              type="text"
              placeholder="Search active codes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-black/60 rounded border border-border-custom focus:outline-none focus:border-primary text-white"
            />
          </div>

          <div className="space-y-2.5 max-h-[350px] overflow-y-auto pr-1">
            {filteredUrls.map((item) => {
              const isSelected = selectedUrl?.short_code === item.short_code;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedUrl(item)}
                  className={`w-full text-left p-3.5 rounded border transition-all duration-200 block ${
                    isSelected
                      ? 'border-primary bg-primary/5 shadow-[0_0_12px_rgba(255,0,60,0.15)]'
                      : 'border-border-custom/50 bg-black/35 hover:bg-black/65 hover:border-primary/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-white uppercase truncate">
                      /{item.short_code}
                    </span>
                    <span className="text-[10px] font-mono font-bold bg-primary/10 border border-primary/20 text-primary px-1.5 py-0.5 rounded">
                      {item.click_count} CLICKS
                    </span>
                  </div>
                  <p className="text-xs text-foreground/40 font-semibold truncate mt-1">
                    {item.original_url}
                  </p>
                </button>
              );
            })}

            {filteredUrls.length === 0 && (
              <p className="text-center py-6 text-xs text-foreground/30 font-bold uppercase">No links found</p>
            )}
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: Interactive Charts & Core Metrics */}
      <div className="lg:col-span-8 space-y-6">
        
        {selectedUrl ? (
          <>
            {/* Header info bar */}
            <div className="p-6 rounded-xl border border-border-custom bg-surface/50 glass flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black text-white tracking-tight uppercase">
                    /{selectedUrl.short_code}
                  </h1>
                  <a 
                    href={selectedUrl.original_url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded bg-black/40 border border-border-custom text-foreground/50 hover:text-primary transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <p className="text-xs font-semibold text-foreground/50 truncate max-w-md mt-1">
                  Original: {selectedUrl.original_url}
                </p>
              </div>

              <div className="flex gap-2 w-full md:w-auto">
                <button
                  onClick={() => copyLink(selectedUrl.short_url)}
                  className="flex-grow md:flex-none px-4 py-2 border border-border-custom hover:border-primary/50 text-white rounded bg-surface/60 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
                >
                  {copiedCode === selectedUrl.short_url ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-primary animate-bounce" />
                      COPIED
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      COPY SHORT LINK
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Core Metrics Ribbon */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl border border-border-custom bg-surface/50 glass">
                <div className="flex items-center justify-between text-[10px] font-mono text-foreground/45 uppercase tracking-wider mb-2">
                  <span>TOTAL CLICKS</span>
                  <BarChart3 className="h-3.5 w-3.5 text-primary" />
                </div>
                <p className="text-2xl font-black text-white">{analytics?.total_clicks || selectedUrl.click_count}</p>
                <span className="text-[9px] font-mono text-green-500 font-bold">// REAL-TIME</span>
              </div>

              <div className="p-4 rounded-xl border border-border-custom bg-surface/50 glass">
                <div className="flex items-center justify-between text-[10px] font-mono text-foreground/45 uppercase tracking-wider mb-2">
                  <span>TOP DEVICE</span>
                  <Laptop className="h-3.5 w-3.5 text-primary" />
                </div>
                <p className="text-2xl font-black text-white uppercase">
                  {analytics?.clicks_by_device?.[0]?.device || 'Desktop'}
                </p>
                <span className="text-[9px] font-mono text-foreground/35 uppercase">
                  {analytics?.clicks_by_device?.[0] ? `${Math.round((analytics.clicks_by_device[0].clicks / (analytics.total_clicks || 1)) * 100)}% share` : '0%'}
                </span>
              </div>

              <div className="p-4 rounded-xl border border-border-custom bg-surface/50 glass">
                <div className="flex items-center justify-between text-[10px] font-mono text-foreground/45 uppercase tracking-wider mb-2">
                  <span>TOP REFERRER</span>
                  <Compass className="h-3.5 w-3.5 text-primary" />
                </div>
                <p className="text-2xl font-black text-white uppercase truncate">
                  {analytics?.clicks_by_referrer?.[0]?.referrer || 'Direct'}
                </p>
                <span className="text-[9px] font-mono text-foreground/35 uppercase">
                  {analytics?.clicks_by_referrer?.[0]?.clicks || 0} hits
                </span>
              </div>

              <div className="p-4 rounded-xl border border-border-custom bg-surface/50 glass">
                <div className="flex items-center justify-between text-[10px] font-mono text-foreground/45 uppercase tracking-wider mb-2">
                  <span>TOP COUNTRY</span>
                  <Globe className="h-3.5 w-3.5 text-primary" />
                </div>
                <p className="text-2xl font-black text-white uppercase truncate">
                  {analytics?.clicks_by_country?.[0]?.country || 'Unknown'}
                </p>
                <span className="text-[9px] font-mono text-foreground/35 uppercase">
                  {analytics?.clicks_by_country?.[0]?.clicks || 0} hits
                </span>
              </div>
            </div>

            {/* Click Activity Graph (Area Chart) */}
            <div className="p-6 rounded-xl border border-border-custom bg-surface/50 glass">
              <h3 className="text-xs font-black uppercase text-white tracking-widest mb-6 flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-primary" /> CLICK ACTIVITY PROGRESSION
              </h3>

              <div className="h-60 w-full font-mono text-[10px]">
                {mounted && analytics && analytics.clicks_over_time ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={analytics.clicks_over_time} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="dashboardClicks" x1="0" y1="0" x2="0" y2="1">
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
                      <Area type="monotone" dataKey="clicks" stroke="#FF003C" strokeWidth={2.5} fillOpacity={1} fill="url(#dashboardClicks)" />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-foreground/30 font-bold uppercase">
                    Waiting for visualization stream...
                  </div>
                )}
              </div>
            </div>

            {/* Referrer & Device grid distributions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Referrers */}
              <div className="p-5 rounded-xl border border-border-custom bg-surface/50 glass space-y-4">
                <h3 className="text-xs font-black uppercase text-white tracking-widest">Traffic Referrers</h3>
                
                <div className="h-48 w-full font-mono text-[9px]">
                  {mounted && analytics && analytics.clicks_by_referrer && analytics.clicks_by_referrer.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={analytics.clicks_by_referrer} layout="vertical" margin={{ left: -10, right: 10 }}>
                        <XAxis type="number" stroke="rgba(255, 255, 255, 0.2)" />
                        <YAxis dataKey="referrer" type="category" stroke="rgba(255, 255, 255, 0.2)" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0D0D0D',
                            borderColor: 'rgba(255, 0, 60, 0.3)',
                            color: '#fff',
                          }}
                        />
                        <Bar dataKey="clicks" radius={[0, 4, 4, 0]}>
                          {analytics.clicks_by_referrer.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-foreground/30">No referrer data</div>
                  )}
                </div>
              </div>

              {/* Devices & Countries list */}
              <div className="p-5 rounded-xl border border-border-custom bg-surface/50 glass space-y-4">
                <h3 className="text-xs font-black uppercase text-white tracking-widest">Geographic Distribution</h3>
                
                <div className="space-y-3 max-h-[190px] overflow-y-auto pr-1">
                  {analytics && analytics.clicks_by_country && analytics.clicks_by_country.length > 0 ? (
                    analytics.clicks_by_country.map((item, idx) => {
                      const percentage = Math.round((item.clicks / (analytics.total_clicks || 1)) * 100);
                      return (
                        <div key={idx} className="space-y-1">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-white uppercase">{item.country}</span>
                            <span className="text-primary font-mono">{item.clicks} ({percentage}%)</span>
                          </div>
                          <div className="h-1.5 w-full bg-black/70 rounded overflow-hidden">
                            <div 
                              className="h-full bg-primary" 
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-center text-xs text-foreground/30 py-6 uppercase font-bold">No geography logs</p>
                  )}
                </div>
              </div>

            </div>
          </>
        ) : (
          <div className="h-[400px] rounded-xl border border-border-custom bg-surface/50 glass flex items-center justify-center text-center p-6">
            <div>
              <BarChart3 className="h-12 w-12 text-primary/35 mx-auto mb-4 animate-pulse" />
              <p className="text-base font-bold text-white uppercase tracking-wider">SELECT A SYSTEM LINK</p>
              <p className="text-xs text-foreground/45 max-w-xs mx-auto mt-2">
                Click on one of the active links from the left panel to inspect detailed performance metrics.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
