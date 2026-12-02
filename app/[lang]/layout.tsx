import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Space_Grotesk } from "next/font/google";
import "../globals.css";
import { getContent, isLocale, locales, type Locale } from "@/content";
import { SITE_URL, htmlLang, localePath } from "@/lib/site";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LocaleSuggestion } from "@/components/layout/LocaleSuggestion";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
  weight: ["500", "600", "700"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070b18" },
    { media: "(prefers-color-scheme: light)", color: "#f7f8fc" },
  ],
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const c = getContent(lang);
  const title = `${c.profile.name} · ${c.profile.title}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s · ${c.profile.name}` },
    description: c.profile.summary,
    alternates: {
      canonical: localePath(lang),
      languages: { "pt-BR": "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      type: "profile",
      locale: lang === "pt" ? "pt_BR" : "en_US",
      url: localePath(lang),
      siteName: c.profile.name,
      title,
      description: c.profile.tagline,
    },
    twitter: { card: "summary_large_image", title, description: c.profile.tagline },
    authors: [{ name: c.profile.name, url: c.contact.github }],
  };
}

const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"||t==="dark"?t:"dark"}catch(e){document.documentElement.dataset.theme="dark"}`;

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale: Locale = lang;
  const c = getContent(locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Társis Carvalho Barreto",
    alternateName: c.profile.name,
    jobTitle: c.profile.title,
    url: `${SITE_URL}${localePath(locale) === "/" ? "" : localePath(locale)}`,
    email: `mailto:${c.contact.email}`,
    sameAs: [c.contact.linkedin, c.contact.github],
    alumniOf: { "@type": "CollegeOrUniversity", name: c.education.school },
    worksFor: { "@type": "Organization", name: "Nogma" },
    knowsLanguage: ["pt-BR", "en"],
  };

  return (
    <html lang={htmlLang(locale)} data-theme="dark" className={`${inter.variable} ${grotesk.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body className="relative antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-bg-2 focus:px-4 focus:py-2"
        >
          {c.ui.skip}
        </a>
        <MotionProvider>
          <Navbar locale={locale} ui={c.ui} name={c.profile.name} />
          {locale === "pt" ? <LocaleSuggestion text={c.ui.suggestEn} dismiss={c.ui.dismiss} /> : null}
          <main id="conteudo" className="relative z-10">
            {children}
          </main>
          <Footer locale={locale} content={c} />
        </MotionProvider>
      </body>
    </html>
  );
}
