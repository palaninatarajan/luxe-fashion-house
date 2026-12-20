import React, { useState, useMemo } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

const SUGGESTED_KEYWORDS = [
  'Silk',
  'Cashmere',
  'Saree',
  'Bandhgala',
  'Linen',
  'Blazer',
  'LUXE ATELIER',
];

export const SearchPage: React.FC = () => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-14 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A059] mb-2">
            Search Archive
          </p>
          <h1 className="font-serif text-4xl text-[#0B0B0C] mb-6">
            Discover LUXE
          </h1>

          <div className="relative">
            <SearchIcon className="w-5 h-5 text-[#6B6B73] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by product name, category, brand, or keyword..."
              className="w-full bg-white border border-[#E6E0D6] pl-12 pr-12 py-4 text-sm text-[#0B0B0C] placeholder:text-[#6B6B73] focus:outline-none focus:border-[#C5A059]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B6B73] hover:text-[#0B0B0C] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {SUGGESTED_KEYWORDS.map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => setQuery(kw)}
                className="px-3.5 py-1.5 text-[11px] uppercase tracking-[0.15em] bg-white border border-[#E6E0D6] text-[#6B6B73] hover:text-[#0B0B0C] hover:border-[#C5A059] transition-colors cursor-pointer"
              >
                {kw}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6 text-xs uppercase tracking-[0.2em] text-[#6B6B73]">
          {results.length} {results.length === 1 ? 'result' : 'results'} found
        </div>

        {results.length === 0 ? (
          <div className="bg-white border border-[#E6E0D6] p-14 text-center">
            <p className="font-serif text-2xl text-[#0B0B0C] mb-2">
              No pieces matched &ldquo;{query}&rdquo;
            </p>
            <p className="text-sm text-[#6B6B73]">
              Try searching for silk, cashmere, saree, blazer, or linen.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
