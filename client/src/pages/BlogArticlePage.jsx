import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiCheck, FiShare2 } from 'react-icons/fi';
import { BLOG_POSTS } from '../data/resourcesData';
import { BLOG_IMAGES } from '../data/mediaMap';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { NotFoundPage } from './NotFoundPage';

export function BlogArticlePage() {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);
  const article = BLOG_POSTS.find((p) => p.slug === slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: article.title, url });
        return;
      } catch {
        // Fallback to clipboard copy if share sheet dismissed or unsupported
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div>
      <PageHero
        eyebrow={article.category}
        heading={article.title}
        description={`By ${article.author} • ${article.publishDate}`}
        breadcrumbs={[{ label: 'Blog', path: '/blog' }, { label: article.title }]}
        image={BLOG_IMAGES[article.slug] || '/images/blog-insights.jpg'}
        imageAlt={article.title}
      />

      <section className="py-6 sm:py-10 bg-white">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start" data-aos="fade-up">
          <div className="lg:col-span-8">
            <div className="rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-white p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-5 text-sm sm:text-base lg:text-lg text-slate-700 leading-relaxed">
              {article.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-[#6D28D9] hover:underline">
                <FiArrowLeft className="w-4 h-4" />
                Back to All Articles
              </Link>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#FAF8FF] px-3.5 py-1.5 text-xs font-semibold text-[#6D28D9] hover:border-[#7C3AED]/40 transition-colors cursor-pointer"
              >
                {copied ? <FiCheck className="w-3.5 h-3.5 text-emerald-600" /> : <FiShare2 className="w-3.5 h-3.5" />}
                {copied ? 'Link Copied!' : 'Share this article'}
              </button>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24" data-aos="fade-up" data-aos-delay="90">
            {related.length > 0 && (
              <div className="rounded-2xl sm:rounded-3xl bg-[#F8F7FF] border border-slate-200/80 p-4 sm:p-6">
                <h2 className="text-lg font-extrabold text-[#0B0F19] mb-4">Related Articles</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  {related.map((post) => (
                    <Link key={post.slug} to={`/blog/${post.slug}`} className="rounded-xl bg-white border border-slate-200/80 p-4 hover:border-[#7C3AED]/40 transition-colors block">
                      <span className="text-xs font-semibold text-[#6D28D9]">{post.category}</span>
                      <h3 className="mt-1 text-sm sm:text-base font-bold text-[#0B0F19]">{post.title}</h3>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-2xl sm:rounded-3xl bg-[#0B0F19] text-white p-4 sm:p-6 space-y-3">
              <h3 className="text-base sm:text-lg font-bold">Need Expert Guidance?</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Discuss your software architecture, product idea, or growth roadmap with our team.
              </p>
              <Link
                to="/start-a-project"
                className="inline-flex items-center justify-center rounded-full bg-codivox-gradient px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:opacity-95 transition-all"
              >
                Start a Project
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <FinalCTA
        heading="Have a requirement related to this topic?"
        description="Tell us what you want to build. Our team will discuss your requirements and help you identify the right next step."
        primaryLabel="Contact Our Team"
        primaryPath="/contact"
      />
    </div>
  );
}
