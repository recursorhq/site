import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  Compass,
  HelpCircle,
  Layers,
  Sparkles,
  Users,
} from 'lucide-react';
import { getServiceBySlug } from '../data/servicesData';
import { projectsData } from '../data/projects';
import { getBlogBySlug } from '../data/blogData';
import { useSeo, SITE_URL } from '../utils/seo';

export default function ServiceDetail({ slug }) {
  const service = getServiceBySlug(slug);
  const [openFaq, setOpenFaq] = useState(0);

  const relatedProjects = service
    ? service.relatedProjectIds
        .map((id) => projectsData.find((p) => p.id === id))
        .filter(Boolean)
    : [];

  const relatedArticles = service
    ? service.relatedBlogSlugs.map((bSlug) => getBlogBySlug(bSlug)).filter(Boolean)
    : [];

  useSeo({
    title: service ? service.title : 'Service | Recursor Technologies',
    description: service ? service.description : '',
    path: service ? service.path : '/services',
    jsonLd: service
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.primaryKeyword,
            serviceType: service.primaryKeyword,
            description: service.description,
            url: `${SITE_URL}${service.path}`,
            provider: {
              '@type': 'Organization',
              name: 'Recursor Technologies',
              url: `${SITE_URL}/`,
            },
            areaServed: ['Lucknow', 'Uttar Pradesh', 'India'],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
              { '@type': 'ListItem', position: 3, name: service.navLabel, item: `${SITE_URL}${service.path}` },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: service.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ]
      : null,
  });

  if (!service) {
    return null;
  }

  return (
    <div className="bg-[#f6f8fc]">
      {/* Breadcrumb & Hero */}
      <section className="pt-10 pb-12 md:pt-14 md:pb-16 border-b border-slate-200/80 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-xs text-slate-500 mb-6">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span className="text-slate-800 font-medium">{service.navLabel}</span>
          </nav>

          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-primary text-xs font-semibold uppercase tracking-wider mb-5">
              <Sparkles size={13} className="text-primary" />
              <span>{service.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              {service.h1}{' '}
              <span className="text-primary underline decoration-blue-200 decoration-wavy underline-offset-8">
                {service.h1Highlight}
              </span>
            </h1>

            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mt-5 leading-relaxed">
              {service.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
              <Link
                to={`/contact?service=${encodeURIComponent(service.navLabel)}`}
                className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full hover:bg-blue-900 transition-all shadow-sm text-sm sm:text-base"
              >
                <span>Request a Consultation</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/our-work"
                className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-800 font-semibold px-7 py-3.5 rounded-full hover:border-primary hover:text-primary transition-colors text-sm sm:text-base"
              >
                <span>View Case Studies</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What It Is & Problems Solved */}
      <section className="py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center mb-4">
              <Compass size={20} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              What {service.navLabel} Covers
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {service.whatIsIt}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center mb-4">
              <Layers size={20} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Business Problems It Solves
            </h2>
            <ul className="space-y-3">
              {service.problemsSolved.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-600">
                  <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Who Benefits & How Recursor Delivers */}
      <section className="py-14 md:py-18 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-primary flex items-center justify-center">
                <Users size={18} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Who Can Benefit</h2>
            </div>
            <ul className="space-y-3">
              {service.whoBenefits.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-600">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-primary flex items-center justify-center">
                <Code2 size={18} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">How Recursor Delivers</h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
              {service.howRecursorDelivers}
            </p>
            <Link
              to="/project-journey"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-secondary transition-colors"
            >
              <span>See our 5-stage engineering lifecycle</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Technology & Implementation Approach */}
      <section className="py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              Technology &amp; Implementation Approach
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm sm:text-base">
              We select proven, maintainable tools tailored to your reliability, security, and performance requirements.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.techApproach.map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs"
              >
                <h3 className="text-base font-bold text-slate-900 mb-2">{item.label}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Relevant Real Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-14 md:py-18 bg-white border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">
                  Relevant Production Projects
                </h2>
                <p className="text-slate-500 text-sm sm:text-base">
                  Real software systems and platforms engineered by our team.
                </p>
              </div>
              <Link
                to="/our-work"
                className="text-sm font-semibold text-primary hover:text-secondary inline-flex items-center gap-1.5"
              >
                <span>Explore all projects</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs flex flex-col"
                >
                  <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${project.name} — ${project.category} project by Recursor`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-xs font-semibold text-primary mb-1">{project.category}</span>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{project.name}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-2">
                      {project.shortDescription}
                    </p>
                    <Link
                      to={`/our-work/${project.id}`}
                      className="mt-auto inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:text-secondary"
                    >
                      <span>Read {project.name} case study</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contextual Related Services & Guides */}
      <section className="py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Related Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {service.relatedServices.map((rel) => (
                <Link
                  key={rel.path}
                  to={rel.path}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 hover:border-primary transition-colors flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 mb-1.5">{rel.label}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3">{rel.desc}</p>
                  </div>
                  <span className="text-xs font-semibold text-primary inline-flex items-center gap-1">
                    Learn more <ArrowRight size={12} />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Related Guides</h2>
            <div className="space-y-3">
              {relatedArticles.map((post) => (
                <Link
                  key={post.slug}
                  to={post.path}
                  className="block bg-white rounded-2xl border border-slate-200/80 p-5 hover:border-primary transition-colors"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {post.category} · {post.readTime}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 mt-1 mb-1">{post.h1}</h3>
                  <span className="text-xs font-semibold text-primary inline-flex items-center gap-1">
                    Read article <ArrowRight size={12} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 md:py-18 bg-white border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
              <HelpCircle size={13} />
              <span>FAQs</span>
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-slate-50/60 rounded-2xl border border-slate-200/80 overflow-hidden"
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
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-14 md:py-20 bg-[#f6f8fc] border-t border-slate-200/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">
            Ready to discuss your {service.navLabel.toLowerCase()} goals?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mb-7 leading-relaxed">
            Connect with Recursor Technologies in Lucknow for a clear technical roadmap, transparent timeline, and fixed-scope delivery.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to={`/contact?service=${encodeURIComponent(service.navLabel)}`}
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full hover:bg-blue-900 transition-colors text-sm sm:text-base"
            >
              <span>Schedule a Discovery Call</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-800 font-semibold px-7 py-3.5 rounded-full hover:border-primary hover:text-primary transition-colors text-sm sm:text-base"
            >
              <span>All Services</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
