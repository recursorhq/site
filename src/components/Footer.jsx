import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, ChevronRight, ChevronUp } from 'lucide-react';

const footerNavLinks = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'Services' },
  { path: '/project-journey', label: 'Project Journey' },
  { path: '/our-work', label: 'Our Work' },
  { path: '/blog', label: 'Blog' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
];

const footerServices = [
  { path: '/it-consultancy-lucknow', label: 'IT Consultancy in Lucknow' },
  { path: '/software-development', label: 'Software Development' },
  { path: '/web-development', label: 'Web Development' },
  { path: '/custom-software-development', label: 'Custom Software' },
  { path: '/services/crm-development', label: 'CRM Development' },
  { path: '/services/erp-development', label: 'ERP Development' },
  { path: '/services/inventory-management-software', label: 'Inventory Software' },
  { path: '/services/web-application-development', label: 'Web Applications' },
  { path: '/ai-integration', label: 'AI Integration' },
  { path: '/business-automation', label: 'Business Automation' },
  { path: '/it-solutions-small-businesses', label: 'Small Business IT' },
];

const footerLocations = [
  { path: '/it-company-in-lucknow', label: 'Lucknow (HQ)' },
  { path: '/software-company-in-sitapur', label: 'Sitapur' },
  { path: '/software-company-in-biswan', label: 'Biswan' },
  { path: '/it-company-in-azamgarh', label: 'Azamgarh' },
];

export default function Footer({ onOpenQuote }) {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };

  return (
    <footer className="bg-white border-t border-slate-100 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-14 pb-16 sm:pb-12">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-8 lg:gap-10 pb-10 border-b border-slate-100">
          
          {/* Brand Info */}
          <div className="col-span-2 lg:col-span-4 lg:pr-8">
            <Link to="/" className="inline-flex rounded-lg" aria-label="Recursor home">
              <img src="/recursor-logo-full.png" alt="Recursor" className="h-9 sm:h-10 w-auto object-contain" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-500 max-w-sm mt-4">
              Web development, strategic SEO, AI engineering, and digital marketing to help your business scale online.
            </p>
            <div className="flex items-center gap-2 mt-4 text-sm text-slate-500">
              <MapPin size={15} className="text-primary shrink-0" />
              <span>Lucknow, India</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-2 text-xs text-slate-500">
              <span className="font-medium text-slate-600">Service Areas:</span>
              {footerLocations.map((loc) => (
                <Link key={loc.path} to={loc.path} className="hover:text-primary transition-colors">
                  {loc.label}
                </Link>
              ))}
            </div>
            
            {/* Social Icons */}
            <div className="flex items-center gap-2.5 mt-5">
              <a
                href="https://www.linkedin.com/company/recursorhq"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200/80 text-slate-600 flex items-center justify-center hover:text-primary hover:border-blue-200 hover:bg-blue-50 transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/recursorhq"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200/80 text-slate-600 flex items-center justify-center hover:text-primary hover:border-blue-200 hover:bg-blue-50 transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/recursorhq"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200/80 text-slate-600 flex items-center justify-center hover:text-primary hover:border-blue-200 hover:bg-blue-50 transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879v-6.99h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.99C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services Column */}
          <nav aria-label="Footer services" className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-slate-900 mb-4">Services</h2>
            <ul className="space-y-1.5 text-sm text-slate-500">
              {footerServices.map((service) => (
                <li key={service.path}>
                  <Link to={service.path} className="inline-block py-1 hover:text-primary transition-colors">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company Column */}
          <nav aria-label="Footer company" className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-slate-900 mb-4">Company</h2>
            <ul className="space-y-1.5 text-sm text-slate-500">
              {footerNavLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="inline-block py-1 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Get in Touch Column */}
          <div className="col-span-2 lg:col-span-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 mb-4">Get in touch</h2>
              <div className="space-y-3 text-sm">
                <a
                  href="mailto:recursorhq@gmail.com"
                  className="flex items-center gap-2.5 text-slate-600 hover:text-primary transition-colors"
                >
                  <Mail size={15} className="text-primary shrink-0" />
                  <span className="break-all font-medium">recursorhq@gmail.com</span>
                </a>
                <a
                  href="tel:+919214749997"
                  className="flex items-center gap-2.5 text-slate-600 hover:text-primary transition-colors"
                >
                  <Phone size={15} className="text-primary shrink-0" />
                  <span className="font-medium">+91 9214749997</span>
                </a>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 pl-6">
                  <a href="tel:+917033546623" className="hover:text-primary transition-colors">+91 7033546623</a>
                  <a href="tel:+918009874351" className="hover:text-primary transition-colors">+91 8009874351</a>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenQuote}
                className="mt-5 inline-flex items-center gap-2 py-2 px-4 bg-blue-50 border border-blue-100 rounded-full text-xs font-semibold text-primary hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm active:scale-95"
              >
                <span>Request a Quote</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="mt-6 flex flex-col items-center justify-between gap-5 rounded-2xl border border-slate-200/70 bg-slate-50/80 px-5 py-4 sm:flex-row sm:gap-4 sm:px-6">
          <p className="text-center text-xs leading-relaxed text-slate-500 sm:text-left">
            <span className="block font-semibold text-slate-700 sm:inline">© {new Date().getFullYear()} Recursor Technologies.</span>
            <span className="sm:ml-1.5">All rights reserved.</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <span>Back to top</span>
              <ChevronUp size={15} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5" />
            </button>
            <a
              href="mailto:recursorhq@gmail.com"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary bg-primary px-4 text-xs font-semibold text-white transition-colors hover:border-blue-800 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <Mail size={14} aria-hidden="true" />
              <span>Email Us</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
