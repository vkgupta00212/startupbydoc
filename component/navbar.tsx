'use client';

import { useState } from 'react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navItems = [
    { name: "Startup News", href: "#" },
    { name: "Startup Stories", href: "#" },
    { name: "Founders", href: "#" },
    { name: "Funding", href: "#" },
    { name: "DOC Insider", href: "#" },
    { name: "Top 10", href: "#" },
    { name: "Events", href: "#" },
  ];

  return (
    <>
      {/* TOP HEADER */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="font-black text-4xl font-serif tracking-tighter">
              Startup <span className="text-pink-600">By DOC</span>
            </div>
            {/* <div className="hidden md:block text-xs tracking-[2.5px] text-gray-400 font-medium uppercase mt-1">
              INDIA'S STARTUP PULSE
            </div> */}
          </div>

          <button className="bg-pink-600 hover:bg-pink-700 active:bg-pink-800 transition-all duration-200 text-white px-8 py-3 text-sm font-bold tracking-widest rounded-4xl shadow-sm hover:cursor-pointer">
            SUBSCRIBE
          </button>
        </div>
      </header>

      {/* MAIN NAVIGATION */}
      <nav className="bg-pink-600 sticky top-[85px] z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-16">
            {/* Hamburger Menu */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-white text-3xl focus:outline-none"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? '✕' : '☰'}
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-white text-sm font-semibold px-6 py-5 hover:bg-pink-700 hover:text-white transition-all duration-200 rounded-xl"
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {/* Search Button */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="text-white hover:bg-pink-700 p-3 rounded-2xl transition-all text-2xl"
                aria-label="Search"
              >
                🔍
              </button>

              {/* Theme Toggle */}
              <button
                className="text-white hover:bg-pink-700 p-3 rounded-2xl transition-all text-2xl"
                aria-label="Toggle theme"
              >
                🌙
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-pink-700 border-t border-pink-500">
            <div className="flex flex-col py-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="px-8 py-5 text-white hover:bg-pink-800 text-base font-medium border-b border-pink-500 last:border-none"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* SEARCH OVERLAY */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-black/70 z-[60] flex items-start justify-center pt-20">
          <div className="bg-white w-full max-w-2xl mx-4 rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-6">
              <input
                type="text"
                placeholder="Search startups, founders, funding rounds..."
                className="w-full bg-gray-100 border border-gray-300 focus:border-pink-500 rounded-2xl px-6 py-4 text-lg outline-none"
                autoFocus
              />
            </div>
            <div className="border-t px-6 py-4 text-sm text-gray-500 flex justify-between">
              <span>Press ESC to close</span>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="text-pink-600 hover:text-pink-700 font-medium"
              >
                Close
              </button> 
            </div>
          </div>
        </div>
      )}

      {/* TICKER */}
      <div className="bg-black text-white py-3 overflow-hidden border-b border-gray-800">
        <div className="flex items-center animate-marquee whitespace-nowrap">
          {[
            "Eazzy Raises $440K",
            "Reliance Eyes AI Leadership",
            "C2i Raises $16.7M",
            "Scapia Raises $63M",
            "India Launches ₹10,000 Cr Fund",
            "Eazzy Raises $440K",
            "Reliance Eyes AI Leadership",
          ].map((item, i) => (
            <span key={i} className="inline-flex items-center px-10 text-sm font-medium">
              <span className="text-pink-500 mr-3">●</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}