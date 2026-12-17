import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, Sparkles } from 'lucide-react';
import { blogPosts } from '../data/blogData';
import { servicesData } from '../data/servicesData';
import { useSeo, SITE_URL } from '../utils/seo';

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', ...new Set(blogPosts.map((post) => post.category))];
  const filteredPosts =
    activeCategory === 'All'
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  useSeo({
    title: 'Engineering & IT Blog | Recursor Technologies Lucknow',
    description:
      'Practical guides on IT consultancy, custom software development, SEO-ready web engineering, and AI automation from Recursor Technologies.',
    path: '/blog',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Recursor Technologies Blog',
        url: `${SITE_URL}/blog`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        ],
      },
    ],
  });

  return (
    <div className="bg-[#f6f8fc]">
      <section className="pt-10 pb-12 md:pt-14 md:pb-16 border-b border-slate-200/80 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-xs text-slate-500 mb-6">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span className="text-slate-800 font-medium">Blog</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-primary text-xs font-semibold uppercase tracking-wider mb-5">
            <Sparkles size={13} className="text-primary" />
            <span>Engineering Insights</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Practical Guides on Software, Web &amp;{' '}
            <span className="text-primary underline decoration-blue-200 decoration-wavy underline-offset-8">
              AI Engineering.
            </span>
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mt-4 leading-relaxed">
            Actionable articles from our Lucknow engineering team to help you evaluate IT consultancy, plan custom software, improve website SEO, and automate workflows.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Latest Articles</h2>
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={activeCategory === cat}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-primary text-white shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-primary hover:text-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 text-xs font-semibold text-primary mb-3">
                    <span className="inline-flex items-center gap-1.5 bg-blue-50 px-2.5 py-1 rounded-full">
                      <BookOpen size={12} />
                      {post.category}
                    </span>
                    <span className="text-slate-400 font-normal">{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 leading-snug">
                    <Link to={post.path} className="hover:text-primary transition-colors">
                      {post.h1}
                    </Link>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to={post.path}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-secondary"
                  >
                    <span>Read full guide</span>
                    <ArrowRight size={14} />
                  </Link>
                  <div className="flex flex-wrap gap-2">
                    {post.relatedServices.map((svc) => (
                      <Link
                        key={svc.path}
                        to={svc.path}
                        className="text-xs text-slate-500 hover:text-primary bg-slate-50 border border-slate-200/70 px-2.5 py-1 rounded-full"
                      >
                        {svc.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Explore Our Core Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {servicesData.map((svc) => (
              <Link
                key={svc.slug}
                to={svc.path}
                className="rounded-2xl border border-slate-200/80 p-4 hover:border-primary transition-colors"
              >
                <h3 className="text-sm font-bold text-slate-900 mb-1">{svc.navLabel}</h3>
                <span className="text-xs font-semibold text-primary inline-flex items-center gap-1">
                  View service <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
