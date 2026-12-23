import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, ChevronRight, Clock, ExternalLink, List, Share2 } from 'lucide-react';
import { getBlogBySlug, blogPosts } from '../data/blogData';
import { projectsData } from '../data/projects';
import { useSeo, SITE_URL, DEFAULT_OG_IMAGE } from '../utils/seo';
import NotFound from './NotFound';

function slugifyHeading(text = '') {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export default function BlogDetail() {
  const { slug } = useParams();
  const post = getBlogBySlug(slug);
  const [copied, setCopied] = useState(false);

  const isDraft = post?.status === 'draft';

  useSeo({
    title: post ? post.title : 'Article Not Found | Recursor',
    description: post ? post.description : 'Requested article could not be found.',
    path: post ? post.path : '/blog',
    type: post ? 'article' : 'website',
    robots: post ? (isDraft ? 'noindex, nofollow' : 'index, follow') : 'noindex, follow',
    jsonLd: post
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.h1,
            description: post.description,
            image: DEFAULT_OG_IMAGE,
            ...(post.publishedAt
              ? {
                  datePublished: post.publishedAt,
                  dateModified: post.updatedAt || post.publishedAt,
                }
              : {}),
            author: {
              '@type': 'Organization',
              name: 'Recursor Technologies',
              url: `${SITE_URL}/`,
            },
            publisher: {
              '@type': 'Organization',
              name: 'Recursor Technologies',
              url: `${SITE_URL}/`,
              logo: {
                '@type': 'ImageObject',
                url: `${SITE_URL}/recursor-logo-full.png`,
              },
            },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': `${SITE_URL}${post.path}`,
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
              { '@type': 'ListItem', position: 3, name: post.h1, item: `${SITE_URL}${post.path}` },
            ],
          },
        ]
      : null,
  });

  if (!post) {
    return <NotFound />;
  }

  const normalizedSections = post.richSections
    ? post.richSections
    : (post.sections || []).map((s) => ({
        id: slugifyHeading(s.heading),
        heading: s.heading,
        paragraphs: [s.body],
      }));

  const tocItems = normalizedSections.map((s) => ({
    id: s.id || slugifyHeading(s.heading),
    heading: s.heading,
  }));

  const relatedProjects = (post.relatedProjectIds || [])
    .map((id) => projectsData.find((p) => p.id === id))
    .filter(Boolean);

  const otherPosts = post.relatedBlogSlugs
    ? post.relatedBlogSlugs.map((bSlug) => getBlogBySlug(bSlug)).filter(Boolean)
    : blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="bg-[#f6f8fc]">
      <article>
        <header className="pt-10 pb-12 md:pt-14 md:pb-14 bg-white border-b border-slate-200/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <ChevronRight size={13} aria-hidden="true" />
              <Link to="/blog" className="hover:text-primary transition-colors">Blog</Link>
              <ChevronRight size={13} aria-hidden="true" />
              <span className="text-slate-800 font-medium">{post.category}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mb-4">
              {isDraft && (
                <span className="bg-amber-50 text-amber-800 border border-amber-200 font-semibold px-3 py-1 rounded-full">
                  Draft — Pending Review (noindex)
                </span>
              )}
              <span className="bg-blue-50 text-primary font-semibold px-3 py-1 rounded-full">
                {post.category}
              </span>
              {post.publishedAt && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={13} aria-hidden="true" />
                  <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                  {post.updatedAt && post.updatedAt !== post.publishedAt && (
                    <span className="text-slate-400">· Updated {post.updatedAt}</span>
                  )}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} aria-hidden="true" />
                {post.readTime}
              </span>
              <span className="text-slate-500">
                By{' '}
                <a href="https://recursor.in/" className="text-primary hover:underline font-medium">
                  Recursor Technologies
                </a>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-5">
              {post.h1}
            </h1>

            {post.introParagraphs ? (
              <div className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                {post.introParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            ) : (
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {post.excerpt}
              </p>
            )}

            {post.image && (
              <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50">
                <img
                  src={post.image}
                  alt={post.imageAlt || post.h1}
                  width={1200}
                  height={630}
                  className="w-full h-auto object-cover"
                />
              </div>
            )}
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sticky Table of Contents Sidebar (Desktop right / Mobile top) */}
            {tocItems.length > 0 && (
              <aside className="lg:col-span-4 lg:order-2 lg:sticky lg:top-28 space-y-5">
                <nav
                  aria-label="Table of contents"
                  className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs"
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-3">
                    <List size={15} aria-hidden="true" />
                    <span>Table of Contents</span>
                  </div>
                  <ol className="space-y-2 text-sm text-slate-700 list-decimal list-inside">
                    {tocItems.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="hover:text-primary hover:underline transition-colors"
                        >
                          {item.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>

                <div className="hidden lg:block bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
                  <h2 className="text-sm font-bold text-slate-900 mb-2">
                    Need engineering guidance?
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    Discuss your software, web, or AI requirements with{' '}
                    <a href="https://recursor.in/" className="text-primary font-semibold hover:underline">
                      Recursor Technologies
                    </a>{' '}
                    in Lucknow.
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-1.5 w-full bg-primary text-white text-xs font-semibold px-4 py-2.5 rounded-full hover:bg-blue-900 transition-colors"
                  >
                    <span>Schedule a Consultation</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </aside>
            )}

            {/* Main Article Column */}
            <div className={`${tocItems.length > 0 ? 'lg:col-span-8 lg:order-1' : 'lg:col-span-12'} space-y-8`}>
              {/* Article Body */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-10 space-y-10">
            {normalizedSections.map((section) => {
              const sectionId = section.id || slugifyHeading(section.heading);
              return (
                <section key={sectionId} className="space-y-4">
                  <h2
                    id={sectionId}
                    className="scroll-mt-28 text-xl sm:text-2xl font-bold text-slate-900"
                  >
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((p) => (
                    <p key={p} className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {p}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="list-disc pl-6 space-y-2 text-slate-600 text-sm sm:text-base">
                      {section.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {section.orderedList && (
                    <ol className="list-decimal pl-6 space-y-2 text-slate-600 text-sm sm:text-base">
                      {section.orderedList.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ol>
                  )}

                  {section.table && (
                    <div className="overflow-x-auto rounded-xl border border-slate-200 my-4">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200">
                          <tr>
                            {section.table.headers.map((header) => (
                              <th
                                key={header}
                                scope="col"
                                className="px-4 py-3 font-semibold text-slate-900"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {section.table.rows.map((row, idx) => (
                            <tr key={idx} className="bg-white">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-4 py-3 text-slate-600">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.subsections && (
                    <div className="space-y-6 pt-2">
                      {section.subsections.map((sub) => (
                        <div key={sub.heading} className="space-y-2.5">
                          <h3 className="text-lg font-bold text-slate-900">{sub.heading}</h3>
                          {sub.paragraphs?.map((p) => (
                            <p key={p} className="text-slate-600 text-sm sm:text-base leading-relaxed">
                              {p}
                            </p>
                          ))}
                          {sub.bullets && (
                            <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-sm sm:text-base">
                              {sub.bullets.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          )}
                          {sub.afterParagraphs?.map((p) => (
                            <p key={p} className="text-slate-600 text-sm sm:text-base leading-relaxed">
                              {p}
                            </p>
                          ))}
                          {sub.serviceLink && (
                            <p className="pt-1">
                              <Link
                                to={sub.serviceLink.path}
                                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:text-secondary transition-colors"
                              >
                                <span>{sub.serviceLink.label}</span>
                                <ArrowRight size={13} />
                              </Link>
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {section.afterParagraphs?.map((p) => (
                    <p key={p} className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {p}
                    </p>
                  ))}

                  {section.note && (
                    <p className="text-xs sm:text-sm text-slate-500 italic bg-slate-50 border border-slate-200/80 rounded-xl p-4">
                      {section.note}
                    </p>
                  )}
                </section>
              );
            })}

            {post.faqs && post.faqs.length > 0 && (
              <section id="faqs" className="pt-6 border-t border-slate-200/80 space-y-5">
                <h2 className="scroll-mt-28 text-xl sm:text-2xl font-bold text-slate-900">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {post.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 sm:p-5"
                    >
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-1.5">
                        {faq.question}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {post.conclusion && (
              <section id="conclusion" className="pt-6 border-t border-slate-200/80 space-y-3">
                <h2 className="scroll-mt-28 text-xl sm:text-2xl font-bold text-slate-900">
                  Conclusion
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {post.conclusion}
                </p>
              </section>
            )}

            {post.externalReferences && post.externalReferences.length > 0 && (
              <section className="pt-6 border-t border-slate-200/80 space-y-3">
                <h2 className="text-lg font-bold text-slate-900">Sources &amp; Authoritative References</h2>
                <ul className="space-y-2 text-sm">
                  {post.externalReferences.map((ref) => (
                    <li key={ref.url}>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-primary hover:underline"
                      >
                        <span>{ref.label}</span>
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Social Sharing */}
            <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Share2 size={14} aria-hidden="true" />
                Share this article
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${SITE_URL}${post.path}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-700 hover:border-primary hover:text-primary transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`${SITE_URL}${post.path}`)}&text=${encodeURIComponent(post.h1)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-700 hover:border-primary hover:text-primary transition-colors"
                >
                  X (Twitter)
                </a>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(`${SITE_URL}${post.path}`);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-700 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  {copied ? 'Link Copied' : 'Copy Link'}
                </button>
              </div>
            </div>
          </div>

          {/* Associated Services & Case Studies */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              Related Recursor Services
            </h2>
            <p className="text-sm text-slate-600 mb-4">
              Looking for hands-on engineering support in Lucknow or remotely? Explore our dedicated service pages:
            </p>
            <div className="flex flex-wrap gap-3">
              {post.relatedServices.map((svc) => (
                <Link
                  key={svc.path}
                  to={svc.path}
                  className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200/80 text-primary font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-full hover:bg-primary hover:text-white transition-colors"
                >
                  <span>{svc.label}</span>
                  <ArrowRight size={14} />
                </Link>
              ))}
              {relatedProjects.map((proj) => (
                <Link
                  key={proj.id}
                  to={`/our-work/${proj.id}`}
                  className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-full hover:border-primary hover:text-primary transition-colors"
                >
                  <span>Case Study: {proj.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Related Articles */}
          {otherPosts.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Related Guides</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {otherPosts.map((other) => (
                  <Link
                    key={other.slug}
                    to={other.path}
                    className="bg-white rounded-2xl border border-slate-200/80 p-5 hover:border-primary transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-xs font-semibold text-primary">{other.category}</span>
                      <h3 className="text-base font-bold text-slate-900 mt-1 mb-2 leading-snug">
                        {other.h1}
                      </h3>
                    </div>
                    <span className="text-xs font-semibold text-primary inline-flex items-center gap-1 mt-2">
                      Read article <ArrowRight size={12} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* End-of-article CTA */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">
                Planning a software, web, or AI project?
              </h2>
              <p className="text-sm text-slate-600">
                Talk to{' '}
                <a href="https://recursor.in/" className="text-primary font-semibold hover:underline">
                  Recursor Technologies
                </a>{' '}
                in Lucknow for clear architecture and fixed-scope delivery.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-primary px-3 py-2"
              >
                <ArrowLeft size={16} />
                <span>All Articles</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-blue-900 transition-colors"
              >
                <span>Contact Us</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
