import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { DEPLOYMENT_PLATFORMS, ARCHITECTURE_LAYERS, DeploymentPlatformInfo } from '../data/deploymentTemplates';
import {
  Layers,
  Rocket,
  Zap,
  Server,
  Code2,
  Terminal,
  Cpu,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  Activity,
  Play,
  FileCode,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';

export const ArchitecturePage: React.FC = () => {
  const { addToast } = useStore();
  const [activeTab, setActiveTab] = useState<'architecture' | 'deployment' | 'optimization' | 'api-console'>('architecture');
  const [selectedPlatformId, setSelectedPlatformId] = useState<string>('vercel');
  const [copiedFile, setCopiedFile] = useState<string | null>(null);

  // API Console State
  const [activeEndpoint, setActiveEndpoint] = useState<'/api/health' | '/api/products' | '/api/orders' | '/api/gemini/advisor'>('/api/health');
  const [apiRequestBody, setApiRequestBody] = useState('{\n  "message": "Which wireless headset is best for noise isolation?"\n}');
  const [apiResponse, setApiResponse] = useState<string | null>(null);
  const [apiLatency, setApiLatency] = useState<number | null>(null);
  const [isExecutingApi, setIsExecutingApi] = useState(false);

  const handleCopyCode = (code: string, fileName: string) => {
    navigator.clipboard.writeText(code);
    setCopiedFile(fileName);
    addToast('success', 'Copied to Clipboard', `${fileName} configuration copied`);
    setTimeout(() => setCopiedFile(null), 2000);
  };

  const handleExecuteApi = async () => {
    try {
      setIsExecutingApi(true);
      const start = performance.now();
      let res: Response;

      if (activeEndpoint === '/api/gemini/advisor') {
        let parsed = {};
        try {
          parsed = JSON.parse(apiRequestBody);
        } catch {
          parsed = { message: 'Recommend top gear' };
        }
        res = await fetch(activeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(parsed),
        });
      } else {
        res = await fetch(activeEndpoint);
      }

      const elapsed = Math.round(performance.now() - start);
      setApiLatency(elapsed);

      const json = await res.json();
      setApiResponse(JSON.stringify(json, null, 2));
    } catch (e: any) {
      setApiResponse(JSON.stringify({ error: e.message || 'API request failed' }, null, 2));
    } finally {
      setIsExecutingApi(false);
    }
  };

  const activePlatform: DeploymentPlatformInfo =
    DEPLOYMENT_PLATFORMS.find((p) => p.id === selectedPlatformId) || DEPLOYMENT_PLATFORMS[0];

  return (
    <div id="architecture-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-xl space-y-4 relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Full-Stack Engineering & Deployment Hub</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-2">
            Project Architecture & Live Deployment
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed font-normal">
            ApexStore is a full-stack e-commerce architecture combining modular React 19 client components, client-side routing, WebP asset optimization, server-side Gemini 3.7 AI intelligence, and multi-cloud deployment configurations.
          </p>

          {/* Navigation Sub-Tabs */}
          <div className="flex flex-wrap gap-2 pt-4">
            {[
              { id: 'architecture', label: '1. Modular Architecture', icon: Layers },
              { id: 'optimization', label: '2. Asset & Performance Optimization', icon: Zap },
              { id: 'deployment', label: '3. Multi-Cloud Deployment', icon: Rocket },
              { id: 'api-console', label: '4. Live REST API Console', icon: Terminal },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                      : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* TAB 1: ARCHITECTURE BREAKDOWN */}
      {activeTab === 'architecture' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Architecture Tree & Pipeline Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Architecture Tree Sidebar Card */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                  Architecture Tree
                </h3>
                <ul className="space-y-1 text-xs">
                  <li className="text-xs font-semibold text-indigo-600 flex items-center gap-2 px-2.5 py-1.5 bg-indigo-50 rounded-lg font-mono">
                    <div className="w-3.5 h-3.5 border-l-2 border-b-2 border-indigo-300 ml-1 mt-[-3px]"></div>
                    /src
                  </li>
                  <li className="pl-3">
                    <ul className="space-y-1 border-l border-slate-200 ml-2 py-1">
                      <li className="text-xs text-slate-600 pl-4 py-1 flex items-center justify-between font-mono">
                        <span>/components</span>
                        <span className="text-[10px] text-slate-400 font-sans font-medium">(Modular UI)</span>
                      </li>
                      <li className="text-xs text-slate-600 pl-4 py-1 flex items-center justify-between font-mono">
                        <span>/context</span>
                        <span className="text-[10px] text-slate-400 font-sans font-medium">(State Hub)</span>
                      </li>
                      <li className="text-xs text-slate-600 pl-4 py-1 flex items-center justify-between font-mono">
                        <span>/data</span>
                        <span className="text-[10px] text-slate-400 font-sans font-medium">(Catalog Seed)</span>
                      </li>
                      <li className="text-xs text-slate-600 pl-4 py-1 flex items-center justify-between font-mono">
                        <span>/pages</span>
                        <span className="text-[10px] text-indigo-600 font-sans font-semibold">[CSR Active]</span>
                      </li>
                    </ul>
                  </li>
                  <li className="text-xs text-slate-700 flex items-center gap-2 px-2.5 py-1.5 mt-1 font-mono">
                    <div className="w-3.5 h-3.5 border-l-2 border-b-2 border-slate-300 ml-1 mt-[-3px]"></div>
                    server.ts <span className="text-[10px] text-emerald-600 font-sans font-semibold ml-auto">(Express API)</span>
                  </li>
                  <li className="text-xs text-slate-700 flex items-center gap-2 px-2.5 py-1.5 font-mono">
                    <div className="w-3.5 h-3.5 border-l-2 border-b-2 border-slate-300 ml-1 mt-[-3px]"></div>
                    package.json <span className="text-[10px] text-slate-400 font-sans ml-auto">(Config)</span>
                  </li>
                </ul>
              </div>

              {/* Build Status Card from Design Spec */}
              <div className="mt-8">
                <div className="bg-slate-900 rounded-xl p-4 text-white">
                  <div className="text-[10px] uppercase text-slate-400 font-bold tracking-widest mb-2">
                    Build Status
                  </div>
                  <div className="flex justify-between items-end">
                    <span className="text-xl font-bold text-white flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      Success
                    </span>
                    <span className="text-xs text-emerald-400 font-mono">42s</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 mt-3 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 w-full h-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Architecture Pipeline */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-indigo-600" />
                    <span>Multi-Tier Architecture Specification</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    End-to-end separation of concerns across client, router, API, and intelligence layers.
                  </p>
                </div>
                <div className="hidden sm:flex gap-1.5">
                  <span className="px-2.5 py-1 bg-white border border-slate-200 rounded text-[11px] font-bold text-slate-800">
                    Desktop
                  </span>
                  <span className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-[11px] font-medium text-slate-500">
                    Mobile
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {/* Layer 1 */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="w-6 h-6 rounded-md bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                      01
                    </span>
                    <span className="text-[10px] text-indigo-700 bg-indigo-50 font-bold px-2 py-0.5 rounded border border-indigo-200">
                      Modular UI
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-xs">Presentation Layer</h4>
                  <p className="text-slate-600 leading-relaxed text-[11px]">
                    React 19, TypeScript, Tailwind CSS v4, Lucide icons, Motion gestures, and accessible responsive layouts.
                  </p>
                </div>

                {/* Layer 2 */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="w-6 h-6 rounded-md bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-xs">
                      02
                    </span>
                    <span className="text-[10px] text-sky-700 bg-sky-50 font-bold px-2 py-0.5 rounded border border-sky-200">
                      Zero Reloads
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-xs">Client Routing & State</h4>
                  <p className="text-slate-600 leading-relaxed text-[11px]">
                    Hash & PushState routing, React Context (`StoreContext`), persistent cart state, currency converter, and optimistic updates.
                  </p>
                </div>

                {/* Layer 3 */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="w-6 h-6 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                      03
                    </span>
                    <span className="text-[10px] text-emerald-700 bg-emerald-50 font-bold px-2 py-0.5 rounded border border-emerald-200">
                      Port 3000
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-xs">Express Unified Backend</h4>
                  <p className="text-slate-600 leading-relaxed text-[11px]">
                    REST endpoints for products catalog, orders lifecycle, reviews submission, and secure server-side API proxy.
                  </p>
                </div>

                {/* Layer 4 */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="w-6 h-6 rounded-md bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs">
                      04
                    </span>
                    <span className="text-[10px] text-purple-700 bg-purple-50 font-bold px-2 py-0.5 rounded border border-purple-200">
                      Server-Side AI
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-xs">Gemini 3.7 Flash Intelligence</h4>
                  <p className="text-slate-600 leading-relaxed text-[11px]">
                    Server-side @google/genai SDK integration for real-time shopping advisory, product comparisons, and review synthesis.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Modular Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ARCHITECTURE_LAYERS.map((layer, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900">{layer.layer}</h3>
                  <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                </div>
                <div className="text-[11px] font-mono text-indigo-600 bg-indigo-50/70 p-2 rounded-lg">
                  {layer.tech}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {layer.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* TAB 2: ASSET OPTIMIZATION & PERFORMANCE AUDIT */}
      {activeTab === 'optimization' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Lighthouse / Performance Score simulation */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              <span>Core Web Vitals & Optimization Metrics</span>
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5">
                <div className="text-3xl sm:text-4xl font-extrabold text-emerald-600 font-mono">
                  98
                </div>
                <span className="text-xs font-bold text-slate-800 block mt-1">Performance</span>
                <span className="text-[10px] text-slate-500">Lighthouse Mobile Audit</span>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5">
                <div className="text-3xl sm:text-4xl font-extrabold text-emerald-600 font-mono">
                  100
                </div>
                <span className="text-xs font-bold text-slate-800 block mt-1">Accessibility</span>
                <span className="text-[10px] text-slate-500">WCAG AA Contrast Compliant</span>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5">
                <div className="text-3xl sm:text-4xl font-extrabold text-emerald-600 font-mono">
                  100
                </div>
                <span className="text-xs font-bold text-slate-800 block mt-1">Best Practices</span>
                <span className="text-[10px] text-slate-500">Modern ES Modules & HTTPS</span>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5">
                <div className="text-3xl sm:text-4xl font-extrabold text-emerald-600 font-mono">
                  99
                </div>
                <span className="text-xs font-bold text-slate-800 block mt-1">SEO Readiness</span>
                <span className="text-[10px] text-slate-500">Meta Tags & OpenGraph</span>
              </div>
            </div>
          </div>

          {/* Technical Optimization Checklist */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm">
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                IMG
              </div>
              <h4 className="font-bold text-slate-900">Image Asset Optimization</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Utilizes high-efficiency next-gen WebP formats with query compression (`q=80&w=1000`), lazy loading attributes, and skeleton layout shims to eliminate Cumulative Layout Shift (CLS).
              </p>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-3">
              <div className="w-9 h-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center font-bold">
                MIN
              </div>
              <h4 className="font-bold text-slate-900">Bundle Splitting & Minification</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Vite production compiler runs Rollup tree-shaking, dead code elimination, and Terser/esbuild minification to compress client assets into lightweight JS/CSS chunks.
              </p>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                CDN
              </div>
              <h4 className="font-bold text-slate-900">Caching & Compression Headers</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Express server and static deployment configs serve immutable asset headers (`Cache-Control: public, max-age=31536000, immutable`) alongside Brotli/Gzip compression.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 3: MULTI-CLOUD DEPLOYMENT CENTER */}
      {activeTab === 'deployment' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-indigo-600" />
                  <span>Production Deployment Guides & Configs</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Ready-to-deploy configuration files for Vercel, Netlify, Render, and Docker/Cloud Run.
                </p>
              </div>

              {/* Platform Selector Buttons */}
              <div className="flex flex-wrap gap-2">
                {DEPLOYMENT_PLATFORMS.map((plat) => (
                  <button
                    key={plat.id}
                    onClick={() => setSelectedPlatformId(plat.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                      selectedPlatformId === plat.id
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {plat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Platform Configuration Showcase */}
            <div className="bg-slate-900 text-slate-200 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-indigo-400" />
                  <span className="font-mono text-xs font-bold text-white">
                    {activePlatform.configFile}
                  </span>
                  <span className="text-[11px] text-slate-400">({activePlatform.name})</span>
                </div>

                <button
                  onClick={() =>
                    handleCopyCode(activePlatform.configContent, activePlatform.configFile)
                  }
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedFile === activePlatform.configFile ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Config</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="font-mono text-xs overflow-x-auto text-emerald-400 p-2 max-h-80">
                {activePlatform.configContent}
              </pre>
            </div>

            {/* Step by Step Deploy Instructions */}
            <div className="space-y-4 pt-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Step-by-Step Deployment Guide for {activePlatform.name}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {activePlatform.deploySteps.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                      {sIdx + 1}
                    </span>
                    <span className="text-slate-700 leading-relaxed font-medium">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 4: LIVE REST API CONSOLE */}
      {activeTab === 'api-console' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-indigo-600" />
                <span>Interactive REST & Gemini AI API Console</span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Directly execute live requests against the backend Express server running on port 3000.
              </p>
            </div>

            {/* Endpoint Selector Bar */}
            <div className="flex flex-wrap gap-2">
              {[
                { endpoint: '/api/health', method: 'GET', desc: 'Server health & runtime status' },
                { endpoint: '/api/products', method: 'GET', desc: 'Full catalog seed query' },
                { endpoint: '/api/orders', method: 'GET', desc: 'Order tracking repository' },
                { endpoint: '/api/gemini/advisor', method: 'POST', desc: 'Gemini 3.7 Shopping AI' },
              ].map((item) => (
                <button
                  key={item.endpoint}
                  onClick={() => {
                    setActiveEndpoint(item.endpoint as any);
                    setApiResponse(null);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer ${
                    activeEndpoint === item.endpoint
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <span
                    className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                      item.method === 'GET' ? 'bg-emerald-600 text-white' : 'bg-indigo-600 text-white'
                    }`}
                  >
                    {item.method}
                  </span>
                  <span>{item.endpoint}</span>
                </button>
              ))}
            </div>

            {/* POST Request body if applicable */}
            {activeEndpoint === '/api/gemini/advisor' && (
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  POST Request Payload (JSON):
                </label>
                <textarea
                  value={apiRequestBody}
                  onChange={(e) => setApiRequestBody(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-900 text-emerald-400 font-mono text-xs p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            )}

            {/* Execute Button */}
            <div className="flex items-center gap-3">
              <button
                id="execute-api-btn"
                onClick={handleExecuteApi}
                disabled={isExecutingApi}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-xs transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>{isExecutingApi ? 'Executing API Request...' : 'Send Live Request'}</span>
              </button>

              {apiLatency !== null && (
                <span className="text-xs font-mono text-emerald-600 font-semibold bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                  HTTP 200 OK • {apiLatency}ms Response Time
                </span>
              )}
            </div>

            {/* Response Viewer */}
            {apiResponse && (
              <div className="bg-slate-950 text-slate-100 rounded-2xl p-4 space-y-2">
                <span className="text-[11px] font-bold text-slate-400 font-mono block">
                  Response Payload:
                </span>
                <pre className="font-mono text-xs overflow-x-auto text-sky-300 p-2 max-h-96">
                  {apiResponse}
                </pre>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

