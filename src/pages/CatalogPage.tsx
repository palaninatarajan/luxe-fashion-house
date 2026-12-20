import React, { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { Gender, MenCategory, WomenCategory } from '../types';
import { ProductCard } from '../components/ProductCard';

interface CatalogPageProps {
  gender: Gender;
}

const MEN_CATEGORIES: ('All' | MenCategory)[] = [
  'All',
  'Shirts',
  'T-Shirts',
  'Trousers',
  'Jackets',
  'Ethnic Wear',
];

const WOMEN_CATEGORIES: ('All' | WomenCategory)[] = [
  'All',
  'Dresses',
  'Tops',
  'Sarees',
  'Co-ord Sets',
  'Jackets',
];

export const CatalogPage: React.FC<CatalogPageProps> = ({ gender }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const categories = gender === 'men' ? MEN_CATEGORIES : WOMEN_CATEGORIES;

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => p.gender === gender);
    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [gender, selectedCategory, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {/* Header */}
      <div className="border-b border-[#E5DFD5] pb-10 mb-10">
        <p className="text-[11px] tracking-[0.26em] uppercase text-[#A8894B] mb-2">
          LUXE – {gender === 'men' ? "Men's Atelier" : "Women's Couture"}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#0E0E0E]">
          {gender === 'men' ? "Men's Collection" : "Women's Collection"}
        </h1>
        <p className="text-sm text-[#6E6A63] mt-3 max-w-2xl">
          {gender === 'men'
            ? 'Precision-cut shirts, mercerized essentials, Italian wool trousers, and heritage Bandhgalas.'
            : 'Fluid silk gowns, artisanal Kanjivaram sarees, tailored co-ord sets, and Parisian bouclé jackets.'}
        </p>
      </div>

      {/* Filters & Sort */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs tracking-[0.18em] uppercase border transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#0E0E0E] text-[#FAF8F5] border-[#0E0E0E]'
                  : 'bg-white text-[#6E6A63] border-[#E5DFD5] hover:border-[#0E0E0E] hover:text-[#0E0E0E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          className="bg-white border border-[#E5DFD5] px-4 py-2.5 text-xs tracking-[0.15em] uppercase text-[#0E0E0E] focus:outline-none focus:border-[#C6A769]"
        >
          <option value="featured">Sort: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
