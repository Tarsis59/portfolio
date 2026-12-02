import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent, githubStats, isLocale } from "@/content";
import { CvDocument } from "@/components/cv/CvDocument";
import { localePath } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/cv">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: lang === "pt" ? "Currículo" : "Résumé",
    alternates: { canonical: localePath(lang, "/cv"), languages: { "pt-BR": "/cv", en: "/en/cv" } },
  };
}

export default async function CvPage({ params }: PageProps<"/[lang]/cv">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <CvDocument content={getContent(lang)} locale={lang} contributions={githubStats.contributions} />;
}
