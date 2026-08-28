import React, { useState } from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { Star, Heart, Eye, ShoppingBag, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, viewMode = 'grid' }) => {
  const { navigate, addToCart, isInWishlist, toggleWishlist, formatPrice, setQuickViewProduct } = useStore();
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [isAddedRecently, setIsAddedRecently] = useState(false);

  const inWishlist = isInWishlist(product.id);
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1, product.colors?.[0]?.name);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 1500);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        id={`product-card-${product.id}`}
        onClick={() => navigate('product', { id: product.id })}
        className="group bg-white rounded-2xl border border-slate-200/80 hover:border-indigo-300 p-4 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row gap-5 cursor-pointer"
      >
        {/* Thumbnail */}
        <div className="relative w-full sm:w-48 h-48 sm:h-44 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
          {!isImageLoaded && <div className="absolute inset-0 bg-slate-200 animate-pulse" />}
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            onLoad={() => setIsImageLoaded(true)}
            className={`w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ${
              isImageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          {discountPercent > 0 && (
            <span className="absolute top-2.5 left-2.5 bg-rose-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-md shadow-xs">
              Save {discountPercent}%
            </span>
          )}
        </div>

        {/* Details */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                {product.brand}
              </span>
              <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
                <span className="text-slate-400 font-normal">({product.reviewCount})</span>
              </div>
            </div>

            <h3 className="text-base font-bold text-slate-900 mt-1 group-hover:text-indigo-600 transition-colors">
              {product.name}
            </h3>

            <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
              {product.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mt-3">
              {product.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-3">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-extrabold text-slate-900">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-slate-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
              <span className="text-[11px] text-emerald-600 font-medium">
                {product.stock > 5 ? 'In Stock' : `Only ${product.stock} left`}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                id={`quick-view-list-${product.id}`}
                onClick={handleQuickView}
                className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                title="Quick View"
                aria-label="Quick View"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                id={`wishlist-list-${product.id}`}
                onClick={handleToggleWishlist}
                className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                title="Save to Wishlist"
                aria-label="Save to Wishlist"
              >
                <Heart className={`w-4 h-4 ${inWishlist ? 'text-rose-500 fill-rose-500' : ''}`} />
              </button>
              <button
                id={`add-cart-list-${product.id}`}
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  isAddedRecently
                    ? 'bg-emerald-600 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                }`}
              >
                {isAddedRecently ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // Default Grid View
  return (
    <motion.div
      layout
      id={`product-card-${product.id}`}
      onClick={() => navigate('product', { id: product.id })}
      className="group bg-white rounded-2xl border border-slate-200/80 hover:border-indigo-300 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer"
    >
      {/* Image Container with Actions */}
      <div className="relative aspect-4/3 w-full bg-slate-100 overflow-hidden">
        {!isImageLoaded && <div className="absolute inset-0 bg-slate-200 animate-pulse" />}
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          onLoad={() => setIsImageLoaded(true)}
          className={`w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out ${
            isImageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {discountPercent > 0 && (
            <span className="bg-rose-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-md shadow-sm">
              -{discountPercent}%
            </span>
          )}
          {product.isNew && (
            <span className="bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md shadow-sm">
              New
            </span>
          )}
        </div>

        {/* Quick Action Floating Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            id={`wishlist-grid-${product.id}`}
            onClick={handleToggleWishlist}
            className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs text-slate-700 hover:text-rose-500 hover:bg-white flex items-center justify-center shadow-md transition-transform hover:scale-110"
            title="Wishlist"
            aria-label="Wishlist"
          >
            <Heart className={`w-4 h-4 ${inWishlist ? 'text-rose-500 fill-rose-500' : ''}`} />
          </button>
          <button
            id={`quick-view-grid-${product.id}`}
            onClick={handleQuickView}
            className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs text-slate-700 hover:text-indigo-600 hover:bg-white flex items-center justify-center shadow-md transition-transform hover:scale-110"
            title="Quick View"
            aria-label="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Stock pill */}
        {product.stock <= 5 && (
          <div className="absolute bottom-2.5 left-2.5 bg-amber-950/80 backdrop-blur-xs text-amber-300 text-[10px] font-semibold px-2 py-0.5 rounded-md">
            Low Stock: {product.stock} units
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-indigo-600 font-semibold uppercase tracking-wider text-[11px]">
              {product.brand}
            </span>
            <div className="flex items-center gap-1 text-amber-500 font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-slate-400 font-normal text-[11px]">({product.reviewCount})</span>
            </div>
          </div>

          <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-1.5 line-clamp-1 group-hover:text-indigo-600 transition-colors">
            {product.name}
          </h3>

          <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {/* Color swatch previews */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-1.5 mt-3">
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  className="w-3 h-3 rounded-full border border-slate-300 shadow-2xs"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
              <span className="text-[10px] text-slate-600 ml-1">
                {product.colors.length} options
              </span>
            </div>
          )}
        </div>

        {/* Price & Add to Cart button */}
        <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base sm:text-lg font-extrabold text-slate-900">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-slate-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          <button
            id={`add-cart-grid-${product.id}`}
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className={`p-2.5 sm:px-3.5 sm:py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              isAddedRecently
                ? 'bg-emerald-600 text-white'
                : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white shadow-sm shadow-indigo-600/20'
            }`}
            aria-label="Add product to cart"
          >
            {isAddedRecently ? (
              <>
                <Check className="w-4 h-4" />
                <span className="hidden sm:inline">Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};
