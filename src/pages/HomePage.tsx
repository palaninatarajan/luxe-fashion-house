import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const HomePage: React.FC = () => {
  const newArrivals = PRODUCTS.filter((p) => p.tags.includes('new-arrival')).slice(0, 4);
  const trending = PRODUCTS.filter((p) => p.tags.includes('trending')).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.tags.includes('best-seller')).slice(0, 4);
  const exclusiveOffers = PRODUCTS.filter((p) => p.tags.includes('exclusive-offer')).slice(0, 4);

  return (
    <div className="bg-[#FAF8F5]">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-[#0B0B0C] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1800&q=85"
          alt="LUXE Luxury Fashion Editorial"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0C]/90 via-[#0B0B0C]/55 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-24 w-full">
          <div className="max-w-2xl animate-fade-up">
            <p className="text-[11px] uppercase tracking-[0.35em] text-[#C5A059] mb-5">
              Autumn / Winter Atelier Collection
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-[#FAF8F5] tracking-wide leading-[1.06] mb-6">
              ELEVATE YOUR EVERYDAY.
            </h1>
            <p className="text-base sm:text-lg text-[#D6CFC3] font-light tracking-wide leading-relaxed mb-10 max-w-xl">
              Discover timeless fashion. Experience modern luxury.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/men"
                className="bg-[#FAF8F5] hover:bg-[#C5A059] text-[#0B0B0C] hover:text-white px-8 py-4 text-xs uppercase tracking-[0.24em] font-medium transition-colors flex items-center gap-2.5"
              >
                <span>Shop Men</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/women"
                className="border border-[#FAF8F5]/60 hover:border-[#C5A059] hover:bg-[#C5A059] text-[#FAF8F5] px-8 py-4 text-xs uppercase tracking-[0.24em] font-medium transition-colors flex items-center gap-2.5"
              >
                <span>Shop Women</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A059] mb-2">
              Curated Houses
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0B0B0C]">
              Featured Collections
            </h2>
          </div>
          <Link
            to="/collections"
            className="text-xs uppercase tracking-[0.2em] text-[#0B0B0C] hover:text-[#C5A059] flex items-center gap-2 transition-colors"
          >
            <span>Explore All Collections</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Men’s Tailoring',
              subtitle: 'Savile & Milanese Cuts',
              image:
                'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
              to: '/men',
            },
            {
              title: 'Women’s Evening',
              subtitle: 'Mulberry Silk & Drape',
              image:
                'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
              to: '/women',
            },
            {
              title: 'Heritage Zari',
              subtitle: 'Handloom Sarees & Bandhgalas',
              image:
                'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
              to: '/collections',
            },
            {
              title: 'Noir Outerwear',
              subtitle: 'Cashmere & Bouclé',
              image:
                'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=800&q=80',
              to: '/collections',
            },
          ].map((col) => (
            <Link
              key={col.title}
              to={col.to}
              className="group relative aspect-[3/4] overflow-hidden bg-[#0B0B0C]"
            >
              <img
                src={col.image}
                alt={col.title}
                loading="lazy"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-[#FAF8F5]">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] mb-1">
                  {col.subtitle}
                </p>
                <h3 className="font-serif text-2xl">{col.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="bg-[#F3EFE8] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A059] mb-2">
                Just Landed
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#0B0B0C]">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/women"
              className="text-xs uppercase tracking-[0.2em] text-[#0B0B0C] hover:text-[#C5A059] flex items-center gap-2"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A059] mb-2">
              In High Demand
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0B0B0C]">
              Trending Products
            </h2>
          </div>
          <Link
            to="/men"
            className="text-xs uppercase tracking-[0.2em] text-[#0B0B0C] hover:text-[#C5A059] flex items-center gap-2"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trending.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Exclusive Offers Banner */}
      <section className="bg-[#0B0B0C] text-[#FAF8F5] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A059] mb-2 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Private Privilege</span>
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl">
                Exclusive Offers
              </h2>
            </div>
            <p className="text-sm text-[#9A9AA3] max-w-md">
              Limited-time atelier pricing on signature cashmere coats, handloom
              sarees, and tailored essentials.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {exclusiveOffers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A059] mb-2">
              House Icons
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0B0B0C]">
              Best Sellers
            </h2>
          </div>
          <Link
            to="/collections"
            className="text-xs uppercase tracking-[0.2em] text-[#0B0B0C] hover:text-[#C5A059] flex items-center gap-2"
          >
            <span>Explore Icons</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
