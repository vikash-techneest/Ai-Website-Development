import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiBookOpen, FiCheckCircle, FiMail } from 'react-icons/fi';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/resourcesData';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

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
      />

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-codivox-gradient text-white shadow-md shadow-[#6D28D9]/20'
                    : 'bg-[#F8F7FF] text-slate-700 hover:bg-slate-100 border border-slate-200/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredPosts.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredPosts.map((post, idx) => (
                <article
                  key={post.slug}
                  data-aos="fade-up"
                  data-aos-delay={idx * 80}
                  className="rounded-3xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all"
                >
                  <div>
                    <div className="h-40 bg-gradient-to-br from-[#F8F7FF] via-[#EEF2FF] to-[#E0F2FE] p-6 flex flex-col justify-between border-b border-slate-100">
                      <span className="self-start px-3 py-1 rounded-full text-xs font-semibold bg-white text-[#6D28D9] shadow-sm">
                        {post.category}
                      </span>
                      <span className="text-xs text-slate-500">{post.publishDate}</span>
                    </div>
                    <div className="p-6">
                      <h2 className="text-lg font-bold text-[#0B0F19] leading-snug">
                        {post.title}
                      </h2>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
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
              <p className="text-sm text-slate-700 font-medium">
                New articles in {selectedCategory} are on the way.
              </p>
            </div>
          )}

          <div
            data-aos="fade-up"
            className="mt-16 rounded-3xl bg-[#F8F7FF] border border-slate-200/80 p-7 sm:p-10 max-w-3xl mx-auto text-center"
          >
            <div className="mx-auto w-11 h-11 rounded-2xl bg-codivox-gradient text-white flex items-center justify-center mb-4">
              <FiMail className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#0B0F19]">
              Get Useful Ideas in Your Inbox.
            </h2>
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
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm focus:border-[#7C3AED] outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-codivox-gradient px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#6D28D9]/20 cursor-pointer"
                >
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
