import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartPage: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, clearCart, cartSubtotal } = useStore();
  const [checkedOut, setCheckedOut] = useState(false);

  const shipping = cartSubtotal >= 350 || cartSubtotal === 0 ? 0 : 25;
  const total = cartSubtotal + shipping;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckedOut(true);
    clearCart();
  };

  if (checkedOut) {
    return (
      <div className="bg-[#FAF8F5] min-h-[75vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-[#E6E0D6] p-10 text-center">
          <CheckCircle2 className="w-12 h-12 text-[#C5A059] mx-auto mb-5" />
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A059] mb-2">
            Order Confirmed
          </p>
          <h1 className="font-serif text-3xl text-[#0B0B0C] mb-3">
            Thank You for Choosing LUXE
          </h1>
          <p className="text-sm text-[#6B6B73] leading-relaxed mb-8">
            Your bespoke order has been received by our atelier. A confirmation
            with tracking details has been dispatched to your email.
          </p>
          <Link
            to="/"
            className="inline-block bg-[#0B0B0C] hover:bg-[#C5A059] text-[#FAF8F5] px-8 py-3.5 text-xs uppercase tracking-[0.22em] transition-colors"
          >
            Return to Atelier
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-14 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A059] mb-2">
          Your Selection
        </p>
        <h1 className="font-serif text-4xl text-[#0B0B0C] mb-10">
          Shopping Bag
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white border border-[#E6E0D6] p-16 text-center">
            <ShoppingBag className="w-10 h-10 text-[#C5A059] mx-auto mb-4 stroke-[1.3]" />
            <h2 className="font-serif text-2xl text-[#0B0B0C] mb-2">
              Your shopping bag is empty
            </h2>
            <p className="text-sm text-[#6B6B73] mb-8">
              Explore our curated collections to discover timeless pieces.
            </p>
            <div className="flex justify-center gap-4">
              <Link
                to="/men"
                className="bg-[#0B0B0C] text-[#FAF8F5] px-7 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-[#C5A059] transition-colors"
              >
                Shop Men
              </Link>
              <Link
                to="/women"
                className="border border-[#0B0B0C] text-[#0B0B0C] px-7 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-[#0B0B0C] hover:text-[#FAF8F5] transition-colors"
              >
                Shop Women
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Cart Items */}
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.name}`}
                  className="bg-white border border-[#E6E0D6] p-4 sm:p-6 flex gap-5"
                >
                  <Link
                    to={`/product/${item.product.id}`}
                    className="w-24 sm:w-28 aspect-[3/4] bg-[#F3EFE8] shrink-0 overflow-hidden"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between gap-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B6B73]">
                          {item.product.brand}
                        </p>
                        <Link
                          to={`/product/${item.product.id}`}
                          className="font-serif text-xl text-[#0B0B0C] hover:text-[#C5A059]"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-[#6B6B73] mt-1">
                          Size: {item.selectedSize} · Color:{' '}
                          {item.selectedColor.name}
                        </p>
                      </div>
                      <p className="text-base font-medium text-[#0B0B0C]">
                        \${(item.product.price * item.quantity).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <div className="flex items-center border border-[#E6E0D6]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.selectedSize,
                              item.selectedColor.name,
                              item.quantity - 1
                            )
                          }
                          className="p-2 text-[#0B0B0C] hover:text-[#C5A059] cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.selectedSize,
                              item.selectedColor.name,
                              item.quantity + 1
                            )
                          }
                          className="p-2 text-[#0B0B0C] hover:text-[#C5A059] cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(
                            item.product.id,
                            item.selectedSize,
                            item.selectedColor.name
                          )
                        }
                        className="text-xs uppercase tracking-[0.15em] text-[#6B6B73] hover:text-red-700 flex items-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary & Checkout */}
            <div className="lg:col-span-4">
              <form
                onSubmit={handleCheckout}
                className="bg-white border border-[#E6E0D6] p-6 sm:p-8 sticky top-28"
              >
                <h2 className="font-serif text-2xl text-[#0B0B0C] mb-6 pb-4 border-b border-[#E6E0D6]">
                  Order Summary
                </h2>

                <div className="space-y-3 text-sm mb-6">
                  <div className="flex justify-between text-[#6B6B73]">
                    <span>Subtotal</span>
                    <span className="text-[#0B0B0C]">
                      \${cartSubtotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6B6B73]">
                    <span>Express Delivery</span>
                    <span className="text-[#0B0B0C]">
                      {shipping === 0 ? 'Complimentary' : `\$${shipping}`}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-[#E6E0D6] flex justify-between text-base font-medium text-[#0B0B0C]">
                    <span>Total</span>
                    <span>\${total.toLocaleString()}</span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    className="w-full border border-[#E6E0D6] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0B0B0C]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    className="w-full border border-[#E6E0D6] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0B0B0C]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Shipping Address"
                    className="w-full border border-[#E6E0D6] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0B0B0C]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0B0B0C] hover:bg-[#C5A059] text-[#FAF8F5] py-4 text-xs uppercase tracking-[0.22em] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
