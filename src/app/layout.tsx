import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { site, hero } from "@/content/site";

const title = `${site.name} — ${site.role}`;
const description = `${site.role} based in ${site.location}. ${hero.intro}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: ["QA Automation Engineer", "Test Automation", "Selenium", "Playwright", "Robot Framework", "AI Engineer", "Generative AI", "LLM", "RAG", "LangGraph", "LangChain", "Multi-Agent Systems", "Python", "FastAPI", "Machine Learning", "India"],
  authors: [{ name: site.name }],
  openGraph: { type: "website", url: site.url, title, description, siteName: site.name },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#2a44f0",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
  url: site.url,
  knowsAbout: ["Test Automation", "Quality Assurance", "Selenium", "Playwright", "Robot Framework", "Artificial Intelligence", "Machine Learning", "Generative AI", "Large Language Models", "Retrieval-Augmented Generation", "Multi-Agent Systems", "Python"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
