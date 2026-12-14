import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, ChevronRight, Clock } from 'lucide-react';
import { getBlogBySlug, blogPosts } from '../data/blogData';
import { projectsData } from '../data/projects';
import { useSeo, SITE_URL } from '../utils/seo';
import NotFound from './NotFound';

export default function BlogDetail() {
  const { slug } = useParams();
  const post = getBlogBySlug(slug);

  useSeo({
    title: post ? post.title : 'Article Not Found | Recursor',
    description: post ? post.description : 'Requested article could not be found.',
    path: post ? post.path : '/blog',
    type: post ? 'article' : 'website',
    robots: post ? 'index, follow' : 'noindex, follow',
    jsonLd: post
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.h1,
            description: post.description,
            datePublished: post.publishedAt,
            author: {
              '@type': 'Organization',
              name: 'Recursor Technologies',
            },
            publisher: {
              '@type': 'Organization',
              name: 'Recursor Technologies',
              url: `${SITE_URL}/`,
            },
            mainEntityOfPage: `${SITE_URL}${post.path}`,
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

  const relatedProjects = post.relatedProjectIds
    .map((id) => projectsData.find((p) => p.id === id))
    .filter(Boolean);

  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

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
              <span className="bg-blue-50 text-primary font-semibold px-3 py-1 rounded-full">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={13} />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} />
                {post.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-5">
              {post.h1}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {post.excerpt}
            </p>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-10 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                  {section.heading}
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          {/* Associated Services */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              Related Recursor Services
            </h2>
            <p className="text-sm text-slate-600 mb-4">
              Looking for hands-on engineering support? Explore our dedicated service pages:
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

          {/* More Articles */}
          {otherPosts.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {otherPosts.map((other) => (
                <Link
                  key={other.slug}
                  to={other.path}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 hover:border-primary transition-colors"
                >
                  <span className="text-xs font-semibold text-primary">{other.category}</span>
                  <h3 className="text-base font-bold text-slate-900 mt-1 mb-2">{other.h1}</h3>
                  <span className="text-xs font-semibold text-primary inline-flex items-center gap-1">
                    Read article <ArrowRight size={12} />
                  </span>
                </Link>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between pt-4">
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-primary">
              <ArrowLeft size={16} />
              <span>Back to Blog</span>
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-primary text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-blue-900">
              <span>Talk to Our Team</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
