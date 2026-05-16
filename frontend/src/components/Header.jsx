import React, { useState } from 'react';
import { ArrowLeft, Menu, Search, X } from 'lucide-react';
import logo from '../assets/images/LOGO.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Find Pharmacy', href: '/pharmacies' },
    { label: 'Search Medicine', href: '/medicines' },
    { label: 'About', href: '/about' },
  ];

  const goBack = () => {
    if (window.history.length > 1) {
      window.history.back();
      return;
    }

    window.location.href = '/';
  };

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goBack}
              aria-label="Go back"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-400 hover:bg-slate-800 hover:text-emerald-400 transition-colors"
            >
              <ArrowLeft size={20} />
            </button>

            <img src={logo} alt="IPNS Logo" className="h-14 w-14 rounded-lg" />
          </div>

          <nav className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-300 hover:text-emerald-400 transition-colors duration-200 text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="/medicines"
              className="inline-flex items-center gap-2 px-4 py-2 border border-emerald-800 bg-emerald-950/50 hover:bg-emerald-900/50 text-emerald-400 rounded-lg font-medium transition-colors duration-200"
            >
              <Search size={18} />
              Search
            </a>

            <a
              href="/login"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors duration-200 inline-block"
            >
              Get Started
            </a>
          </div>

          <button
            type="button"
            className="md:hidden text-gray-400 hover:text-emerald-400"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* MOBILE DROPDOWN CONTAINER */}
        {isMenuOpen && (
          /* 1. Added bg-emerald-700 to make the mobile block view green */
          /* 2. Added px-4 so text doesn't touch the immediate screen edge */
          <nav className="md:hidden pb-4 px-4 space-y-2 bg-emerald-700 rounded-b-lg">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                /* 3. Changed text-gray-600 to text-white for visibility on green */
                className="block px-4 py-2 text-white hover:text-emerald-200 hover:bg-emerald-800 rounded-lg transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}

            <a
              href="/medicines"
              /* 4. Styled the mobile Search button for a dark green container layout */
              className="flex w-full items-center justify-center gap-2 px-4 py-2 border border-emerald-500 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg font-medium transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              <Search size={18} />
              Search
            </a>

            <a
              href="/login"
              /* 5. Kept the bright accent style for Get Started button */
              className="block w-full mt-4 px-4 py-2 bg-white hover:bg-emerald-50 text-emerald-800 rounded-lg font-medium transition-colors duration-200 text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Get Started
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;