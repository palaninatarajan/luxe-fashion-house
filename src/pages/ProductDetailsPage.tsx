import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Minus, Plus, ArrowLeft, ShieldCheck, Truck } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImage(0);
    setSelectedSize(product.sizes[0]);
    setSelectedColor(product.colors[0]);
    setQuantity(1);
    window.scrollTo(0, 0);
  }, [product]);

  const wishlisted = isInWishlist(product.id);
  const relatedProducts = PRODUCTS.filter(
    (p) => p.gender === product.gender && p.id !== product.id
  ).slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    navigate('/cart');
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-10 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#6B6B73]">
          <Link to="/" className="hover:text-[#0B0B0C] flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <Link
            to={product.gender === 'men' ? '/men' : '/women'}
            className="hover:text-[#0B0B0C]"
          >
            {product.gender === 'men' ? 'Men' : 'Women'}
          </Link>
          <span>/</span>
          <span className="text-[#0B0B0C]">{product.name}</span>
        </div>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:w-24 shrink-0">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-[3/4] w-20 sm:w-full overflow-hidden border transition-all cursor-pointer ${
                    selectedImage === idx
                      ? 'border-[#0B0B0C] ring-1 ring-[#0B0B0C]'
                      : 'border-[#E6E0D6] opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="flex-1 aspect-[3/4] bg-[#F3EFE8] overflow-hidden border border-[#E6E0D6]">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Details */}
          <div className="lg:col-span-5 flex flex-col">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A059] mb-2">
              {product.brand} · {product.category}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#0B0B0C] mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-5">
              <div className="flex items-center text-[#C5A059]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#C5A059]" />
                ))}
              </div>
              <span className="text-xs text-[#6B6B73]">
                {product.rating.toFixed(1)} ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Pricing */}
            <div className="flex items-baseline gap-3 pb-6 border-b border-[#E6E0D6]">
              <span className="text-2xl font-medium text-[#0B0B0C]">
                \${product.price.toLocaleString()}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-base text-[#6B6B73] line-through">
                    \${product.originalPrice.toLocaleString()}
                  </span>
                  <span className="text-xs uppercase tracking-[0.15em] text-[#C5A059] font-medium">
                    Save {product.discountPercent}%
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-[#4A4A50] leading-relaxed py-6 border-b border-[#E6E0D6]">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="py-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#0B0B0C] mb-3">
                Color: <span className="text-[#6B6B73]">{selectedColor.name}</span>
              </p>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    aria-label={color.name}
                    className={`w-8 h-8 rounded-full border transition-all cursor-pointer ${
                      selectedColor.name === color.name
                        ? 'ring-2 ring-[#0B0B0C] ring-offset-2 ring-offset-[#FAF8F5]'
                        : 'border-[#D6CFC3]'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="pb-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#0B0B0C] mb-3">
                Select Size
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[48px] px-4 py-2.5 text-xs uppercase tracking-[0.15em] border transition-colors cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#0B0B0C] text-[#FAF8F5] border-[#0B0B0C]'
                        : 'bg-white text-[#0B0B0C] border-[#E6E0D6] hover:border-[#0B0B0C]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-[#E6E0D6] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-3.5 text-[#0B0B0C] hover:text-[#C5A059] cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-3.5 text-[#0B0B0C] hover:text-[#C5A059] cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addToCart(product, selectedSize, selectedColor, quantity)
                  }
                  className="flex-1 bg-[#0B0B0C] hover:bg-[#C5A059] text-[#FAF8F5] py-4 text-xs uppercase tracking-[0.22em] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label="Wishlist"
                  className="p-4 border border-[#E6E0D6] bg-white hover:border-[#C5A059] transition-colors cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      wishlisted
                        ? 'fill-[#C5A059] text-[#C5A059]'
                        : 'text-[#0B0B0C]'
                    }`}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full border border-[#0B0B0C] hover:bg-[#0B0B0C] text-[#0B0B0C] hover:text-[#FAF8F5] py-4 text-xs uppercase tracking-[0.22em] font-medium transition-colors cursor-pointer"
              >
                Buy Now
              </button>
            </div>

            {/* Fabric & Care */}
            <div className="mt-8 pt-6 border-t border-[#E6E0D6] space-y-3 text-xs text-[#6B6B73]">
              <p>
                <strong className="text-[#0B0B0C] uppercase tracking-wider">
                  Composition:
                </strong>{' '}
                {product.fabric}
              </p>
              <p>
                <strong className="text-[#0B0B0C] uppercase tracking-wider">
                  Care:
                </strong>{' '}
                {product.care}
              </p>
              <div className="flex items-center gap-6 pt-3 text-[#0B0B0C]">
                <span className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#C5A059]" />
                  Complimentary Express Shipping
                </span>
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                  Authenticity Guaranteed
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-24 pt-16 border-t border-[#E6E0D6]">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A059] mb-2">
              Complete The Look
            </p>
            <h2 className="font-serif text-3xl text-[#0B0B0C] mb-10">
              Related Pieces
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
