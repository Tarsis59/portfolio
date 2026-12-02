import { notFound } from "next/navigation";
import { getContent, githubStats, isLocale } from "@/content";
import { Hero } from "@/components/sections/Hero";
import { Metrics } from "@/components/sections/Metrics";
import { Services } from "@/components/sections/Services";
import { Cases } from "@/components/sections/Cases";
import { Projects } from "@/components/sections/Projects";
import { AgentDemo } from "@/components/sections/AgentDemo";
import { Experience } from "@/components/sections/Experience";
import { Stack } from "@/components/sections/Stack";
import { Fundamentals } from "@/components/sections/Fundamentals";
import { Contact } from "@/components/sections/Contact";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = getContent(lang);

  return (
    <>
      <Hero content={c} />
      <Metrics metrics={c.metrics} contributions={githubStats.contributions} locale={lang} title={c.ui.metricsTitle} />
      <Services services={c.services} title={c.ui.servicesTitle} />
      <Cases content={c} />
      <AgentDemo locale={lang} ui={c.ui} />
      <Projects content={c} />
      <Experience content={c} />
      <Stack content={c} />
      <Fundamentals content={c} />
      <Contact locale={lang} content={c} />
    </>
  );
}
