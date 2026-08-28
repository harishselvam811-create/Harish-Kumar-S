import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { SHIPPING_OPTIONS } from '../data/products';
import {
  ShoppingBag,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Tag,
  ShieldCheck,
  Truck,
  Check,
  X,
  Package,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartCount,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    navigate,
    subtotal,
    discountAmount,
    shippingAmount,
    taxAmount,
    totalAmount,
    formatPrice,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    selectedShipping,
    setSelectedShipping,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    if (!promoInput.trim()) return;

    const res = applyPromoCode(promoInput);
    if (!res.success) {
      setPromoError(res.message);
    } else {
      setPromoInput('');
    }
  };

  if (cart.length === 0) {
    return (
      <div id="empty-cart-view" className="max-w-7xl mx-auto px-4 py-16 sm:py-24 text-center">
        <div className="bg-white border border-slate-200/80 rounded-3xl p-8 sm:p-16 max-w-md mx-auto shadow-xs space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Your Shopping Cart is Empty</h2>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
            Looks like you have not added any gear to your cart yet. Explore our curated catalog of titanium wearables, acoustics, and mechanical keyboards.
          </p>
          <button
            id="empty-cart-explore-btn"
            onClick={() => navigate('shop')}
            className="mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 shadow-md shadow-indigo-600/20 transition-all"
          >
            <span>Start Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="cart-page-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Shopping Cart
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Review your selected gear ({cartCount} {cartCount === 1 ? 'item' : 'items'}).
          </p>
        </div>

        <button
          onClick={() => navigate('shop')}
          className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continue Shopping</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        {/* Left Column: Items List & Promo (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-4 sm:p-6 shadow-xs divide-y divide-slate-100">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={`${item.product.id}-${item.selectedColor || ''}`}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  className="py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  {/* Thumbnail & Product info */}
                  <div
                    className="flex items-center gap-4 cursor-pointer group flex-1"
                    onClick={() => navigate('product', { id: item.product.id })}
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover bg-slate-100 border border-slate-200/60 group-hover:scale-105 transition-transform flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 block">
                        {item.product.brand}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors truncate max-w-xs">
                        {item.product.name}
                      </h3>
                      {item.selectedColor && (
                        <span className="text-xs text-slate-500 block mt-0.5">
                          Finish: {item.selectedColor}
                        </span>
                      )}
                      <span className="text-xs font-semibold text-slate-700 sm:hidden block mt-1">
                        {formatPrice(item.product.price)} each
                      </span>
                    </div>
                  </div>

                  {/* Quantity and Price */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0">
                    {/* Stepper */}
                    <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                      <button
                        onClick={() =>
                          updateCartQuantity(item.product.id, item.quantity - 1)
                        }
                        className="px-2.5 py-1 text-slate-600 hover:bg-slate-200 text-xs font-bold transition-colors"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-bold text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateCartQuantity(
                            item.product.id,
                            Math.min(item.product.stock, item.quantity + 1)
                          )
                        }
                        className="px-2.5 py-1 text-slate-600 hover:bg-slate-200 text-xs font-bold transition-colors"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right min-w-[80px]">
                      <span className="text-sm sm:text-base font-extrabold text-slate-900 block">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                      <span className="text-[11px] text-slate-400 hidden sm:block">
                        {formatPrice(item.product.price)} ea
                      </span>
                    </div>

                    {/* Remove button */}
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                      title="Remove item"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Shipping Option Selector */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Truck className="w-4 h-4 text-indigo-600" />
              <span>Select Shipping Method</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SHIPPING_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSelectedShipping(opt)}
                  className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                    selectedShipping.id === opt.id
                      ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-500/20'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">{opt.name}</span>
                    <span className="text-[11px] text-slate-500 mt-0.5 block">{opt.estimatedDays}</span>
                  </div>
                  <span className="text-xs font-extrabold text-indigo-700 mt-2 block">
                    {opt.price === 0 ? 'FREE' : formatPrice(opt.price)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Promo code redemption card */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-6 shadow-xs space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-indigo-600" />
              <span>Promotional Discount Code</span>
            </h4>

            {appliedPromo ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 flex items-center justify-between">
                <div>
                  <span className="text-xs font-extrabold text-emerald-800 font-mono block">
                    {appliedPromo.code}
                  </span>
                  <span className="text-[11px] text-emerald-700 block">
                    {appliedPromo.description}
                  </span>
                </div>
                <button
                  onClick={removePromoCode}
                  className="text-emerald-700 hover:text-emerald-900 p-1"
                  title="Remove promo"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="e.g. CAPSTONE2026"
                    className="flex-1 bg-slate-50 uppercase text-slate-900 placeholder:text-slate-600 text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
                  />
                  <button
                    type="submit"
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 rounded-xl transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <span className="text-[11px] text-rose-600 block">{promoError}</span>
                )}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="text-[10px] text-slate-400">Available:</span>
                  <button
                    type="button"
                    onClick={() => {
                      setPromoInput('CAPSTONE2026');
                    }}
                    className="text-[10px] font-mono text-indigo-600 hover:underline"
                  >
                    CAPSTONE2026
                  </button>
                  <span className="text-[10px] text-slate-300">•</span>
                  <button
                    type="button"
                    onClick={() => {
                      setPromoInput('DEVLAUNCH');
                    }}
                    className="text-[10px] font-mono text-indigo-600 hover:underline"
                  >
                    DEVLAUNCH
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Price Breakdown */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 pb-3 border-b border-slate-100">
              Order Summary
            </h3>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal ({cartCount} items)</span>
                <span className="font-semibold text-slate-900">{formatPrice(subtotal)}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Promotional Discount</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600">
                <span>Shipping ({selectedShipping.name})</span>
                <span className="font-semibold text-slate-900">
                  {shippingAmount === 0 ? 'FREE' : formatPrice(shippingAmount)}
                </span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>Estimated Sales Tax (8.25%)</span>
                <span className="font-semibold text-slate-900">{formatPrice(taxAmount)}</span>
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                <span className="text-base font-extrabold text-slate-900">Total</span>
                <span className="text-2xl font-black text-indigo-600">
                  {formatPrice(totalAmount)}
                </span>
              </div>
            </div>

            <button
              id="proceed-checkout-btn"
              onClick={() => navigate('checkout')}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Proceed to Seamless Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>256-Bit SSL Encrypted & Verified Checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
