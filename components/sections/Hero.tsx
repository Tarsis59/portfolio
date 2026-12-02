import type { SiteContent } from "@/content";
import { HeroVisual } from "@/components/three/HeroVisual";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowDownRight, Whatsapp } from "@/components/ui/Icon";

export function Hero({ content }: { content: SiteContent }) {
  const { profile, ui, contact } = content;
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden">
      <HeroVisual labels={ui.nodes.split("|")} alt={ui.heroAlt} />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-bg via-bg/85 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pb-20">
        <h1
          id="inicio-titulo"
          className="font-display text-[clamp(3rem,10.5vw,8.5rem)] font-semibold leading-[0.9] tracking-[-0.04em]"
        >
          {first} <span className="text-accent-2">{rest.join(" ")}</span>
        </h1>
        <p className="mt-5 max-w-3xl text-balance font-display text-lg font-medium text-text sm:text-2xl">{profile.title}</p>
        <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">{profile.tagline}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <MagneticButton href="#experiencia">
            {ui.pathJob}
            <ArrowDownRight size={17} />
          </MagneticButton>
          <MagneticButton href="#casos" variant="ghost">
            {ui.pathSystem}
            <ArrowDownRight size={17} />
          </MagneticButton>
          <MagneticButton href={`https://wa.me/${contact.whatsapp}`} variant="quiet" external>
            <Whatsapp size={17} />
            {ui.whatsapp}
          </MagneticButton>
        </div>

        <p className="mt-8 flex items-center gap-2.5 text-sm text-muted">
          <span className="relative flex size-2.5" aria-hidden>
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-60" />
            <span className="relative inline-flex size-2.5 rounded-full bg-lime" />
          </span>
          {ui.available}
        </p>
      </div>
    </section>
  );
}
