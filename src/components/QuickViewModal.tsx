import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Star, Check, ShoppingBag, ArrowRight, Shield, Truck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, formatPrice, navigate } = useStore();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    quickViewProduct?.colors?.[0]?.name
  );
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!quickViewProduct) return null;

  const handleAddToCart = () => {
    addToCart(quickViewProduct, quantity, selectedColor);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleViewFullPage = () => {
    const id = quickViewProduct.id;
    setQuickViewProduct(null);
    navigate('product', { id });
  };

  return (
    <AnimatePresence>
      <div id="quick-view-modal-backdrop" className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-10 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden z-10 border border-slate-200/80"
        >
          {/* Close button */}
          <button
            id="close-quick-view-btn"
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 bg-white/80 hover:bg-slate-100 rounded-full z-20 transition-colors shadow-xs"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8">
            {/* Gallery */}
            <div className="space-y-3">
              <div className="aspect-square rounded-2xl bg-slate-100 overflow-hidden border border-slate-200/60">
                <img
                  src={quickViewProduct.images[selectedImageIdx] || quickViewProduct.images[0]}
                  alt={quickViewProduct.name}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {quickViewProduct.images.length > 1 && (
                <div className="flex gap-2">
                  {quickViewProduct.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIdx(idx)}
                      className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all ${
                        selectedImageIdx === idx
                          ? 'border-indigo-600 ring-2 ring-indigo-500/20'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Content & Actions */}
            <div className="flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  {quickViewProduct.brand}
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 mt-1 leading-snug">
                  {quickViewProduct.name}
                </h2>

                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span>{quickViewProduct.rating}</span>
                  </div>
                  <span className="text-xs text-slate-400">
                    ({quickViewProduct.reviewCount} customer reviews)
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-xs font-semibold text-emerald-600">
                    {quickViewProduct.stock > 0 ? `${quickViewProduct.stock} In Stock` : 'Out of Stock'}
                  </span>
                </div>

                <div className="flex items-baseline gap-2 mt-4">
                  <span className="text-2xl font-extrabold text-slate-900">
                    {formatPrice(quickViewProduct.price)}
                  </span>
                  {quickViewProduct.originalPrice && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatPrice(quickViewProduct.originalPrice)}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                  {quickViewProduct.description}
                </p>

                {/* Color Selector */}
                {quickViewProduct.colors && (
                  <div className="mt-4">
                    <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                      Finish: <span className="font-normal text-slate-500">{selectedColor}</span>
                    </label>
                    <div className="flex gap-2">
                      {quickViewProduct.colors.map((c) => (
                        <button
                          key={c.name}
                          onClick={() => setSelectedColor(c.name)}
                          className={`w-7 h-7 rounded-full border-2 transition-all relative ${
                            selectedColor === c.name
                              ? 'border-indigo-600 scale-110 ring-2 ring-indigo-500/20'
                              : 'border-slate-300 hover:scale-105'
                          }`}
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div className="mt-4 flex items-center gap-3">
                  <label className="text-xs font-semibold text-slate-700">Quantity:</label>
                  <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3 py-1 text-slate-600 hover:bg-slate-200 text-sm font-bold"
                    >
                      -
                    </button>
                    <span className="px-3 text-xs font-bold text-slate-800">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => Math.min(quickViewProduct.stock, q + 1))}
                      className="px-3 py-1 text-slate-600 hover:bg-slate-200 text-sm font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-slate-100 space-y-2.5">
                <button
                  id="quick-view-add-cart-btn"
                  onClick={handleAddToCart}
                  disabled={quickViewProduct.stock <= 0}
                  className={`w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                    isAdded
                      ? 'bg-emerald-600 text-white'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/20'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Shopping Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Cart ({formatPrice(quickViewProduct.price * quantity)})</span>
                    </>
                  )}
                </button>

                <button
                  id="quick-view-full-page-btn"
                  onClick={handleViewFullPage}
                  className="w-full py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:text-indigo-600 hover:bg-slate-100 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>View Complete Specs & Customer Reviews</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
