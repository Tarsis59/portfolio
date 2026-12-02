# Product

<!-- impeccable:product-schema 1 -->

Source: the user-approved design spec `docs/superpowers/specs/2026-12-02-site-portfolio-design.md` (approved 2026-12-02) and the verified inventory in the owner's private notes. No separate interview round was run; every fact below was confirmed in that approval.

## Platform

web

## Stack

Next.js 16.4 (App Router, cacheComponents), React 19, TypeScript, Tailwind CSS v4, React Three Fiber, GSAP + ScrollTrigger, Lenis, motion. Deployed on Vercel. Chosen by Claude as option A and approved by the user.

## Users

1. Recruiters and hiring managers deciding whether to call Társis for an interview (remote, hybrid or on-site; Brazil and abroad, hence PT and EN).
2. Business owners deciding whether to hire him to build a system (CRM, WhatsApp agent, automation, site or app).

## Product Purpose

Prove within seconds that Társis builds real end-to-end systems in production (database, WhatsApp, AI agents, automation) and turn that into one of two actions: call him for an interview, or request a quote. Success: interview invitations and quote requests via WhatsApp or e-mail.

## Positioning

A full stack engineer whose AI agents are measured, not claimed: batteries of real conversations, cost per reply tracked, Row Level Security tested in the database. The site itself is public code held to the same bar.

## Capabilities and Constraints

- Two locales: Portuguese at `/`, English at `/en`; CV PDF per locale generated from the same content.
- Quote request opens WhatsApp (wa.me/5573998489747) or e-mail with the message prefilled; no backend.
- Agent demo is scripted and labeled as such; no live LLM on the page.
- Client work is anonymized (clinic network, sports academy network, construction company, audiovisual production company, distributor). The sports-network CRM is team work and is labeled "Projeto em equipe · Nogma".

## Brand Commitments

- Palette pinned by the user: deep night blue ground, electric blue #2F5BFF, teal #0EA5A4, lime #B9F24A accents (shared with the printed CV).
- Type pinned by the user: Space Grotesk (display) + Inter (text), matching the CV.
- Dark by default with a light theme toggle.
- Keep Kubernetes, Kafka and Prometheus in the skills list; keep APOSTA-SITE visible (user decisions).

## Evidence on Hand

Numbers (all verified in the inventory): 1.868 tests; cost per reply −70% (US$ 0.0179 → 0.0055); 19/20 correct conversations at US$ 0.0007; 216 migrations; 343 test files; 84 migrations; 3.300+ GitHub contributions (live). No testimonials, client logos or screenshots of client systems exist or may be invented.

## Product Principles

- Proof over adjectives: every claim carries a number or a mechanism.
- Two doors, one page: recruiters and clients each find their action within one scroll.
- Respect the client: no names, no data, team work credited.
- Fast and accessible on a mid-range phone.

## Accessibility & Inclusion

WCAG 2.2 AA contrast, full keyboard path, visible focus, `prefers-reduced-motion` honored (no animated 3D, no smooth scroll), static fallback when WebGL is unavailable.
