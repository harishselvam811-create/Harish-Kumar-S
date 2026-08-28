import React, { useState } from 'react';
import { useStore, CURRENCY_CONFIGS } from '../context/StoreContext';
import { CurrencyCode } from '../types';
import {
  ShoppingBag,
  Heart,
  Search,
  Sparkles,
  Layers,
  Menu,
  X,
  Package,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    currentRoute,
    navigate,
    cartCount,
    wishlist,
    currency,
    setCurrency,
    formatPrice,
    subtotal,
    setIsAiAdvisorOpen,
    setFilterState,
  } = useStore();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setFilterState((prev) => ({ ...prev, search: searchInput.trim() }));
      navigate('shop');
    }
  };

  const navLinks = [
    { label: 'Catalog', route: 'shop' as const },
    { label: 'Architecture & Deploy', route: 'architecture' as const, badge: 'Live' },
    { label: 'Orders', route: 'orders' as const },
  ];

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-white border-b border-slate-200 shrink-0 shadow-xs transition-all">
      {/* Top Status & Environment Bar */}
      <div id="top-announcement-bar" className="bg-slate-900 text-slate-300 text-xs px-4 sm:px-6 py-1.5 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3 max-w-7xl mx-auto w-full justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-slate-800/90 rounded-full px-2.5 py-0.5 border border-slate-700/80">
              <div className="w-2 h-2 rounded-full bg-emerald-400 mr-2 animate-pulse"></div>
              <span className="text-[11px] font-medium text-slate-200">Production: Live</span>
            </div>
            <span className="hidden md:inline text-slate-400 text-[11px] font-mono">
              v2.6.4 • Express 4.21 + Vite + Gemini 3.7
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px]">
            <div className="hidden sm:flex items-center text-xs text-slate-400 bg-slate-800/80 px-2.5 py-0.5 rounded border border-slate-700/70 font-mono">
              https://apexstore-prod-v1.run.app
            </div>
            <button
              id="top-bar-promo-btn"
              onClick={() => navigate('shop')}
              className="text-amber-300 hover:text-amber-200 transition-colors flex items-center gap-1 font-semibold"
            >
              Code <span className="bg-amber-900/60 text-amber-200 px-1.5 py-0.2 rounded border border-amber-700/50 font-mono">CAPSTONE2026</span> for 15% off
            </button>
          </div>
        </div>
      </div>

      {/* Primary Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo with Professional Polish typography */}
          <div className="flex items-center gap-3">
            <button
              id="brand-logo-btn"
              onClick={() => navigate('home')}
              className="flex items-center gap-3 text-left group cursor-pointer"
            >
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-xs">
                C
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold leading-none text-slate-900 flex items-center gap-1">
                  Apex<span className="text-indigo-600">Store</span>
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-0.5">
                  Project Orchestrator
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              id="nav-home"
              onClick={() => navigate('home')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                currentRoute === 'home'
                  ? 'text-indigo-600 bg-indigo-50 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Home
            </button>
            {navLinks.map((link) => (
              <button
                key={link.route}
                id={`nav-${link.route}`}
                onClick={() => navigate(link.route)}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                  currentRoute === link.route
                    ? 'text-indigo-600 bg-indigo-50 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {link.label}
                {link.badge && (
                  <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">
                    {link.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Search Input Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-xs xl:max-w-sm">
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                id="header-search-input"
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search titanium, headphones, 4K..."
                className="w-full bg-slate-50 text-slate-900 placeholder:text-slate-400 text-xs pl-8 pr-8 py-2 rounded-lg border border-slate-200 focus:border-indigo-500 focus:bg-white focus:outline-none transition-all"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => setSearchInput('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </form>
          </div>

          {/* Action Items: Currency, AI Advisor, Wishlist, Cart */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Currency Selector */}
            <div className="relative">
              <select
                id="currency-selector"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="appearance-none bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 cursor-pointer focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                aria-label="Select Currency"
              >
                {(Object.keys(CURRENCY_CONFIGS) as CurrencyCode[]).map((code) => (
                  <option key={code} value={code}>
                    {code} ({CURRENCY_CONFIGS[code].symbol})
                  </option>
                ))}
              </select>
            </div>

            {/* AI Shopping Advisor Trigger */}
            <button
              id="ai-advisor-trigger-btn"
              onClick={() => setIsAiAdvisorOpen(true)}
              className="relative inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-xs transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden sm:inline">AI Advisor</span>
            </button>

            {/* Wishlist Button */}
            <button
              id="wishlist-nav-btn"
              onClick={() => navigate('wishlist')}
              className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              aria-label="View Wishlist"
            >
              <Heart className={`w-4 h-4 ${wishlist.length > 0 ? 'text-rose-500 fill-rose-500' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute 1 top-0.5 right-0.5 bg-rose-500 text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              id="cart-nav-btn"
              onClick={() => navigate('cart')}
              className={`relative flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                cartCount > 0
                  ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-xs'
                  : 'text-slate-700 bg-slate-100 border border-slate-200 hover:bg-slate-200'
              }`}
              aria-label="View Shopping Cart"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-indigo-500 text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden xl:inline text-xs font-semibold">
                {cartCount > 0 ? formatPrice(subtotal) : 'Cart'}
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-1.5 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div id="mobile-nav-panel" className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3">
          {/* Mobile Search */}
          <form onSubmit={(e) => { handleSearchSubmit(e); setIsMobileMenuOpen(false); }} className="relative">
            <input
              id="mobile-search-input"
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-slate-50 text-slate-900 placeholder:text-slate-400 text-xs pl-8 pr-4 py-2 rounded-lg border border-slate-200"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          </form>

          <div className="flex flex-col space-y-1 pt-1">
            <button
              id="mobile-nav-home"
              onClick={() => { navigate('home'); setIsMobileMenuOpen(false); }}
              className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Home
            </button>
            <button
              id="mobile-nav-shop"
              onClick={() => { navigate('shop'); setIsMobileMenuOpen(false); }}
              className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Catalog
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
            <button
              id="mobile-nav-architecture"
              onClick={() => { navigate('architecture'); setIsMobileMenuOpen(false); }}
              className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-indigo-700 bg-indigo-50"
            >
              <div className="flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-indigo-600" />
                <span>Architecture & Deployments</span>
              </div>
              <span className="text-[9px] uppercase font-bold bg-indigo-600 text-white px-1.5 py-0.5 rounded">
                Live
              </span>
            </button>
            <button
              id="mobile-nav-orders"
              onClick={() => { navigate('orders'); setIsMobileMenuOpen(false); }}
              className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <div className="flex items-center gap-2">
                <Package className="w-3.5 h-3.5 text-slate-500" />
                <span>Order History & Tracking</span>
              </div>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
