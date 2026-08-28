import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Headphones,
  Watch,
  Keyboard,
  Camera,
  Home,
  Sliders,
  Flame,
  Clock,
  Layers,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import { motion } from 'motion/react';

export const HomePage: React.FC = () => {
  const {
    navigate,
    products,
    featuredProducts,
    trendingProducts,
    setCategoryFilter,
    openAiAdvisorWithPrompt,
    addToast,
  } = useStore();

  // Flash Sale Countdown Timer
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 35, seconds: 42 });
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const categories = [
    { id: 'audio', name: 'High-Res Audio', icon: Headphones, count: 'ANC & Earbuds', bg: 'from-blue-600 to-indigo-700' },
    { id: 'wearables', name: 'Titanium Wearables', icon: Watch, count: 'GPS & Bio-Sensors', bg: 'from-amber-600 to-orange-700' },
    { id: 'workspace', name: 'Pro Workspaces', icon: Keyboard, count: 'Mechanical & OLED', bg: 'from-emerald-600 to-teal-700' },
    { id: 'cameras', name: 'Optics & 4K', icon: Camera, count: 'Gimbals & Sensors', bg: 'from-rose-600 to-pink-700' },
    { id: 'smart-home', name: 'Smart Lighting', icon: Home, count: 'Matter & Ambient', bg: 'from-purple-600 to-indigo-800' },
    { id: 'accessories', name: 'Qi2 Charging', icon: Zap, count: 'MagSafe & GaN', bg: 'from-slate-700 to-slate-900' },
  ];

  const handleCopyPromo = () => {
    navigator.clipboard.writeText('CAPSTONE2026');
    setCopiedCode(true);
    addToast('success', 'Code Copied!', 'Use CAPSTONE2026 at checkout for 15% discount');
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div id="home-page-container" className="space-y-16 sm:space-y-24 pb-16">
      {/* 1. Hero Showcase Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        {/* Ambient background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 sm:w-[600px] h-96 sm:h-[600px] bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-72 h-72 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-indigo-950/80 border border-indigo-700/60 px-3.5 py-1.5 rounded-full text-xs font-semibold text-indigo-300 shadow-inner">
                <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin-slow" />
                <span>Web Development Capstone Project 2026</span>
              </div>

              <h1 className="text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.15] text-white">
                Engineered For <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-300 to-indigo-200">
                  Acoustic & Studio Perfection.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Discover flagship titanium smartwatches, custom gasket mechanical keyboards, and studio-grade noise-cancelling acoustics. Built with a modern full-stack architecture, optimized assets, and Gemini 3.7 AI intelligence.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
                <button
                  id="hero-explore-catalog-btn"
                  onClick={() => navigate('shop')}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-3.5 rounded-xl text-sm flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all hover:scale-105 active:scale-95"
                >
                  <span>Explore Product Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  id="hero-architecture-btn"
                  onClick={() => navigate('architecture')}
                  className="bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold px-5 py-3.5 rounded-xl text-sm flex items-center gap-2 transition-all hover:border-slate-500"
                >
                  <Layers className="w-4 h-4 text-indigo-400" />
                  <span>View Architecture & Deploy</span>
                </button>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Sub-30ms Edge TTFB</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>WebP Image Optimization</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Client-Side Routing</span>
                </div>
              </div>
            </div>

            {/* Hero Right Flagship Card */}
            <div className="lg:col-span-5 relative">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative bg-gradient-to-b from-slate-800/90 to-slate-900/90 border border-slate-700/80 rounded-3xl p-6 shadow-2xl backdrop-blur-md overflow-hidden group"
              >
                <div className="absolute top-4 right-4 bg-indigo-600 text-white text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  Flagship of the Year
                </div>

                <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-slate-950/60 mb-5">
                  <img
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000"
                    alt="Aetheris Pro Noise-Canceling Headphones"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-indigo-400 font-bold uppercase tracking-wider">Aetheris Audio</span>
                    <span className="text-amber-400 font-bold">★ 4.9 (184 reviews)</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">Aetheris Pro Noise-Canceling Headphones</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Custom 45mm titanium drivers, hybrid 6-mic ANC, and lossless 24-bit USB-C audio DAC.
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-700/80 mt-4">
                    <div>
                      <span className="text-xs text-slate-400 block">Launch Special</span>
                      <span className="text-2xl font-extrabold text-white">$349.99</span>
                    </div>

                    <button
                      id="hero-quick-inspect-btn"
                      onClick={() => navigate('product', { id: 'prod-1' })}
                      className="bg-white hover:bg-slate-100 text-slate-900 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-md"
                    >
                      <span>Inspect Product</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Category Navigation Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Browse Ecosystem
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Curated Category Collections
            </h2>
          </div>
          <button
            onClick={() => navigate('shop')}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 group"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                id={`home-cat-card-${cat.id}`}
                onClick={() => setCategoryFilter(cat.id)}
                className="group relative bg-white hover:bg-slate-50 border border-slate-200/80 hover:border-indigo-300 rounded-2xl p-4 sm:p-5 text-left shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between h-36"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.bg} text-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {cat.name}
                  </h4>
                  <span className="text-[11px] text-slate-500 font-medium block mt-0.5">
                    {cat.count}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Flash Sale & Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl border border-slate-800 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-3 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-bold">
                <Flame className="w-3.5 h-3.5" />
                <span>Limited Time Capstone Launch Offer</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Unlock 15% Off Your Entire Order
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-lg">
                Use code <span className="font-mono text-amber-300 font-bold">CAPSTONE2026</span> at checkout. Applies across all audio, workspace, and wearable categories with free priority shipping.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <button
                  onClick={handleCopyPromo}
                  className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-md"
                >
                  {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedCode ? 'Copied to Clipboard!' : 'Copy Code: CAPSTONE2026'}</span>
                </button>
                <button
                  onClick={() => navigate('shop')}
                  className="bg-white/10 hover:bg-white/20 text-white font-semibold px-4 py-2.5 rounded-xl text-xs transition-colors"
                >
                  Shop Qualifying Gear
                </button>
              </div>
            </div>

            {/* Countdown Box */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
              <span className="text-xs font-semibold text-slate-400 mb-2 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Promotion Ends In:</span>
              </span>
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-3 sm:p-4 text-center min-w-[64px]">
                  <span className="text-xl sm:text-2xl font-extrabold font-mono text-white block">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Hours</span>
                </div>
                <span className="text-xl font-bold text-slate-500">:</span>
                <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-3 sm:p-4 text-center min-w-[64px]">
                  <span className="text-xl sm:text-2xl font-extrabold font-mono text-white block">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Mins</span>
                </div>
                <span className="text-xl font-bold text-slate-500">:</span>
                <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-3 sm:p-4 text-center min-w-[64px]">
                  <span className="text-xl sm:text-2xl font-extrabold font-mono text-white block">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Secs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Flagships Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Handpicked Essentials
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Featured Flagship Products
            </h2>
          </div>
          <button
            onClick={() => navigate('shop')}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 group"
          >
            <span>Explore Entire Catalog ({products.length})</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Interactive AI Advisor Prompt Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-indigo-50 via-white to-violet-50 rounded-3xl p-6 sm:p-10 border border-indigo-100/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 bg-indigo-100/80 px-2.5 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Gemini 3.7 Shopping Assistant</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Not sure which setup matches your workflow?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
              Ask our server-side Gemini advisor about battery life, mechanical switch acoustics, QD-OLED calibration, or budget recommendations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto">
            <button
              onClick={() => openAiAdvisorWithPrompt?.('What is the best setup for long flights and remote programming?')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Ask AI Advisor</span>
            </button>
          </div>
        </div>
      </section>

      {/* 6. Trending Gear & New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Trending This Week
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Top Rated by Creators & Engineers
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
