import AOS from 'aos';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiBookOpen, FiCheckCircle, FiMail } from 'react-icons/fi';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/resourcesData';
import { BLOG_IMAGES } from '../data/mediaMap';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    AOS.refreshHard();
  }, [selectedCategory]);

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div>
      <PageHero
        eyebrow="BLOG"
        heading="Ideas, Insights and Perspectives from Codivox."
        description="Explore articles on software development, digital products, business automation, technology and digital growth."
        breadcrumbs={[{ label: 'Resources' }, { label: 'Blog' }]}
        image="/images/hero-blog.jpg"
        imageAlt="Codivox insights and engineering blog"
      />

      <section className="py-6 sm:py-9 bg-white">
        <div className="site-container">
          <div className="w-full overflow-x-auto no-scrollbar" data-aos="fade-up">
            <div className="flex w-max min-w-full flex-nowrap items-center justify-center gap-2 py-0.5">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 whitespace-nowrap px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-codivox-gradient text-white shadow-md shadow-[#6D28D9]/20'
                      : 'bg-[#F8F7FF] text-slate-700 hover:bg-slate-100 border border-slate-200/80'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredPosts.length > 0 ? (
            <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredPosts.map((post, idx) => (
                <article
                  key={post.slug}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 3) * 80}
                  className="group rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-white overflow-hidden flex flex-col justify-between shadow-sm hover:-translate-y-1.5 hover:border-[#7C3AED]/45 hover:shadow-[0_18px_38px_-14px_rgba(109,40,217,0.22)] transition-all duration-300"
                >
                  <div>
                    <div className="relative h-52 sm:h-56 overflow-hidden bg-[#FAF8FF] border-b border-slate-100">
                      <img
                        src={BLOG_IMAGES[post.slug] || '/images/blog-insights.jpg'}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/45 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-[#6D28D9] shadow-sm">
                        {post.category}
                      </span>
                      <span className="absolute bottom-3 right-3 text-[11px] font-medium text-white bg-[#0B0F19]/80 px-2.5 py-0.5 rounded-full">
                        {post.publishDate}
                      </span>
                    </div>
                    <div className="p-5 sm:p-6">
                      <h2 className="text-lg sm:text-xl font-extrabold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors leading-snug">{post.title}</h2>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
                    </div>
                  </div>
                  <div className="px-5 sm:px-6 py-4 border-t border-slate-100 bg-gradient-to-r from-white to-[#FAF8FF]/70">
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] hover:gap-2.5 transition-all"
                    >
                      Read Article <FiArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl bg-[#F8F7FF] p-10 text-center max-w-xl mx-auto">
              <FiBookOpen className="w-8 h-8 text-[#6D28D9] mx-auto mb-3" />
              <p className="text-sm text-slate-700 font-medium">New articles in {selectedCategory} are on the way.</p>
            </div>
          )}

          <div
            data-aos="fade-up"
            className="mt-10 rounded-2xl sm:rounded-3xl bg-[#F8F7FF] border border-slate-200/80 p-5 sm:p-8 lg:p-10 text-center"
          >
            <div className="mx-auto w-11 h-11 rounded-2xl bg-codivox-gradient text-white flex items-center justify-center mb-4">
              <FiMail className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#0B0F19]">Get Useful Ideas in Your Inbox.</h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Subscribe to receive occasional insights and updates from Codivox.
            </p>

            {subscribed ? (
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 bg-emerald-50 px-5 py-2.5 rounded-full">
                <FiCheckCircle className="w-4 h-4" />
                Thank you for subscribing to Codivox updates.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address" className="flex-1 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm focus:border-[#7C3AED] outline-none" />
                <button type="submit" className="rounded-full bg-codivox-gradient px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#6D28D9]/20 cursor-pointer">
                  Subscribe
                </button>
              </form>
            )}
            <p className="mt-3 text-xs text-slate-500">
              By subscribing, you consent to receive occasional updates from Codivox Innovations Pvt.
              Ltd. You can unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>

      <FinalCTA
        heading="Have a requirement related to Blog?"
        description="Tell us what you want to build. Our team will discuss your requirements and help you identify the right next step."
        primaryLabel="Contact Our Team"
        primaryPath="/contact"
      />
    </div>
  );
}
