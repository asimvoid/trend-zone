import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import Card from '../components/Card';
import { fetchProducts, getCategories } from '../api/products';

function Shop() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [maxPrice, setMaxPrice] = useState(250);
  const [sortBy, setSortBy] = useState('newest');
  const [mobileFilters, setMobileFilters] = useState(false);
  const categories = getCategories();

  const { data: products = [], isLoading, isError } = useQuery({
    queryKey: ['products', { category, search, maxPrice: Number(maxPrice), sortBy }],
    queryFn: () => fetchProducts({ category, search, maxPrice: Number(maxPrice), sortBy }),
    keepPreviousData: true,
  });

  const clearFilters = () => {
    setSearch('');
    setCategory('All');
    setMaxPrice(250);
    setSortBy('newest');
  };

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label className="block text-sm font-bold mb-2">Search</label>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
          <input
            type="text"
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-transparent text-sm focus:outline-none focus:border-amber-500 transition-colors"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-bold mb-3">Category</label>
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                category === cat
                  ? 'bg-black dark:bg-white text-white dark:text-black'
                  : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className="block text-sm font-bold mb-2">Max Price: <span className="text-amber-500">${maxPrice}</span></label>
        <input
          type="range"
          min="10"
          max="250"
          step="10"
          className="w-full accent-amber-500"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>$10</span>
          <span>$250</span>
        </div>
      </div>

      {/* Clear */}
      <button
        onClick={clearFilters}
        className="w-full py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      >
        Clear All Filters
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-slate-500 dark:text-slate-400 mb-6 flex items-center gap-2">
        <Link to="/" className="hover:text-amber-500 transition-colors">Home</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-slate-100 font-medium">Shop</span>
      </nav>

      {/* Top Bar */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold">Shop All</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {isLoading ? 'Loading...' : `${products.length} products`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="hidden sm:block px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm bg-transparent focus:outline-none focus:border-amber-500"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="name">Name: A → Z</option>
          </select>
          <button
            onClick={() => setMobileFilters(!mobileFilters)}
            className="lg:hidden p-2 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <span className="material-symbols-outlined">tune</span>
          </button>
        </div>
      </div>

      {/* Mobile Filters */}
      {mobileFilters && (
        <div className="lg:hidden mb-8 p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl">
          <FilterPanel />
        </div>
      )}

      <div className="flex gap-10">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-24">
            <FilterPanel />
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[3/4] bg-slate-200 dark:bg-slate-800 rounded-2xl" />
                  <div className="mt-4 h-5 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
                  <div className="mt-2 h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : isError ? (
            <div className="text-center py-20">
              <p className="text-red-500 font-medium">Something went wrong loading products.</p>
              <button onClick={clearFilters} className="mt-4 text-amber-500 underline">Try again</button>
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {products.map(product => (
                <Card key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-5xl text-slate-300 dark:text-slate-700 mb-4 block">search_off</span>
              <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">No products match your filters</p>
              <button onClick={clearFilters} className="mt-4 text-amber-500 font-semibold hover:underline">Clear all filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Shop;
