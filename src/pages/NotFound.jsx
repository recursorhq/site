import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useSeo } from '../utils/seo';

export default function NotFound() {
  useSeo({
    title: 'Page Not Found | Recursor Technologies',
    description: 'The requested page could not be found on Recursor Technologies.',
    path: '/404',
    robots: 'noindex, follow',
  });

  return (
    <section className="py-24 md:py-32 bg-white border-b border-slate-100">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs font-mono font-semibold uppercase tracking-wider text-primary mb-3">
          404 Error
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Page Not Found
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
          The page you are looking for may have been moved or does not exist. Explore our software development services, portfolio, or get in touch with our team in Lucknow.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-full hover:bg-blue-900 transition-colors text-sm"
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-800 font-semibold px-6 py-3 rounded-full hover:border-primary hover:text-primary transition-colors text-sm"
          >
            <span>Explore Services</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
