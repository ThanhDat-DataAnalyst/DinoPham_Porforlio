import Link from "next/link";
import { getAllSlugs, getContentBySlug } from "@/lib/content";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const slugs = getAllSlugs("blog");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getContentBySlug("blog", slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt || `${post.title} — Blog post by Dino Pham`,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: ["Dino Pham"],
      images: post.image ? [post.image] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getContentBySlug("blog", slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-primary transition-colors mb-8"
      >
        <span className="material-symbols-outlined text-lg">arrow_back</span>
        Back to Blog
      </Link>

      {post.image && (
        <div className="aspect-video rounded-2xl overflow-hidden mb-10 shadow-2xl shadow-primary/10">
          <img
            alt={post.title}
            className="w-full h-full object-cover"
            src={post.image}
          />
        </div>
      )}

      <header className="mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
          {post.date && (
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">
                calendar_today
              </span>
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          )}
          {post.readTime && (
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">
                schedule
              </span>
              {post.readTime}
            </span>
          )}
          {post.tags &&
            post.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-primary/10 text-primary rounded-lg text-xs font-bold"
              >
                {tag}
              </span>
            ))}
        </div>
      </header>

      {/* JSON-LD structured data for blog post */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            datePublished: post.date,
            author: {
              "@type": "Person",
              name: "Dino Pham",
            },
            description: post.excerpt,
            image: post.image,
          }),
        }}
      />

      <article
        className="prose-content text-slate-700 dark:text-slate-300"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />

      {/* Share / navigation */}
      <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <Link
            href="/blog"
            className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-primary transition-colors flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-lg">
              arrow_back
            </span>
            All Posts
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500">Share:</span>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                post.title
              )}&url=${encodeURIComponent(
                `https://dinopham.com/blog/${post.slug}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white transition-all text-xs font-bold"
            >
              X
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                `https://dinopham.com/blog/${post.slug}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white transition-all text-xs font-bold"
            >
              in
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
