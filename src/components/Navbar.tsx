import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Men', to: '/men' },
  { label: 'Women', to: '/women' },
  { label: 'Collections', to: '/collections' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const { cartCount, wishlist } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E6E0D6]">
      {/* Top announcement bar */}
      <div className="bg-[#0B0B0C] text-[#FAF8F5] text-[11px] tracking-[0.22em] uppercase text-center py-2 px-4">
        Complimentary Worldwide Express Delivery on Orders Over \$350
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 -ml-2 text-[#0B0B0C] hover:text-[#C5A059] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Brand Logo */}
          <Link to="/" className="flex flex-col items-center lg:items-start group">
            <span className="font-serif text-2xl sm:text-3xl tracking-[0.28em] font-semibold text-[#0B0B0C] group-hover:text-[#C5A059] transition-colors">
              LUXE
            </span>
            <span className="text-[9px] tracking-[0.35em] uppercase text-[#6B6B73] -mt-0.5">
              The Fashion House
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-xs uppercase tracking-[0.18em] py-1 transition-colors relative ${
                    isActive
                      ? 'text-[#0B0B0C] font-medium after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1.5px] after:bg-[#C5A059]'
                      : 'text-[#6B6B73] hover:text-[#0B0B0C]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Utility Icons */}
          <div className="flex items-center space-x-5">
            <Link
              to="/search"
              aria-label="Search"
              className={`p-1.5 transition-colors ${
                location.pathname === '/search'
                  ? 'text-[#C5A059]'
                  : 'text-[#0B0B0C] hover:text-[#C5A059]'
              }`}
            >
              <Search className="w-[19px] h-[19px] stroke-[1.5]" />
            </Link>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative p-1.5 text-[#0B0B0C] hover:text-[#C5A059] transition-colors"
            >
              <Heart className="w-[19px] h-[19px] stroke-[1.5]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-1 w-4 h-4 rounded-full bg-[#C5A059] text-white text-[10px] font-medium flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              aria-label="Shopping Bag"
              className="relative p-1.5 text-[#0B0B0C] hover:text-[#C5A059] transition-colors"
            >
              <ShoppingBag className="w-[19px] h-[19px] stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-1 w-4 h-4 rounded-full bg-[#0B0B0C] text-[#FAF8F5] text-[10px] font-medium flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-t border-[#E6E0D6] px-6 py-6 space-y-4">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block text-sm uppercase tracking-[0.2em] py-2 border-b border-[#E6E0D6]/60 ${
                  isActive ? 'text-[#C5A059] font-medium' : 'text-[#0B0B0C]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};
