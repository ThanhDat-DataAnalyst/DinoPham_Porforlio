import Link from "next/link";

export const metadata = {
  title: "About Dino Phạm — Data Analytics Engineer",
  description:
    "Phạm Thành Đạt (Dino Phạm) — Data Analytics Engineer at Colgate-Palmolive Vietnam. UIT Valedictorian. B.Eng Information Systems. IELTS 7.5.",
};

export default function HomePage() {
  return (
    <main className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Hero Section */}
      <section className="relative mb-32 flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
        {/* Portrait */}
        <div
          className="w-full lg:w-5/12 relative order-2 lg:order-1 animate-spring-up"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="relative aspect-[3/4] rounded-lg overflow-hidden group">
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen animate-float"></div>
            <div
              className="absolute -bottom-10 -right-10 w-72 h-72 bg-orange-200/40 dark:bg-primary/10 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen animate-float"
              style={{ animationDelay: "1s" }}
            ></div>
            <div className="relative h-full w-full rounded-lg overflow-hidden shadow-2xl shadow-primary/10 border border-white/20 dark:border-white/5 transition-transform duration-500 hover:scale-[1.02]">
              <img
                alt="Portrait of Dino Phạm"
                className="w-full h-full object-cover transition-all duration-700 ease-out"
                src="/images/avatar.png"
              />
              <div className="absolute bottom-6 left-6 right-6 p-6 glass-panel rounded-lg shadow-[0_8px_32px_0_rgba(255,92,0,0.1)] backdrop-blur-md">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="block text-xs font-bold text-primary uppercase tracking-widest mb-1">
                      Data Analytics Engineer
                    </span>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                      Dino Phạm
                    </h2>
                  </div>
                  <div className="flex gap-2">
                    <a
                      className="w-8 h-8 rounded-full bg-white dark:bg-white/10 flex items-center justify-center text-slate-900 dark:text-white hover:bg-primary hover:text-white transition-colors"
                      href="https://linkedin.com/in/tdp-uit/"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="LinkedIn"
                    >
                      <span className="text-sm font-bold">in</span>
                    </a>
                    <a
                      className="w-8 h-8 rounded-full bg-white dark:bg-white/10 flex items-center justify-center text-slate-900 dark:text-white hover:bg-primary hover:text-white transition-colors"
                      href="https://github.com/dinopham"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="GitHub"
                    >
                      <span className="text-sm font-bold">Gh</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Intro */}
        <div className="w-full lg:w-7/12 order-1 lg:order-2 lg:pt-12 animate-spring-up">
          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white tracking-tight leading-[1.1] mb-8">
            Data meets <br />
            <span className="text-gradient inline-block">
              Actionable Insights.
            </span>
          </h1>
          <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
            <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-light mb-6">
              A dedicated Data Analytics Engineer turning raw data into{" "}
              <strong className="text-primary font-medium">
                business decisions
              </strong>{" "}
              with{" "}
              <strong className="text-primary font-medium">
                technical precision
              </strong>
              .
            </p>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Graduating as <strong>Valedictorian</strong> with a{" "}
              <strong>B.Eng in Information Systems</strong> from the University
              of Information Technology (UIT – VNU-HCM), with full scholarship
              for 6 out of 8 terms. Published{" "}
              <strong>2 AI Research Papers</strong> (2023 &amp; 2024).
            </p>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              Currently at <strong>Colgate-Palmolive Vietnam</strong>, I build
              robust data pipelines and analytical frameworks — from MRO
              consumption analysis to material lifetime optimization. In
              parallel, I serve as a{" "}
              <strong>Part-time Teaching Assistant</strong> for SQL &amp; Data
              Analytics courses at <strong>TheHauData</strong>. Previously drove
              supply chain &amp; marketing strategy at KAMEREO and data quality
              initiatives at Asia Commercial Bank.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 mt-8">
            <div className="glass-panel px-5 py-3 rounded-2xl flex items-center gap-3 text-slate-700 dark:text-slate-200 shadow-sm hover:shadow-md transition-all cursor-default">
              <span className="material-symbols-outlined text-primary">
                location_on
              </span>
              <span className="text-sm font-medium">
                Ho Chi Minh City, Vietnam
              </span>
            </div>
            <div className="glass-panel px-5 py-3 rounded-2xl flex items-center gap-3 text-slate-700 dark:text-slate-200 shadow-sm hover:shadow-md transition-all cursor-default">
              <span className="material-symbols-outlined text-primary">
                work
              </span>
              <span className="text-sm font-medium">Colgate-Palmolive VN</span>
            </div>
            <div className="glass-panel px-5 py-3 rounded-2xl flex items-center gap-3 text-slate-700 dark:text-slate-200 shadow-sm hover:shadow-md transition-all cursor-default">
              <span className="material-symbols-outlined text-primary">
                school
              </span>
              <span className="text-sm font-medium">UIT Valedictorian 🎓</span>
            </div>
            <div className="glass-panel px-5 py-3 rounded-2xl flex items-center gap-3 text-slate-700 dark:text-slate-200 shadow-sm hover:shadow-md transition-all cursor-default">
              <span className="material-symbols-outlined text-primary">
                translate
              </span>
              <span className="text-sm font-medium">IELTS 7.5</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="mb-32 relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-2 block">
            My Toolkit
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            Skills &amp; Technologies
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 text-lg">
            From data engineering to visualization — the tools I use daily to
            deliver impact.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TechCard
            icon="query_stats"
            iconBg="bg-blue-50 dark:bg-blue-900/20"
            iconColor="text-blue-600 dark:text-blue-400"
            title="SQL"
            tag="Core"
            description="Expert-level SQL across BigQuery, MS SQL Server, and PostgreSQL. Complex analytical queries, window functions, CTEs, and data modeling at scale."
            barColor="bg-blue-500"
            barWidth="w-[98%]"
          />
          <TechCard
            icon="terminal"
            iconBg="bg-orange-50 dark:bg-orange-900/20"
            iconColor="text-primary"
            title="Python"
            tag="Analytics"
            description="Pandas, NumPy, PySpark, and Machine/Deep Learning. From data wrangling and automation to building predictive models and AI research."
            barColor="bg-primary"
            barWidth="w-[95%]"
          />
          <TechCard
            icon="dashboard"
            iconBg="bg-purple-50 dark:bg-purple-900/20"
            iconColor="text-purple-600 dark:text-purple-400"
            title="Power BI & Looker"
            tag="Visualization"
            description="Building executive dashboards, CM1 reports, ABC Analysis, and P&L reports that drive real business decisions."
            barColor="bg-purple-500"
            barWidth="w-[92%]"
          />
          <TechCard
            icon="cloud"
            iconBg="bg-green-50 dark:bg-green-900/20"
            iconColor="text-green-600 dark:text-green-400"
            title="Google Cloud & BigQuery"
            tag="Cloud"
            description="Data warehousing, ETL pipelines, and large-scale analytics on Google Cloud Platform. BigQuery expert for enterprise data processing."
            barColor="bg-green-500"
            barWidth="w-[90%]"
          />
          <TechCard
            icon="code"
            iconBg="bg-red-50 dark:bg-red-900/20"
            iconColor="text-red-600 dark:text-red-400"
            title="R & JavaScript"
            tag="Programming"
            description="Statistical analysis in R. Full-stack web with JavaScript, Java, HTML/CSS. Google Apps Script for workflow automation."
            barColor="bg-red-500"
            barWidth="w-[85%]"
          />
          <TechCard
            icon="psychology"
            iconBg="bg-amber-50 dark:bg-amber-900/20"
            iconColor="text-amber-600 dark:text-amber-400"
            title="ML / AI & Big Data"
            tag="Advanced"
            description="Machine & Deep Learning models, PySpark, Hadoop. Published 2 AI Research Papers (2023 & 2024). Data Mining algorithms for business insights."
            barColor="bg-amber-500"
            barWidth="w-[88%]"
          />
        </div>

        {/* Certifications & Awards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-neutral-surface-dark rounded-2xl p-8 border border-stone-200 dark:border-stone-800 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">
                  verified
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Certifications
              </h3>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-sm mt-1">
                  check_circle
                </span>
                <span className="text-slate-600 dark:text-slate-400 text-sm">
                  Google Data Analytics Specialization
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-sm mt-1">
                  check_circle
                </span>
                <span className="text-slate-600 dark:text-slate-400 text-sm">
                  Foundations of Business Intelligence
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-sm mt-1">
                  check_circle
                </span>
                <span className="text-slate-600 dark:text-slate-400 text-sm">
                  IELTS 7.5 (Academic)
                </span>
              </li>
            </ul>
          </div>
          <div className="bg-white dark:bg-neutral-surface-dark rounded-2xl p-8 border border-stone-200 dark:border-stone-800 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">
                  emoji_events
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Awards &amp; Honors
              </h3>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-sm mt-1">
                  star
                </span>
                <span className="text-slate-600 dark:text-slate-400 text-sm">
                  Valedictorian (Top Graduate) — UIT VNU-HCM
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-sm mt-1">
                  star
                </span>
                <span className="text-slate-600 dark:text-slate-400 text-sm">
                  2 AI Research Papers Published (2023 &amp; 2024)
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-sm mt-1">
                  star
                </span>
                <span className="text-slate-600 dark:text-slate-400 text-sm">
                  Full Scholarship (6/8 terms) &amp; UIT Advance Scholarship
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-sm mt-1">
                  star
                </span>
                <span className="text-slate-600 dark:text-slate-400 text-sm">
                  Partial Scholarship (2/8 terms)
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mb-32">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12 border-b border-stone-200 dark:border-stone-800 pb-4">
          Work Experience
        </h2>
        <div className="space-y-8">
          <TimelineItem
            period="Nov 2025 – Present"
            title="Data Analytics Engineer"
            company="Colgate-Palmolive Vietnam"
            badge="Full-time"
            description="Developing robust data pipelines and analytical frameworks. Leading projects such as MRO consumption analysis and material lifetime optimization."
            active
          />
          <TimelineItem
            period="Nov 2025 – Present"
            title="Teaching Assistant — SQL &amp; Data Analytics"
            company="TheHauData"
            badge="Part-time"
            description="Assisting in teaching SQL and Data Analytics courses. Supporting students with hands-on exercises, query optimization, and real-world data analysis projects."
            active
          />
          <TimelineItem
            period="Jan 2025 – Nov 2025"
            title="Data Analyst Executive"
            company="KAMEREO"
            description="Developed dashboards and reports supporting supply chain & marketing strategy. Analyzed trends and high-performing SKUs with Power BI. Built a specialized website for managing pricing. Improved data quality and advised on marketing strategies."
          />
          <TimelineItem
            period="Jul 2024 – Feb 2025"
            title="Data Analyst (Contract)"
            company="ACB (Asia Commercial Bank)"
            description="Collaborated with Business Units for requirement gathering. Utilized SQL to filter and analyze data for individual use cases. Evaluated and prioritized cases by business impact. Generated reports with actionable insights for informed decision-making."
          />
          <TimelineItem
            period="Education"
            title="B.Eng in Information Systems"
            company="University of Information Technology — VNU-HCM"
            description="Valedictorian (Top Graduate). Full Scholarship 6/8 terms. Published 2 AI Research Papers. UIT Advance Scholarship recipient."
            last
          />
        </div>
      </section>

      {/* Soft Skills */}
      <section className="mb-32">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12 border-b border-stone-200 dark:border-stone-800 pb-4">
          Soft Skills
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: "bar_chart", label: "Data Visualization" },
            { icon: "analytics", label: "Statistical Mindset" },
            { icon: "forum", label: "Communication" },
            { icon: "summarize", label: "Reporting & Presentation" },
          ].map((skill) => (
            <div
              key={skill.label}
              className="bg-white dark:bg-neutral-surface-dark rounded-2xl p-6 border border-stone-200 dark:border-stone-800 shadow-sm text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <span className="material-symbols-outlined text-3xl text-primary mb-3 block">
                {skill.icon}
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {skill.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className="text-center py-20 relative overflow-hidden rounded-2xl bg-slate-900 text-white"
        id="contact"
      >
        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-[100px] opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full blur-[100px] opacity-20 transform -translate-x-1/2 translate-y-1/2"></div>
        <div className="relative z-10 max-w-2xl mx-auto px-4">
          <span className="material-symbols-outlined text-5xl mb-6 text-primary animate-float">
            forum
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let&apos;s build something impactful.
          </h2>
          <p className="text-slate-300 text-lg mb-10 leading-relaxed">
            Whether you need data pipeline architecture, analytics dashboards,
            or just a conversation about turning data into decisions — I&apos;m
            always open to connect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-primary text-white font-bold rounded-lg shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 transition-all flex items-center justify-center"
            >
              <span className="material-symbols-outlined mr-2">mail</span>
              Get in Touch
            </Link>
            <a
              className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center"
              href="mailto:datdino.data@gmail.com"
            >
              <span className="material-symbols-outlined mr-2">
                alternate_email
              </span>
              datdino.data@gmail.com
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function TechCard({
  icon,
  iconBg,
  iconColor,
  title,
  tag,
  description,
  barColor,
  barWidth,
}) {
  return (
    <div className="group relative bg-white dark:bg-neutral-surface-dark rounded-2xl p-8 border border-stone-200 dark:border-stone-800 shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
      <div
        className={`w-12 h-12 rounded-2xl ${iconBg} ${iconColor} flex items-center justify-center mb-6 border border-stone-100 dark:border-stone-800`}
      >
        <span className="material-symbols-outlined">{icon}</span>
      </div>
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
        {title}
        <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-500">
          {tag}
        </span>
      </h3>
      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
        {description}
      </p>
      <div className="w-full bg-stone-100 dark:bg-stone-800 rounded-full h-1.5 overflow-hidden">
        <div className={`${barColor} h-full rounded-full ${barWidth}`}></div>
      </div>
    </div>
  );
}

function TimelineItem({ period, title, company, badge, description, active, last }) {
  return (
    <div className="flex flex-col md:flex-row gap-6 md:gap-12 group">
      <div className="md:w-1/4">
        <span className="inline-block px-3 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-sm font-bold text-slate-600 dark:text-slate-400">
          {period}
        </span>
      </div>
      <div
        className={`md:w-3/4 relative ${
          !last ? "pb-8 border-b border-stone-100 dark:border-stone-800" : ""
        }`}
      >
        <div
          className={`absolute -left-[3.25rem] md:-left-[3.25rem] top-1.5 w-3 h-3 rounded-full ring-4 ring-white dark:ring-background-dark hidden md:block group-hover:scale-125 transition-transform ${
            active
              ? "bg-primary"
              : "bg-stone-300 dark:bg-stone-700 group-hover:bg-primary transition-all"
          }`}
        ></div>
        <div className="flex items-center gap-3 flex-wrap">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            {title}
          </h3>
          {badge && (
            <span
              className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                badge === "Full-time"
                  ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                  : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
              }`}
            >
              {badge}
            </span>
          )}
        </div>
        <p className="text-primary font-medium mb-3">{company}</p>
        <p className="text-slate-600 dark:text-slate-400">{description}</p>
      </div>
    </div>
  );
}
