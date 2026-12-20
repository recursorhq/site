import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronDown, ChevronRight, HelpCircle, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import { getLocationBySlug } from '../data/locationsData';
import { useSeo, SITE_URL } from '../utils/seo';

export default function LocationPage({ slug }) {
  const location = getLocationBySlug(slug);
  const [openFaq, setOpenFaq] = useState(0);

  useSeo({
    title: location ? location.title : 'Location | Recursor Technologies',
    description: location ? location.description : '',
    path: location ? location.path : '/',
    jsonLd: location
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: location.navLabel, item: `${SITE_URL}${location.path}` },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: `IT & Software Development Services in ${location.navLabel}`,
            description: location.description,
            url: `${SITE_URL}${location.path}`,
            provider: {
              '@type': 'Organization',
              name: 'Recursor Technologies',
              url: `${SITE_URL}/`,
            },
            areaServed: {
              '@type': 'City',
              name: location.navLabel,
            },
          },
        ]
      : null,
  });

  if (!location) return null;

  return (
    <div className="bg-[#f6f8fc]">
      <section className="pt-10 pb-12 md:pt-14 md:pb-16 border-b border-slate-200/80 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-xs text-slate-500 mb-6">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span className="text-slate-800 font-medium">{location.navLabel}</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-primary text-xs font-semibold uppercase tracking-wider mb-5">
            <MapPin size={13} className="text-primary" />
            <span>{location.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            {location.h1}{' '}
            <span className="text-primary underline decoration-blue-200 decoration-wavy underline-offset-8">
              {location.h1Highlight}
            </span>
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mt-5 leading-relaxed">
            {location.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full hover:bg-blue-900 transition-colors text-sm sm:text-base"
            >
              <span>Discuss Your Project</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/our-work"
              className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-800 font-semibold px-7 py-3.5 rounded-full hover:border-primary hover:text-primary transition-colors text-sm sm:text-base"
            >
              <span>Explore Case Studies</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider mb-3">
              <Sparkles size={13} />
              <span>Service Availability</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              How We Work With {location.navLabel} Businesses
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
              {location.overview}
            </p>
            <div className="space-y-2 text-sm text-slate-700 pt-4 border-t border-slate-100">
              <a href="mailto:recursorhq@gmail.com" className="flex items-center gap-2 hover:text-primary">
                <Mail size={15} className="text-primary" />
                <span>recursorhq@gmail.com</span>
              </a>
              <a href="tel:+919214749997" className="flex items-center gap-2 hover:text-primary">
                <Phone size={15} className="text-primary" />
                <span>+91 9214749997</span>
              </a>
              <a href="tel:+918810743304" className="flex items-center gap-2 hover:text-primary">
                <Phone size={15} className="text-primary" />
                <span>+91 8810743304</span>
              </a>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Local Business Use Cases
            </h2>
            <ul className="space-y-3">
              {location.useCases.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-600">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-18 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8 text-center">
            Services Available for {location.navLabel}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {location.services.map((svc) => (
              <Link
                key={svc.path}
                to={svc.path}
                className="bg-slate-50/70 rounded-2xl border border-slate-200/80 p-6 hover:border-primary transition-colors flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{svc.label}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{svc.desc}</p>
                </div>
                <span className="text-xs font-semibold text-primary inline-flex items-center gap-1">
                  Explore service <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-18">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
              <HelpCircle size={13} />
              <span>FAQs</span>
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {location.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-slate-500 transition-transform ${isOpen ? 'rotate-180 text-primary' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {location.relatedBlogPaths?.length > 0 && (
            <div className="mt-10 pt-8 border-t border-slate-200/80 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                Related Local Guides
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {location.relatedBlogPaths.map((blog) => (
                  <Link
                    key={blog.path}
                    to={blog.path}
                    className="text-xs sm:text-sm font-semibold text-primary bg-white border border-slate-200 px-4 py-2 rounded-full hover:border-primary transition-colors"
                  >
                    {blog.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
