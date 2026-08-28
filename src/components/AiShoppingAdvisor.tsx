import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { AiChatMessage } from '../types';
import {
  Sparkles,
  Send,
  X,
  Bot,
  User,
  ShoppingBag,
  ArrowRight,
  RefreshCw,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export const AiShoppingAdvisor: React.FC = () => {
  const {
    isAiAdvisorOpen,
    setIsAiAdvisorOpen,
    aiInitialPrompt,
    setAiInitialPrompt,
    products,
    navigate,
    addToCart,
    formatPrice,
  } = useStore();

  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'msg-welcome',
      role: 'assistant',
      content:
        "Hello! I am your ApexStore AI Shopping Advisor powered by Gemini 3.7. Tell me about your workflow, budget, or gear preferences, and I will recommend the perfect setup!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    '🎧 Best ANC headphones for long flights',
    '⌨️ Ergonomic wireless mechanical keyboard',
    '⌚ Smartwatch with titanium & GPS',
    '🎁 Tech gifts under $200',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (aiInitialPrompt && isAiAdvisorOpen) {
      handleSendMessage(aiInitialPrompt);
      setAiInitialPrompt('');
    }
  }, [aiInitialPrompt, isAiAdvisorOpen]);

  const handleSendMessage = async (textToSend: string) => {
    const query = textToSend.trim();
    if (!query || isTyping) return;

    const userMsg: AiChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/gemini/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages.slice(-4).map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok) {
        throw new Error('Advisor API response error');
      }

      const data = await res.json();
      const assistantMsg: AiChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply || 'Here is what I found for you!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendedProductIds: data.recommendedProductIds || [],
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      const fallbackMsg: AiChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content:
          "I recommend checking our flagship Aetheris Pro ANC Headphones ($349.99) or the Chronos Ultra Titanium Smartwatch ($499.00). Both offer top-tier build quality and performance!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendedProductIds: ['prod-1', 'prod-2'],
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  const getRecommendedProducts = (ids?: string[]) => {
    if (!ids || !ids.length) return [];
    return products.filter((p) => ids.includes(p.id));
  };

  return (
    <AnimatePresence>
      {isAiAdvisorOpen && (
        <div id="ai-advisor-drawer-container" className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAiAdvisorOpen(false)}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-slate-200"
            >
              {/* Header */}
              <div className="p-4 sm:p-5 bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white flex items-center justify-between border-b border-indigo-950">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 text-amber-300">
                    <Sparkles className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold flex items-center gap-2">
                      Apex AI Advisor
                      <span className="text-[10px] bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 px-1.5 py-0.5 rounded uppercase tracking-wider font-semibold">
                        Gemini 3.7
                      </span>
                    </h3>
                    <p className="text-xs text-indigo-200">
                      Live Product Expert & Comparison Engine
                    </p>
                  </div>
                </div>

                <button
                  id="close-ai-advisor-btn"
                  onClick={() => setIsAiAdvisorOpen(false)}
                  className="p-1.5 rounded-lg text-indigo-200 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close Advisor"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
                {messages.map((msg) => {
                  const recProducts = getRecommendedProducts(msg.recommendedProductIds);
                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-3 ${
                        msg.role === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {msg.role === 'assistant' && (
                        <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-xs">
                          <Bot className="w-4 h-4" />
                        </div>
                      )}

                      <div
                        className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-indigo-600 text-white rounded-br-none shadow-sm'
                            : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-xs'
                        }`}
                      >
                        <div className="whitespace-pre-line">{msg.content}</div>

                        {/* Product recommendation embedded cards */}
                        {recProducts.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-slate-100 space-y-2">
                            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                              Recommended Matches:
                            </span>
                            {recProducts.map((prod) => (
                              <div
                                key={prod.id}
                                className="bg-slate-50 hover:bg-indigo-50/60 border border-slate-200/80 rounded-xl p-2 flex items-center justify-between gap-2.5 transition-colors group cursor-pointer"
                                onClick={() => {
                                  navigate('product', { id: prod.id });
                                  setIsAiAdvisorOpen(false);
                                }}
                              >
                                <img
                                  src={prod.images[0]}
                                  alt={prod.name}
                                  className="w-10 h-10 rounded-lg object-cover bg-white"
                                />
                                <div className="flex-1 min-w-0">
                                  <h5 className="text-xs font-semibold text-slate-900 truncate group-hover:text-indigo-600">
                                    {prod.name}
                                  </h5>
                                  <span className="text-xs font-bold text-indigo-700">
                                    {formatPrice(prod.price)}
                                  </span>
                                </div>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    addToCart(prod, 1);
                                  }}
                                  className="p-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
                                  title="Add to cart"
                                  aria-label="Add to cart"
                                >
                                  <ShoppingBag className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        <span
                          className={`text-[10px] block mt-1.5 text-right ${
                            msg.role === 'user' ? 'text-indigo-200' : 'text-slate-400'
                          }`}
                        >
                          {msg.timestamp}
                        </span>
                      </div>

                      {msg.role === 'user' && (
                        <div className="w-7 h-7 rounded-lg bg-slate-800 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                          <User className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex gap-3 justify-start items-center">
                    <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-none p-3 shadow-xs flex items-center gap-1.5 text-slate-500 text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-bounce" />
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-bounce"
                        style={{ animationDelay: '0.15s' }}
                      />
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-bounce"
                        style={{ animationDelay: '0.3s' }}
                      />
                      <span className="ml-1 text-[11px]">Analyzing catalog specs...</span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Suggestion Chips */}
              <div className="p-3 bg-white border-t border-slate-100 flex flex-wrap gap-1.5">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSendMessage(prompt)}
                    className="text-[11px] bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 px-2.5 py-1 rounded-full border border-slate-200/80 transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Input Bar */}
              <div className="p-4 bg-white border-t border-slate-200">
                <form onSubmit={handleFormSubmit} className="flex gap-2">
                  <input
                    id="ai-advisor-input"
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask about sound quality, battery, comparisons..."
                    className="flex-1 bg-slate-100 text-slate-900 placeholder:text-slate-600 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-transparent focus:border-indigo-500 focus:bg-white focus:outline-none transition-all"
                  />
                  <button
                    id="ai-advisor-send-btn"
                    type="submit"
                    disabled={!inputValue.trim() || isTyping}
                    className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white p-2.5 rounded-xl flex items-center justify-center transition-colors shadow-xs"
                    aria-label="Send Message"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
