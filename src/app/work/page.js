import Link from "next/link";
import { getAllContent } from "@/lib/content";

export const metadata = {
  title: "Work",
  description:
    "Explore Dino Pham's portfolio of data engineering projects including pipeline architecture, analytics platforms, and BI dashboards.",
};

export default function WorkPage() {
  const projects = getAllContent("work");

  return (
    <main className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <header className="mb-16 md:mb-24 text-center max-w-3xl mx-auto">
        <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">
          Case Studies
        </span>
        <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
          Architecting <br />
          <span className="text-primary">Data Reality.</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          A collection of engineering challenges solved through scalable
          pipelines, robust modeling, and intuitive visualization.
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-12 relative">
        {/* Sidebar filters */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="lg:sticky lg:top-32 space-y-8">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">
                  filter_list
                </span>
                Filter by Tool
              </h3>
              <div className="flex flex-wrap lg:flex-col gap-2">
                <button className="group flex items-center justify-between w-full px-4 py-3 rounded-lg bg-white dark:bg-neutral-surface-dark shadow-sm hover:shadow-md hover:shadow-primary/10 border-l-4 border-primary transition-all">
                  <span className="font-medium text-slate-900 dark:text-white">
                    All Projects
                  </span>
                  <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-full">
                    {projects.length}
                  </span>
                </button>
              </div>
            </div>
            <div className="hidden lg:block p-6 bg-primary/5 rounded-lg border border-primary/10">
              <span className="material-symbols-outlined text-primary text-3xl mb-3">
                lightbulb
              </span>
              <h4 className="font-bold text-slate-900 dark:text-white mb-2">
                Did you know?
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Click on any project to read the full case study with technical
                details and results.
              </p>
            </div>
          </div>
        </aside>

        {/* Project cards */}
        <div className="flex-1">
          {projects.length === 0 ? (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-6xl text-slate-300 dark:text-slate-600 mb-4">
                folder_open
              </span>
              <p className="text-slate-500 dark:text-slate-400 text-lg">
                No projects yet. Add <code>.md</code> files to{" "}
                <code>content/work/</code> to get started.
              </p>
            </div>
          ) : (
            <div className="masonry-grid">
              {projects.map((project) => (
                <article
                  key={project.slug}
                  className="masonry-item group relative bg-white dark:bg-neutral-surface-dark rounded-2xl overflow-hidden shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_50px_-12px_rgba(255,94,0,0.15)] transition-all duration-500 hover:-translate-y-1"
                >
                  {project.image && (
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        src={project.image}
                      />
                      <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors duration-300"></div>
                      {project.category && (
                        <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/80 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                          {project.category}
                        </div>
                      )}
                    </div>
                  )}
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                      {project.excerpt}
                    </p>
                    {project.tags && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-600 dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end">
                      <Link
                        href={`/work/${project.slug}`}
                        className="text-sm font-bold text-slate-900 dark:text-white hover:text-primary dark:hover:text-primary flex items-center gap-1 group/link"
                      >
                        View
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
