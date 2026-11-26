import React from "react";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand & Tagline */}
          <div>
            <span className="text-3xl font-extrabold text-orange-500 tracking-tighter block mb-4">
              HECTO<span className="text-white">GRO</span>
              <sup className="text-xs text-slate-500 ml-0.5">®</sup>
            </span>
            <p className="text-slate-400 mb-6 max-w-sm">
              Unlocking Potential, Delivering Results. An Indian consulting firm
              boosting operational efficiency and providing executive search
              services.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/in/puneetmehendiratta"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#about"
                  className="hover:text-orange-400 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-orange-400 transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#industries"
                  className="hover:text-orange-400 transition-colors"
                >
                  Industries
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="hover:text-orange-400 transition-colors"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a
                  href="#clients"
                  className="hover:text-orange-400 transition-colors"
                >
                  Clients
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-orange-500 mr-3 mt-0.5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>
                  <strong>Regd Address:</strong>
                  <br />
                  J 49, Sector Gamma 2,
                  <br />
                  Greater Noida – 201308,
                  <br />
                  Uttar Pradesh, INDIA
                </span>
              </li>
              <li className="flex items-center">
                <svg
                  className="w-5 h-5 text-orange-500 mr-3 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <div className="flex flex-col">
                  <a
                    href="mailto:hectogro@gmail.com"
                    className="hover:text-orange-400 transition-colors"
                  >
                    hectogro@gmail.com
                  </a>
                  <a
                    href="mailto:puneet@hectogro.com"
                    className="hover:text-orange-400 transition-colors"
                  >
                    puneet@hectogro.com
                  </a>
                </div>
              </li>
              <li className="flex items-center">
                <svg
                  className="w-5 h-5 text-orange-500 mr-3 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <a
                  href="tel:+919560556673"
                  className="hover:text-orange-400 transition-colors"
                >
                  +91 9560556673
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 text-center md:flex md:justify-between md:text-left text-sm text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} HECTO GRO®. All rights reserved.
          </p>
          <p className="mt-2 md:mt-0">
            <a
              href="http://www.hectogro.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-400 transition-colors"
            >
              www.hectogro.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
