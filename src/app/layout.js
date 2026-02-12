import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: {
    default: "Dino Phạm — Data Analytics Engineer | Portfolio & Blog",
    template: "%s | Dino Phạm",
  },
  description:
    "Phạm Thành Đạt (Dino Phạm) — Data Analytics Engineer at Colgate-Palmolive Vietnam. B.Eng Information Systems, UIT Valedictorian. SQL, Python, PySpark, Power BI, BigQuery. IELTS 7.5. 2 AI Research Papers.",
  keywords: [
    "Data Analytics Engineer",
    "Data Analyst",
    "BigQuery",
    "SQL",
    "Python",
    "PySpark",
    "Power BI",
    "Looker Studio",
    "Machine Learning",
    "MS SQL Server",
    "Dino Pham",
    "Phạm Thành Đạt",
    "Portfolio",
  ],
  authors: [{ name: "Phạm Thành Đạt" }],
  creator: "Phạm Thành Đạt",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://dinopham.github.io",
    siteName: "Dino Phạm",
    title: "Dino Phạm — Data Analytics Engineer | Portfolio & Blog",
    description:
      "Data Analytics Engineer specializing in Python, SQL, BigQuery, Power BI, and data pipelines.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dino Phạm — Data Analytics Engineer",
    description:
      "Portfolio, blog, and contact page for Dino Phạm — Data Analytics Engineer.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 font-display selection:bg-primary selection:text-white antialiased overflow-x-hidden">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
