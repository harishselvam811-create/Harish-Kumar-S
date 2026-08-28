import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { FilterState } from '../types';
import { ProductCard } from '../components/ProductCard';
import {
  Search,
  SlidersHorizontal,
  Grid3X3,
  List,
  RotateCcw,
  X,
  Star,
  Check,
  ChevronDown,
  PackageX,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ShopPage: React.FC = () => {
  const { products, filterState, setFilterState, resetFilters, formatPrice } = useStore();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'audio', label: 'High-Res Audio' },
    { id: 'wearables', label: 'Wearables & Health' },
    { id: 'workspace', label: 'Workspace & Keyboards' },
    { id: 'cameras', label: 'Optics & 4K' },
    { id: 'smart-home', label: 'Smart Lighting' },
    { id: 'accessories', label: 'Fast Qi2 Chargers' },
  ];

  const allAvailableTags = useMemo(() => {
    const tagsSet = new Set<string>();
    products.forEach((p) => p.tags.forEach((t) => tagsSet.add(t)));
    return Array.from(tagsSet);
  }, [products]);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (filterState.category && filterState.category !== 'all') {
      list = list.filter((p) => p.category === filterState.category);
    }

    if (filterState.search) {
      const q = filterState.search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    list = list.filter((p) => p.price >= filterState.minPrice && p.price <= filterState.maxPrice);

    if (filterState.minRating > 0) {
      list = list.filter((p) => p.rating >= filterState.minRating);
    }

    if (filterState.inStockOnly) {
      list = list.filter((p) => p.stock > 0);
    }

    if (filterState.tags.length > 0) {
      list = list.filter((p) => filterState.tags.some((t) => p.tags.includes(t)));
    }

    switch (filterState.sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'featured':
      default:
        list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }

    return list;
  }, [products, filterState]);

  const toggleTag = (tag: string) => {
    setFilterState((prev) => {
      const exists = prev.tags.includes(tag);
      return {
        ...prev,
        tags: exists ? prev.tags.filter((t) => t !== tag) : [...prev.tags, tag],
      };
    });
  };

  const activeFiltersCount =
    (filterState.category !== 'all' ? 1 : 0) +
    (filterState.search ? 1 : 0) +
    (filterState.minRating > 0 ? 1 : 0) +
    (filterState.inStockOnly ? 1 : 0) +
    (filterState.maxPrice < 1000 ? 1 : 0) +
    filterState.tags.length;

  const FilterSidebarContent = (
    <div className="space-y-6 text-slate-800 text-xs sm:text-sm">
      {/* Category List */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          Categories
        </h4>
        <div className="space-y-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterState((prev) => ({ ...prev, category: cat.id }))}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors flex items-center justify-between ${
                filterState.category === cat.id
                  ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span>{cat.label}</span>
              {cat.id === 'all' && (
                <span className={`text-[10px] ${filterState.category === 'all' ? 'text-indigo-200' : 'text-slate-400'}`}>
                  {products.length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="pt-4 border-t border-slate-200/80">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Price Range
          </h4>
          <span className="text-xs font-bold text-indigo-600">
            Up to {formatPrice(filterState.maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min="50"
          max="1000"
          step="25"
          value={filterState.maxPrice}
          onChange={(e) =>
            setFilterState((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))
          }
          className="w-full accent-indigo-600 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-600 mt-1 font-medium">
          <span>{formatPrice(0)}</span>
          <span>{formatPrice(1000)}</span>
        </div>
      </div>

      {/* Customer Rating Filter */}
      <div className="pt-4 border-t border-slate-200/80">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          Rating
        </h4>
        <div className="space-y-1.5">
          {[4.8, 4.5, 4.0].map((ratingVal) => (
            <button
              key={ratingVal}
              onClick={() =>
                setFilterState((prev) => ({
                  ...prev,
                  minRating: prev.minRating === ratingVal ? 0 : ratingVal,
                }))
              }
              className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs transition-colors ${
                filterState.minRating === ratingVal
                  ? 'bg-amber-50 text-amber-900 border border-amber-300 font-semibold'
                  : 'hover:bg-slate-100 text-slate-600'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{ratingVal} Stars & Above</span>
              </div>
              {filterState.minRating === ratingVal && <Check className="w-3.5 h-3.5 text-amber-600" />}
            </button>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="pt-4 border-t border-slate-200/80">
        <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 select-none">
          <input
            type="checkbox"
            checked={filterState.inStockOnly}
            onChange={(e) =>
              setFilterState((prev) => ({ ...prev, inStockOnly: e.target.checked }))
            }
            className="w-4 h-4 rounded text-indigo-600 accent-indigo-600 cursor-pointer"
          />
          <span>In Stock Only</span>
        </label>
      </div>

      {/* Tags Filter */}
      <div className="pt-4 border-t border-slate-200/80">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          Features & Tags
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {allAvailableTags.map((tag) => {
            const isSelected = filterState.tags.includes(tag);
            return (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`text-[11px] px-2.5 py-1 rounded-lg font-medium transition-all ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Reset Button */}
      {activeFiltersCount > 0 && (
        <button
          onClick={resetFilters}
          className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors mt-4"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset All Filters ({activeFiltersCount})</span>
        </button>
      )}
    </div>
  );

  return (
    <div id="shop-page-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Top Header / Search / Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Product Catalog
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Showing {filteredProducts.length} high-fidelity products engineered for modern workflows.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search bar */}
          <div className="relative flex-1 sm:w-64">
            <input
              type="text"
              value={filterState.search}
              onChange={(e) => setFilterState((prev) => ({ ...prev, search: e.target.value }))}
              placeholder="Search catalog..."
              className="w-full bg-white text-slate-900 placeholder:text-slate-600 text-xs sm:text-sm pl-9 pr-8 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 shadow-2xs"
            />
            <Search className="w-4 h-4 text-slate-600 absolute left-3 top-1/2 -translate-y-1/2" />
            {filterState.search && (
              <button
                onClick={() => setFilterState((prev) => ({ ...prev, search: '' }))}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={filterState.sortBy}
              onChange={(e) =>
                setFilterState((prev) => ({
                  ...prev,
                  sortBy: e.target.value as FilterState['sortBy'],
                }))
              }
              className="appearance-none bg-white text-slate-700 text-xs font-semibold pl-3 pr-8 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer shadow-2xs"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">New Arrivals</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* View Mode Toggle */}
          <div className="hidden sm:flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-2xs">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:text-slate-700'
              }`}
              title="Grid View"
              aria-label="Grid View"
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:text-slate-700'
              }`}
              title="List View"
              aria-label="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Filter Button */}
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden bg-white border border-slate-200 text-slate-700 text-xs font-semibold px-3 py-2.5 rounded-xl flex items-center gap-1.5 shadow-2xs"
          >
            <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
            <span>Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
          </button>
        </div>
      </div>

      {/* Main Grid & Sidebar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-8">
        {/* Desktop Left Sidebar */}
        <aside className="hidden lg:block lg:col-span-1">
          <div className="sticky top-28 bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
                <span>Filter Catalog</span>
              </h3>
              {activeFiltersCount > 0 && (
                <button
                  onClick={resetFilters}
                  className="text-xs text-indigo-600 hover:text-indigo-700 font-semibold"
                >
                  Clear All
                </button>
              )}
            </div>
            {FilterSidebarContent}
          </div>
        </aside>

        {/* Product Grid / List Section */}
        <main className="lg:col-span-3">
          {/* Active filter badges */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="text-xs font-semibold text-slate-600">Active Filters:</span>
              {filterState.category !== 'all' && (
                <span className="inline-flex items-center gap-1 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-medium px-2.5 py-1 rounded-full">
                  Category: {filterState.category}
                  <button
                    onClick={() => setFilterState((prev) => ({ ...prev, category: 'all' }))}
                    className="hover:text-indigo-900"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filterState.search && (
                <span className="inline-flex items-center gap-1 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-medium px-2.5 py-1 rounded-full">
                  Keyword: "{filterState.search}"
                  <button
                    onClick={() => setFilterState((prev) => ({ ...prev, search: '' }))}
                    className="hover:text-indigo-900"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filterState.minRating > 0 && (
                <span className="inline-flex items-center gap-1 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium px-2.5 py-1 rounded-full">
                  Rating ≥ {filterState.minRating}★
                  <button
                    onClick={() => setFilterState((prev) => ({ ...prev, minRating: 0 }))}
                    className="hover:text-amber-900"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filterState.tags.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 bg-slate-100 border border-slate-200 text-slate-700 text-xs font-medium px-2.5 py-1 rounded-full"
                >
                  #{t}
                  <button onClick={() => toggleTag(t)} className="hover:text-slate-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}

          {/* Render Products */}
          {filteredProducts.length > 0 ? (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                  : 'space-y-4'
              }
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} viewMode={viewMode} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-4 max-w-md mx-auto my-12 shadow-xs">
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
                <PackageX className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No matching products found</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Try loosening your search terms, increasing the maximum price range, or clearing active category filters.
              </p>
              <button
                onClick={resetFilters}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-colors shadow-xs"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filters Slide-over Modal */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs"
            />
            <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                className="w-screen max-w-xs bg-white shadow-2xl p-6 overflow-y-auto"
              >
                <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
                  <h3 className="text-base font-bold text-slate-900">Filter Products</h3>
                  <button
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                {FilterSidebarContent}
                <div className="mt-8 pt-4 border-t border-slate-200">
                  <button
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl text-xs"
                  >
                    Show {filteredProducts.length} Results
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
