import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiShare2 } from 'react-icons/fi';
import { BLOG_POSTS } from '../data/resourcesData';
import { BLOG_IMAGES } from '../data/mediaMap';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { NotFoundPage } from './NotFoundPage';

export function BlogArticlePage() {
  const { slug } = useParams();
  const article = BLOG_POSTS.find((p) => p.slug === slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 2);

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

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-3xl px-3 sm:px-5 lg:px-6" data-aos="fade-up">
          <div className="space-y-5 text-base sm:text-lg text-slate-700 leading-relaxed">
            {article.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-[#6D28D9] hover:underline">
              <FiArrowLeft className="w-4 h-4" />
              Back to All Articles
            </Link>
            <div className="inline-flex items-center gap-2 text-xs text-slate-500">
              <FiShare2 className="w-4 h-4" />
              Share this article
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-12 pt-8 border-t border-slate-200">
              <h2 className="text-xl font-extrabold text-[#0B0F19] mb-5">Related Articles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((post) => (
                  <Link key={post.slug} to={`/blog/${post.slug}`} className="rounded-2xl border border-slate-200 p-5 hover:border-[#7C3AED]/40 transition-colors">
                    <span className="text-xs font-semibold text-[#6D28D9]">{post.category}</span>
                    <h3 className="mt-1 font-bold text-[#0B0F19]">{post.title}</h3>
                  </Link>
                ))}
              </div>
            </div>
          )}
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
