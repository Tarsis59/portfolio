import { notFound } from "next/navigation";
import { getContent, isLocale } from "@/content";
import { Hero } from "@/components/sections/Hero";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = getContent(lang);

  return (
    <>
      <Hero content={c} />
    </>
  );
}
