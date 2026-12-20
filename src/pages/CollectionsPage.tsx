import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

const BRANDS = [
  'All Houses',
  'LUXE ATELIER',
  'LUXE NOIR',
  'LUXE HERITAGE',
  'LUXE ESSENTIALS',
];

export const CollectionsPage: React.FC = () => {
  const [selectedBrand, setSelectedBrand] = useState('All Houses');

  const filtered =
    selectedBrand === 'All Houses'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.brand === selectedBrand);

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <div className="bg-[#0B0B0C] text-[#FAF8F5] py-16 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A059] mb-2">
            Seasonal Lookbook
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal">
            The LUXE Collections
          </h1>
          <p className="text-sm text-[#9A9AA3] mt-3 max-w-xl">
            Explore our four signature sub-houses: Atelier, Noir, Heritage, and
            Essentials.
          </p>
        </div>
      </div>

      <div className="border-b border-[#E6E0D6] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex items-center gap-3 overflow-x-auto">
          {BRANDS.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => setSelectedBrand(brand)}
              className={`px-5 py-2 text-xs uppercase tracking-[0.18em] whitespace-nowrap transition-colors cursor-pointer ${
                selectedBrand === brand
                  ? 'bg-[#0B0B0C] text-[#FAF8F5]'
                  : 'bg-[#FAF8F5] text-[#6B6B73] hover:text-[#0B0B0C] border border-[#E6E0D6]'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
