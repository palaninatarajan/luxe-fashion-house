import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, isInWishlist, addToCart } = useStore();
  const wishlisted = isInWishlist(product.id);

  return (
    <div className="group flex flex-col bg-white border border-[#E6E0D6]/80 hover:border-[#C5A059]/60 transition-all duration-300">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#F3EFE8]">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Discount Badge */}
        {product.discountPercent > 0 && (
          <span className="absolute top-3 left-3 bg-[#0B0B0C] text-[#FAF8F5] text-[10px] tracking-[0.18em] uppercase px-2.5 py-1">
            -{product.discountPercent}%
          </span>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#0B0B0C] hover:text-[#C5A059] transition-colors shadow-sm cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${
              wishlisted ? 'fill-[#C5A059] text-[#C5A059]' : 'stroke-[1.5]'
            }`}
          />
        </button>

        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/60 via-black/30 to-transparent">
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="w-full bg-[#FAF8F5] hover:bg-[#C5A059] text-[#0B0B0C] hover:text-white py-2.5 text-[11px] uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Quick Add</span>
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#6B6B73] mb-1">
            <span>{product.brand}</span>
            <span className="flex items-center gap-1 text-[#0B0B0C]">
              <Star className="w-3 h-3 fill-[#C5A059] text-[#C5A059]" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <Link
            to={`/product/${product.id}`}
            className="font-serif text-lg text-[#0B0B0C] hover:text-[#C5A059] transition-colors line-clamp-1"
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-2.5 flex items-baseline gap-2.5">
          <span className="text-sm font-medium text-[#0B0B0C]">
            \${product.price.toLocaleString()}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-[#6B6B73] line-through">
              \${product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
