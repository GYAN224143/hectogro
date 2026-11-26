import React from "react";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <span className="text-3xl font-extrabold text-orange-500 tracking-tighter">
              HECTO<span className="text-slate-800">GRO</span>
              <sup className="text-xs text-slate-500 ml-0.5">®</sup>
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a
              href="#about"
              className="text-slate-600 hover:text-orange-500 font-medium transition-colors"
            >
              About Us
            </a>
            <a
              href="#services"
              className="text-slate-600 hover:text-orange-500 font-medium transition-colors"
            >
              Services
            </a>
            <a
              href="#industries"
              className="text-slate-600 hover:text-orange-500 font-medium transition-colors"
            >
              Industries
            </a>
            <a
              href="#testimonials"
              className="text-slate-600 hover:text-orange-500 font-medium transition-colors"
            >
              Testimonials
            </a>
            <a
              href="#clients"
              className="text-slate-600 hover:text-orange-500 font-medium transition-colors"
            >
              Clients
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-full font-semibold shadow-md transition-all hover:shadow-lg"
            >
              Contact Us
            </a>
          </div>

          {/* Mobile menu button (placeholder) */}
          <div className="md:hidden flex items-center">
            <button className="text-slate-600 hover:text-orange-500 focus:outline-none">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
