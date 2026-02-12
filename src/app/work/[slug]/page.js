import Link from "next/link";
import { getAllSlugs, getContentBySlug } from "@/lib/content";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const slugs = getAllSlugs("work");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getContentBySlug("work", slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.excerpt || `${project.title} — Case study by Dino Pham`,
    openGraph: {
      title: project.title,
      description: project.excerpt,
      type: "article",
      images: project.image ? [project.image] : [],
    },
  };
}

export default async function WorkDetailPage({ params }) {
  const { slug } = await params;
  const project = await getContentBySlug("work", slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <Link
        href="/work"
        className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-primary transition-colors mb-8"
      >
        <span className="material-symbols-outlined text-lg">arrow_back</span>
        Back to Work
      </Link>

      {project.image && (
        <div className="aspect-video rounded-2xl overflow-hidden mb-10 shadow-2xl shadow-primary/10">
          <img
            alt={project.title}
            className="w-full h-full object-cover"
            src={project.image}
          />
        </div>
      )}

      <header className="mb-10">
        {project.category && (
          <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">
            {project.category}
          </span>
        )}
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
          {project.title}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
          {project.date && <span>{new Date(project.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>}
          {project.tags && project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-600 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <article
        className="prose-content text-slate-700 dark:text-slate-300"
        dangerouslySetInnerHTML={{ __html: project.contentHtml }}
      />
    </main>
  );
}
