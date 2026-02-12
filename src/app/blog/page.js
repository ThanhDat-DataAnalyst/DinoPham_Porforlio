import Link from "next/link";
import { getAllContent } from "@/lib/content";

export const metadata = {
  title: "Blog",
  description:
    "Technical deep dives into data engineering, analytics patterns, SQL best practices, and weekly engineering notes by Dino Pham.",
};

export default function BlogPage() {
  const posts = getAllContent("blog");

  return (
    <main className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <header className="mb-16 md:mb-24 text-center max-w-3xl mx-auto">
        <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">
          The Dev Log
        </span>
        <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
          Engineering <br />
          <span className="text-primary">Notes &amp; Thoughts.</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          Technical deep dives into data engineering, analytics patterns, and the
          occasional rant about SQL syntax.
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-12 relative">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="lg:sticky lg:top-32 space-y-8">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">
                  filter_alt
                </span>
                Filter by Topic
              </h3>
              <div className="flex flex-wrap lg:flex-col gap-2">
                <button className="group flex items-center justify-between w-full px-4 py-3 rounded-lg bg-white dark:bg-neutral-surface-dark shadow-sm hover:shadow-md hover:shadow-primary/10 border-l-4 border-primary transition-all">
                  <span className="font-medium text-slate-900 dark:text-white">
                    All Posts
                  </span>
                  <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-full">
                    {posts.length}
                  </span>
                </button>
              </div>
            </div>
            <div className="hidden lg:block p-6 bg-primary/5 rounded-lg border border-primary/10">
              <span className="material-symbols-outlined text-primary text-3xl mb-3">
                rss_feed
              </span>
              <h4 className="font-bold text-slate-900 dark:text-white mb-2">
                Subscribe
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Get the latest engineering notes delivered straight to your
                inbox. No spam, just query plans.
              </p>
              <div className="flex gap-2">
                <input
                  className="w-full text-sm px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                  placeholder="Email"
                  type="email"
                />
                <button className="bg-primary hover:bg-primary-dark text-white rounded-lg px-3 py-2 transition-colors">
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Blog posts */}
        <div className="flex-1">
          {posts.length === 0 ? (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-6xl text-slate-300 dark:text-slate-600 mb-4">
                article
              </span>
              <p className="text-slate-500 dark:text-slate-400 text-lg">
                No blog posts yet. Add <code>.md</code> files to{" "}
                <code>content/blog/</code> to get started.
              </p>
            </div>
          ) : (
            <div className="masonry-grid">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="masonry-item group relative bg-white dark:bg-neutral-surface-dark rounded-2xl overflow-hidden shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_-12px_rgba(255,94,0,0.15)] transition-all duration-500 hover:-translate-y-1 border border-slate-100 dark:border-slate-800"
                >
                  {post.image && (
                    <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        src={post.image}
                      />
                    </div>
                  )}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between mb-4">
                      {post.tags && post.tags[0] && (
                        <span className="text-primary font-bold text-xs uppercase tracking-wider bg-primary/10 px-2 py-1 rounded-lg">
                          {post.tags[0]}
                        </span>
                      )}
                      {post.readTime && (
                        <span className="text-slate-400 text-xs font-medium flex items-center gap-1">
                          <span className="material-symbols-outlined text-[16px]">
                            schedule
                          </span>
                          {post.readTime}
                        </span>
                      )}
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors leading-tight">
                      {post.title}
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed text-sm">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-xs text-slate-500">
                        {post.date &&
                          new Date(post.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-sm font-bold text-slate-900 dark:text-white hover:text-primary transition-colors flex items-center gap-1 group/link"
                      >
                        Read Post
                        <span className="material-symbols-outlined text-lg transition-transform group-hover/link:translate-x-1">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
