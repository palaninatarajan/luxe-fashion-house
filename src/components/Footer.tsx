import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#0B0B0C] text-[#FAF8F5] border-t border-[#232327]">
      {/* Newsletter Band */}
      <div className="border-b border-[#232327]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A059] mb-2">
              The Private List
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl font-normal tracking-wide">
              Receive Runway Invitations &amp; Private Releases
            </h3>
          </div>
          <div>
            {subscribed ? (
              <div className="flex items-center space-x-3 text-[#C5A059] text-sm tracking-wide py-3">
                <Check className="w-5 h-5" />
                <span>Welcome to LUXE. Your private invitation is confirmed.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 bg-transparent border border-[#323238] px-4 py-3.5 text-sm text-[#FAF8F5] placeholder:text-[#6B6B73] focus:outline-none focus:border-[#C5A059] transition-colors"
                />
                <button
                  type="submit"
                  className="bg-[#C5A059] hover:bg-[#A6823D] text-[#0B0B0C] px-7 py-3.5 text-xs uppercase tracking-[0.22em] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="font-serif text-2xl tracking-[0.28em] font-semibold mb-1">
            LUXE
          </div>
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#C5A059] mb-4">
            The Fashion House
          </p>
          <p className="text-sm text-[#9A9AA3] leading-relaxed">
            Crafting timeless silhouettes from the world&apos;s finest silks,
            cashmere, and handloom textiles. Designed for modern poise.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.22em] text-[#C5A059] mb-5">
            Collections
          </h4>
          <ul className="space-y-3 text-sm text-[#B8B8C0]">
            <li>
              <Link to="/men" className="hover:text-white transition-colors">
                Men&apos;s Collection
              </Link>
            </li>
            <li>
              <Link to="/women" className="hover:text-white transition-colors">
                Women&apos;s Collection
              </Link>
            </li>
            <li>
              <Link to="/collections" className="hover:text-white transition-colors">
                Seasonal Lookbook
              </Link>
            </li>
            <li>
              <Link to="/search" className="hover:text-white transition-colors">
                Search Archive
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.22em] text-[#C5A059] mb-5">
            The House
          </h4>
          <ul className="space-y-3 text-sm text-[#B8B8C0]">
            <li>
              <Link to="/about" className="hover:text-white transition-colors">
                About Us &amp; Heritage
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">
                Contact &amp; Services
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="hover:text-white transition-colors">
                Saved Wishlist
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-white transition-colors">
                Shopping Bag
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.22em] text-[#C5A059] mb-5">
            Flagship Ateliers
          </h4>
          <p className="text-sm text-[#B8B8C0] leading-relaxed mb-3">
            Paris · Milan · New York · Mumbai
          </p>
          <p className="text-xs text-[#6B6B73]">
            Concierge: concierge@luxefashionhouse.com
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#232327] py-6 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-[#6B6B73] gap-3">
          <p>© {new Date().getFullYear()} LUXE — THE FASHION HOUSE. All rights reserved.</p>
          <div className="flex space-x-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
