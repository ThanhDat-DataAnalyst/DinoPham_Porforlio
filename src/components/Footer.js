import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-surface dark:bg-neutral-surface-dark border-t border-stone-200 dark:border-stone-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <Link href="/" className="font-bold text-lg text-slate-900 dark:text-white hover:text-primary transition-colors">
            Dino Phạm
          </Link>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Data Analytics Engineer
          </p>
        </div>
        <div className="flex space-x-6">
          <a
            className="text-slate-400 hover:text-primary transition-colors"
            href="https://linkedin.com/in/tdp-uit/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="text-slate-400 hover:text-primary transition-colors"
            href="https://github.com/dinopham"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="text-slate-400 hover:text-primary transition-colors"
            href="https://facebook.com/thanhdatpham.uit/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook
          </a>
        </div>
        <div className="text-sm text-slate-400">
          © {currentYear} Dino Phạm.
        </div>
      </div>
    </footer>
  );
}
