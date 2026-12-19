import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import Reveal from "../common/Reveal";
import siteConfig from "../../data/siteConfig";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Industries", to: "/industries" },
  { label: "Why Choose Us", to: "/why-choose-us" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Our Clients", to: "/clients" },
  { label: "Contact Us", to: "/contact" },
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms & Conditions", to: "/terms-and-conditions" },
];

const copyrightYear = new Date().getFullYear();

function FooterLink({ item }) {
  const { pathname } = useLocation();
  const isActive =
    item.to === "/"
      ? pathname === "/"
      : item.to === "/services"
        ? pathname === "/services" || pathname.startsWith("/services/")
        : pathname === item.to;

  return (
    <Link
      to={item.to}
      aria-current={isActive ? "page" : undefined}
      className={`group inline-flex items-center gap-2 transition-colors ${
        isActive ? "text-orange-400" : "text-slate-300 hover:text-orange-400"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 shrink-0 rounded-full transition-all ${
          isActive
            ? "scale-125 bg-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.75)]"
            : "bg-slate-600 group-hover:bg-orange-400"
        }`}
      />
      <span>{item.label}</span>
    </Link>
  );
}

const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800"
    >
      <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                href={siteConfig.contact.linkedin}
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <span
                role="img"
                aria-label="Instagram"
                className="text-slate-400"
              >
                <FaInstagram className="h-6 w-6" aria-hidden="true" />
              </span>
              <span
                role="img"
                aria-label="Facebook"
                className="text-slate-400"
              >
                <FaFacebookF className="h-6 w-6" aria-hidden="true" />
              </span>
              <span
                role="img"
                aria-label="Twitter"
                className="text-slate-400"
              >
                <FaTwitter className="h-6 w-6" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Quick Links */}
          {/* Quick Links & Useful Links */}
          <div className="grid grid-cols-2 gap-6">
            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.slice(0, 7).map((item) => (
                  <li key={item.to}>
                    <FooterLink item={item} />
                  </li>
                ))}
              </ul>
            </div>

            {/* Useful Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">
                Useful Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.slice(7).map((item) => (
                  <li key={item.to}>
                    <FooterLink item={item} />
                  </li>
                ))}
              </ul>
            </div>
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
                  {siteConfig.contact.address.map((line) => (
                    <React.Fragment key={line}>
                      {line}
                      <br />
                    </React.Fragment>
                  ))}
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
                  {siteConfig.contact.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="transition-colors hover:text-orange-400"
                    >
                      {email}
                    </a>
                  ))}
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
                  href={`tel:${siteConfig.contact.phoneHref}`}
                  className="hover:text-orange-400 transition-colors"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 text-center md:flex md:justify-between md:text-left text-sm text-slate-500">
          <p>&copy; {copyrightYear} HECTO GRO®. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            <a
              href={siteConfig.contact.website}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-400 transition-colors"
            >
              www.hectogro.com
            </a>
          </p>
        </div>
      </Reveal>
    </footer>
  );
};

export default Footer;
