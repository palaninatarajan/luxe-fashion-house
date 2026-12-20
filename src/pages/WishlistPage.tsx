import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const WishlistPage: React.FC = () => {
  const { wishlist, toggleWishlist, moveWishlistToCart } = useStore();

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-14 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A059] mb-2">
          Curated Favorites
        </p>
        <h1 className="font-serif text-4xl text-[#0B0B0C] mb-10">
          Your Wishlist
        </h1>

        {wishlist.length === 0 ? (
          <div className="bg-white border border-[#E6E0D6] p-16 text-center">
            <Heart className="w-10 h-10 text-[#C5A059] mx-auto mb-4 stroke-[1.3]" />
            <h2 className="font-serif text-2xl text-[#0B0B0C] mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-sm text-[#6B6B73] mb-8">
              Save your favorite pieces here to revisit or move to your bag.
            </p>
            <Link
              to="/collections"
              className="inline-block bg-[#0B0B0C] text-[#FAF8F5] px-8 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-[#C5A059] transition-colors"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlist.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-[#E6E0D6] flex flex-col"
              >
                <Link
                  to={`/product/${product.id}`}
                  className="aspect-[3/4] bg-[#F3EFE8] overflow-hidden"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B6B73]">
                      {product.brand}
                    </p>
                    <Link
                      to={`/product/${product.id}`}
                      className="font-serif text-lg text-[#0B0B0C] hover:text-[#C5A059]"
                    >
                      {product.name}
                    </Link>
                    <p className="text-sm font-medium text-[#0B0B0C] mt-1">
                      \${product.price.toLocaleString()}
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-[#E6E0D6] flex gap-2">
                    <button
                      type="button"
                      onClick={() => moveWishlistToCart(product)}
                      className="flex-1 bg-[#0B0B0C] hover:bg-[#C5A059] text-[#FAF8F5] py-2.5 text-[11px] uppercase tracking-[0.18em] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Move to Bag</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product)}
                      aria-label="Remove from wishlist"
                      className="p-2.5 border border-[#E6E0D6] text-[#6B6B73] hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
