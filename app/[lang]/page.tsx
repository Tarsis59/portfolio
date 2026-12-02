import { notFound } from "next/navigation";
import { getContent, isLocale } from "@/content";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = getContent(lang);

  return (
    <section id="inicio" className="mx-auto max-w-7xl px-4 pt-32 sm:px-6">
      <h1 className="font-display text-5xl font-semibold tracking-[-0.03em]">{c.profile.name}</h1>
      <p className="mt-4 text-muted">{c.profile.tagline}</p>
    </section>
  );
}
