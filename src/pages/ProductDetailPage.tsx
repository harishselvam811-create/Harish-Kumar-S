import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, Review } from '../types';
import { ProductCard } from '../components/ProductCard';
import {
  Star,
  Heart,
  ShoppingBag,
  Check,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  ArrowLeft,
  Share2,
  ChevronRight,
  MessageSquare,
  ThumbsUp,
  Sliders,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';

interface AiReviewSummary {
  summary: string;
  pros: string[];
  cons: string[];
  recommendationScore: number;
}

export const ProductDetailPage: React.FC = () => {
  const {
    routeParams,
    navigate,
    products,
    addToCart,
    isInWishlist,
    toggleWishlist,
    formatPrice,
    addToast,
  } = useStore();

  const productId = routeParams.id;
  const product = products.find((p) => p.id === productId || p.slug === productId) || products[0];

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product?.colors?.[0]?.name
  );
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoadingReviews, setIsLoadingReviews] = useState(false);

  // Gemini Review Summarizer State
  const [aiSummary, setAiSummary] = useState<AiReviewSummary | null>(null);
  const [isLoadingAiSummary, setIsLoadingAiSummary] = useState(false);

  // Write Review Form State
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedImageIdx(0);
    setSelectedColor(product?.colors?.[0]?.name);
    setQuantity(1);

    // Fetch live product detail & reviews from server
    if (product) {
      const fetchDetail = async () => {
        try {
          setIsLoadingReviews(true);
          const res = await fetch(`/api/products/${product.id}`);
          if (res.ok) {
            const data = await res.json();
            if (data.reviews) {
              setReviews(data.reviews);
            }
          }
        } catch (e) {
          console.error(e);
        } finally {
          setIsLoadingReviews(false);
        }
      };
      fetchDetail();
    }
  }, [product?.id]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Product Not Found</h2>
        <button
          onClick={() => navigate('shop')}
          className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-xl text-xs font-semibold"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor);
    navigate('cart');
  };

  const handleGenerateAiSummary = async () => {
    try {
      setIsLoadingAiSummary(true);
      const res = await fetch('/api/gemini/summarize-reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id }),
      });
      if (res.ok) {
        const data = await res.json();
        setAiSummary(data);
        addToast('success', 'AI Synthesis Ready', 'Gemini synthesized customer sentiment');
      }
    } catch (e) {
      console.error(e);
      addToast('error', 'AI Summary', 'Failed to generate review synthesis');
    } finally {
      setIsLoadingAiSummary(false);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) {
      addToast('error', 'Incomplete Form', 'Please provide your name and review details');
      return;
    }

    try {
      setIsSubmittingReview(true);
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          userName: reviewerName.trim(),
          rating: reviewRating,
          title: reviewTitle.trim() || 'Verified Buyer Review',
          comment: reviewComment.trim(),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setReviews((prev) => [data.review, ...prev]);
        addToast('success', 'Review Submitted!', 'Thank you for your feedback.');
        setShowReviewForm(false);
        setReviewerName('');
        setReviewTitle('');
        setReviewComment('');
      }
    } catch (e) {
      console.error(e);
      addToast('error', 'Error', 'Failed to submit review');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div id="product-detail-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-12">
      {/* Breadcrumbs & Back Navigation */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-2 flex-wrap">
          <button onClick={() => navigate('home')} className="hover:text-slate-900 transition-colors">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={() => navigate('shop')} className="hover:text-slate-900 transition-colors">
            Shop
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="capitalize text-slate-600 font-medium">{product.category}</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 font-semibold truncate max-w-xs">{product.name}</span>
        </div>

        <button
          onClick={() => navigate('shop')}
          className="hidden sm:flex items-center gap-1 text-indigo-600 hover:text-indigo-700 font-semibold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Catalog</span>
        </button>
      </div>

      {/* Main Product Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Gallery (7 cols on lg) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-4/3 rounded-3xl bg-slate-100 overflow-hidden border border-slate-200/80 shadow-xs">
            <img
              src={product.images[selectedImageIdx] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center transition-all duration-300"
            />
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-lg shadow-md">
                Save {discountPercent}% OFF
              </span>
            )}
            {product.isNew && (
              <span className="absolute top-4 right-4 bg-slate-900 text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg shadow-md">
                New Release
              </span>
            )}
          </div>

          {/* Thumbnail Strip */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                    selectedImageIdx === idx
                      ? 'border-indigo-600 ring-2 ring-indigo-500/20 scale-105'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Features Highlights List */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 mt-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Key Engineering Features
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {product.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Purchase Controls (5 cols on lg) */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                {product.brand}
              </span>
              <button
                onClick={() => toggleWishlist(product.id)}
                className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-rose-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100"
              >
                <Heart
                  className={`w-4 h-4 ${inWishlist ? 'text-rose-500 fill-rose-500' : ''}`}
                />
                <span>{inWishlist ? 'Saved' : 'Wishlist'}</span>
              </button>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 leading-tight">
              {product.name}
            </h1>

            {/* Rating and review counter */}
            <div className="flex items-center gap-2 mt-2 text-xs">
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
              </div>
              <span className="text-slate-400">
                ({product.reviewCount} customer ratings)
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-emerald-600 font-semibold">
                {product.stock > 5 ? 'In Stock (Ready to Dispatch)' : `Only ${product.stock} units remaining`}
              </span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex items-baseline justify-between">
            <div className="flex items-baseline gap-2.5">
              <span className="text-3xl font-extrabold text-slate-900">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-slate-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[11px] text-emerald-700 bg-emerald-100 font-semibold px-2 py-0.5 rounded-full">
              Free Express Shipping
            </span>
          </div>

          {/* Long Description */}
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {product.longDescription}
          </p>

          {/* Color/Variant Selection */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-2">
                Color Finish: <span className="font-medium text-slate-500">{selectedColor}</span>
              </label>
              <div className="flex gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                      selectedColor === c.name
                        ? 'border-indigo-600 bg-indigo-50/60 text-indigo-900 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-slate-300 shadow-2xs"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Stepper & Add to Cart Controls */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-2.5 text-slate-600 hover:bg-slate-200 text-sm font-bold transition-colors"
                >
                  -
                </button>
                <span className="px-4 text-xs font-bold text-slate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="px-3.5 py-2.5 text-slate-600 hover:bg-slate-200 text-sm font-bold transition-colors"
                >
                  +
                </button>
              </div>

              <button
                id="product-detail-add-cart-btn"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  isAdded
                    ? 'bg-emerald-600 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/20'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart ({formatPrice(product.price * quantity)})</span>
                  </>
                )}
              </button>
            </div>

            <button
              id="product-detail-buy-now-btn"
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="w-full py-3 rounded-xl text-xs sm:text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white transition-colors shadow-xs"
            >
              Instant Checkout (Buy Now)
            </button>
          </div>

          {/* Guarantee Badges */}
          <div className="pt-6 border-t border-slate-200 space-y-3 text-xs text-slate-600">
            <div className="flex items-center gap-3">
              <Truck className="w-4 h-4 text-indigo-600 flex-shrink-0" />
              <span>Complimentary insured air shipping dispatched within 24 hours</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>2-Year Comprehensive Hardware Warranty included</span>
            </div>
            <div className="flex items-center gap-3">
              <RotateCcw className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span>30-Day No-Questions-Asked Return Policy</span>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications Table */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs">
        <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
          <span>Technical Specifications</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
          {Object.entries(product.specifications).map(([key, value]) => (
            <div
              key={key}
              className="flex items-center justify-between py-2.5 border-b border-slate-100 text-xs sm:text-sm"
            >
              <span className="font-semibold text-slate-500">{key}</span>
              <span className="font-medium text-slate-900 text-right">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Gemini AI Customer Sentiment Synthesis & Reviews */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">
              Customer Reviews & Verified Feedback
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Based on {reviews.length || product.reviewCount} verified international buyer reviews.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={handleGenerateAiSummary}
              disabled={isLoadingAiSummary}
              className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-xs transition-all disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{isLoadingAiSummary ? 'Analyzing with Gemini...' : 'Synthesize AI Review Insights'}</span>
            </button>

            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Write a Review</span>
            </button>
          </div>
        </div>

        {/* Gemini AI Synthesized Insights Panel */}
        {aiSummary && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-lg border border-indigo-700/50 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-300 animate-spin-slow" />
                <h4 className="text-sm font-bold uppercase tracking-wider text-indigo-200">
                  Gemini 3.7 AI Sentiment Consensus
                </h4>
              </div>
              <div className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold px-2.5 py-1 rounded-full">
                {aiSummary.recommendationScore}% Positive Recommendation
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {aiSummary.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-indigo-800/60">
              <div>
                <span className="text-xs font-bold text-emerald-400 block mb-1.5">Top Pros:</span>
                <ul className="space-y-1 text-xs text-slate-300">
                  {aiSummary.pros.map((p, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="text-xs font-bold text-amber-400 block mb-1.5">Considerations:</span>
                <ul className="space-y-1 text-xs text-slate-300">
                  {aiSummary.cons.map((c, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {/* Write a Review Form */}
        {showReviewForm && (
          <form
            onSubmit={handleSubmitReview}
            className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4"
          >
            <h4 className="text-sm font-bold text-slate-900">Share Your Experience</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Your Name</label>
                <input
                  type="text"
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="e.g. Alex M., Senior Developer"
                  required
                  className="w-full bg-white border border-slate-200 text-xs sm:text-sm px-3 py-2 rounded-xl focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Rating</label>
                <select
                  value={reviewRating}
                  onChange={(e) => setReviewRating(Number(e.target.value))}
                  className="w-full bg-white border border-slate-200 text-xs sm:text-sm px-3 py-2 rounded-xl focus:outline-none focus:border-indigo-500"
                >
                  <option value={5}>★★★★★ (5 Stars - Exceptional)</option>
                  <option value={4}>★★★★☆ (4 Stars - Great)</option>
                  <option value={3}>★★★☆☆ (3 Stars - Average)</option>
                  <option value={2}>★★☆☆☆ (2 Stars - Below Average)</option>
                  <option value={1}>★☆☆☆☆ (1 Star - Poor)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Review Title</label>
              <input
                type="text"
                value={reviewTitle}
                onChange={(e) => setReviewTitle(e.target.value)}
                placeholder="e.g. Perfect for deep focus and travel"
                className="w-full bg-white border border-slate-200 text-xs sm:text-sm px-3 py-2 rounded-xl focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Your Review</label>
              <textarea
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                rows={3}
                placeholder="What did you like or dislike about the ergonomics, battery, sound, and build quality?"
                required
                className="w-full bg-white border border-slate-200 text-xs sm:text-sm p-3 rounded-xl focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowReviewForm(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmittingReview}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs"
              >
                {isSubmittingReview ? 'Submitting...' : 'Post Verified Review'}
              </button>
            </div>
          </form>
        )}

        {/* Existing Reviews List */}
        <div className="space-y-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="border-b border-slate-100 last:border-0 pb-6 space-y-2 text-xs sm:text-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900">{rev.userName}</span>
                  {rev.verifiedPurchase && (
                    <span className="bg-emerald-50 text-emerald-700 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-emerald-200">
                      Verified Buyer
                    </span>
                  )}
                </div>
                <span className="text-xs text-slate-400">{rev.date}</span>
              </div>

              <div className="flex items-center gap-1 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < rev.rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-200 fill-slate-200'
                    }`}
                  />
                ))}
                <span className="text-xs font-bold text-slate-900 ml-1.5">{rev.title}</span>
              </div>

              <p className="text-slate-600 leading-relaxed">{rev.comment}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Related Products Carousel */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6 pt-6">
          <h3 className="text-xl font-extrabold text-slate-900">
            Complete Your Setup with Related Gear
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
