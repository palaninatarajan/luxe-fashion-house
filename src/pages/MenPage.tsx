import React, { useState } from 'react';
import { PRODUCTS, MEN_CATEGORIES } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const MenPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const menProducts = PRODUCTS.filter((p) => p.gender === 'men');
  const filtered =
    activeCategory === 'All'
      ? menProducts
      : menProducts.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Page Header */}
      <div className="bg-[#0B0B0C] text-[#FAF8F5] py-16 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A059] mb-2">
            LUXE Menswear
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal">
            Men&apos;s Collection
          </h1>
          <p className="text-sm text-[#9A9AA3] mt-3 max-w-xl">
            Architectural tailoring, Italian silk-cotton shirting, and heritage
            Bandhgalas crafted for modern distinction.
          </p>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="border-b border-[#E6E0D6] bg-white sticky top-[113px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex items-center gap-3 overflow-x-auto">
          {MEN_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 text-xs uppercase tracking-[0.18em] whitespace-nowrap transition-colors cursor-pointer ${
                activeCategory === category
                  ? 'bg-[#0B0B0C] text-[#FAF8F5]'
                  : 'bg-[#FAF8F5] text-[#6B6B73] hover:text-[#0B0B0C] border border-[#E6E0D6]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="flex items-center justify-between mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[#6B6B73]">
            Showing {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
