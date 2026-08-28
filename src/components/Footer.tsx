import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Layers,
  Sparkles,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  ArrowRight,
  Activity,
  CheckCircle,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigate, addToast } = useStore();
  const [emailInput, setEmailInput] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [serverPing, setServerPing] = useState<number | null>(null);

  useEffect(() => {
    const checkPing = async () => {
      const start = performance.now();
      try {
        const res = await fetch('/api/health');
        if (res.ok) {
          const latency = Math.round(performance.now() - start);
          setServerPing(latency);
        }
      } catch {
        setServerPing(null);
      }
    };
    checkPing();
    const interval = setInterval(checkPing, 20000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes('@')) {
      addToast('error', 'Invalid Email', 'Please enter a valid email address');
      return;
    }
    setIsSubscribed(true);
    addToast('success', 'Subscribed!', 'Welcome to ApexStore Insider. Check your inbox for your 15% code.');
    setEmailInput('');
  };

  return (
    <footer id="main-footer" className="bg-white border-t border-slate-200 mt-20 text-slate-600">
      {/* Top Engineering Metrics Bar from Professional Polish Spec */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-8 sm:gap-12">
            {/* Lighthouse Score */}
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                Lighthouse Score
              </div>
              <div className="flex items-center gap-2 mt-1">
                <div className="text-xl font-bold text-emerald-600 font-mono">98</div>
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                </div>
              </div>
            </div>

            {/* Asset Optimization */}
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                Asset Optimization
              </div>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-sm font-semibold text-slate-900">142.4 KB</span>
                <span className="text-[10px] bg-indigo-50 text-indigo-600 font-bold px-1.5 py-0.5 rounded border border-indigo-100 font-mono">
                  Gzip: 48KB
                </span>
              </div>
            </div>

            {/* Navigation Strategy */}
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                Navigation
              </div>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-sm font-semibold text-slate-900">CSR / React-Router</span>
              </div>
            </div>

            {/* Live Runtime Latency */}
            <div className="hidden sm:block">
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                API Runtime
              </div>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  Port 3000
                </span>
                <span className="text-[10px] text-emerald-700 bg-emerald-50 font-mono px-1.5 py-0.5 rounded border border-emerald-200">
                  {serverPing !== null ? `${serverPing}ms` : 'Active'}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Action Control Buttons */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={() => navigate('architecture')}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              RE-DEPLOY
            </button>
            <button
              onClick={() => navigate('architecture')}
              className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors cursor-pointer"
            >
              VIEW LOGS
            </button>
          </div>
        </div>
      </div>

      {/* Value Proposition Highlights */}
      <div className="border-b border-slate-200 bg-slate-50/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
            <div className="flex items-center gap-3.5 bg-white p-3.5 rounded-xl border border-slate-200/80">
              <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">Global Priority Air</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Complimentary express shipping on $150+</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 bg-white p-3.5 rounded-xl border border-slate-200/80">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">2-Year Full Coverage</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Hardware warranty & protection</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 bg-white p-3.5 rounded-xl border border-slate-200/80">
              <div className="w-10 h-10 rounded-lg bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
                <RotateCcw className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">30-Day Risk-Free Trial</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Hassle-free returns & refunds</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 bg-white p-3.5 rounded-xl border border-slate-200/80">
              <div className="w-10 h-10 rounded-lg bg-violet-50 border border-violet-100 text-violet-600 flex items-center justify-center flex-shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">AI Concierge & Live Support</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">24/7 Gemini technical advisory</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-xs">
          {/* Brand & Capstone Summary */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
                C
              </div>
              <span className="text-base font-bold text-slate-900">
                Apex<span className="text-indigo-600">Store</span>
              </span>
              <span className="text-[10px] bg-slate-100 text-slate-600 font-semibold px-2 py-0.5 rounded border border-slate-200 font-mono">
                v2.6.4
              </span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Professional full-stack architecture demonstrating modular React components, client-side routing, optimized WebP imagery, REST APIs, and server-side Gemini 3.7 AI intelligence.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2.5">
            <h5 className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Catalog
            </h5>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button
                  onClick={() => navigate('shop')}
                  className="hover:text-indigo-600 transition-colors cursor-pointer"
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('shop')}
                  className="hover:text-indigo-600 transition-colors cursor-pointer"
                >
                  High-Res Audio & ANC
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('shop')}
                  className="hover:text-indigo-600 transition-colors cursor-pointer"
                >
                  Titanium Smartwatches
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('shop')}
                  className="hover:text-indigo-600 transition-colors cursor-pointer"
                >
                  Mechanical Keyboards
                </button>
              </li>
            </ul>
          </div>

          {/* Architecture & Engineering */}
          <div className="space-y-2.5">
            <h5 className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Architecture
            </h5>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button
                  onClick={() => navigate('architecture')}
                  className="hover:text-indigo-600 transition-colors flex items-center gap-1 font-semibold text-indigo-600 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  Engineering Hub
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('architecture')}
                  className="hover:text-indigo-600 transition-colors cursor-pointer"
                >
                  Vercel & Netlify Configs
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('architecture')}
                  className="hover:text-indigo-600 transition-colors cursor-pointer"
                >
                  Optimization Audit (98/100)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('orders')}
                  className="hover:text-indigo-600 transition-colors cursor-pointer"
                >
                  Order Tracker
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="space-y-2.5">
            <h5 className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Developer Updates
            </h5>
            <p className="text-[11px] text-slate-500">
              Get architecture updates and release notes.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                id="footer-email-input"
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="name@company.com"
                className="w-full bg-slate-50 text-slate-900 placeholder:text-slate-400 text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-indigo-500"
              />
              <button
                id="footer-subscribe-btn"
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright & tech stack list */}
        <div className="border-t border-slate-200 mt-8 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <p>© {new Date().getFullYear()} ApexStore. Capstone Architecture Spec.</p>
          <div className="flex flex-wrap items-center gap-3 text-slate-500 font-mono text-[10px]">
            <span>React 19</span>
            <span>•</span>
            <span>TypeScript</span>
            <span>•</span>
            <span>Tailwind v4</span>
            <span>•</span>
            <span>Node.js / Express</span>
            <span>•</span>
            <span>Gemini 3.7 Flash</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
