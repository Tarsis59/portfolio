# Site-portfólio Társis Barreto — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and publish a bilingual (PT/EN) portfolio site with a 3D hero, scroll-driven case studies, a scripted agent demo, a quote form and auto-generated CV PDFs, all fed by one typed content source.

**Architecture:** Next.js 16 App Router with `next-intl` locale routing (`/` = pt, `/en`). All copy and numbers live in `content/` (zod-validated TS modules per locale); every section is a server component that receives typed content, with client islands only for motion, 3D, the chat demo and the form. The 3D scene is a lazily loaded R3F canvas with a static image fallback.

**Tech Stack:** Next.js 16, React 19, TypeScript (strict), Tailwind CSS v4, next-intl, React Three Fiber + drei + three, GSAP + ScrollTrigger, Lenis, motion (Framer Motion), zod, simple-icons, Vitest, Playwright + @axe-core/playwright, Lighthouse CI, GitHub Actions, Vercel.

**Spec:** `docs/superpowers/specs/2026-12-02-site-portfolio-design.md` (read sections 4, 5, 7, 8, 10, 11 and 15 before any task).

## Global Constraints

- Locales: `pt` (default, served at `/`) and `en` (served at `/en`); `localePrefix: 'as-needed'`.
- Palette tokens: night `#0b1224`, night-2 `#131c36`, ink `#0f172a`, accent `#2F5BFF`, accent-2 `#0EA5A4`, lime `#B9F24A`; dark theme default, light theme toggle.
- Fonts: Space Grotesk (headings) + Inter (body) via `next/font/google` (self-hosted at build).
- Public contact: `tarsiscarvalhobarreto@gmail.com`, WhatsApp `5573998489747` (display `(73) 99848-9747`), LinkedIn `https://www.linkedin.com/in/t%C3%A1rsis-barreto-59u59/`, GitHub `https://github.com/Tarsis59`.
- No client names, third-party people, phones, conversations, IPs or infra IDs anywhere in the repo. Clients are "rede de clínicas" / "rede esportiva" / "construtora" / "plataforma de campeonatos" / "produtora audiovisual" / "distribuidora" (EN: "clinic network", "sports academy network", "construction company", "tournament platform", "audiovisual production company", "distributor").
- Every public number comes from `C:\Users\tarsi\Portfolio-Base\inventario\*.md`; the sports-network CRM always carries the badge "Projeto em equipe · Nogma" / "Team project · Nogma".
- `prefers-reduced-motion: reduce` → no Lenis, no GSAP pins/scrub, no animated 3D (static fallback image), reveals instant.
- 3D canvas: `next/dynamic` with `ssr: false`, mounted after first paint; no external models or textures.
- Lighthouse CI hard gates: accessibility ≥ 0.95, seo = 1, best-practices ≥ 0.95; performance ≥ 0.90 is `warn`.
- Secrets: none in the repo. `.client-blocklist.txt` is git-ignored and local only.
- Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

- 360 px wide phone with long Portuguese words → no horizontal scroll anywhere (pinned sections and timeline included). Test in Task 13 (Playwright `no-horizontal-overflow` at 360×740 for `/` and `/en`).
- Browser without WebGL or with reduced motion → hero shows the fallback image and all section text is visible without scrolling animations. Test in Task 5 (`hero shows fallback when reduced motion`) and Task 13.
- Quote form with accents, emoji, line breaks and `&`/`#`/`?` in fields → WhatsApp and mailto URLs decode back to the exact message. Test in Task 10 (`round-trips special characters`).
- Keyboard-only visitor → can reach both hero path buttons, every case, the chat demo scenario buttons and the form, with visible focus; pinned scroll sections do not trap focus. Test in Task 13 (Playwright tab-order test) and axe.
- GitHub stats file missing, malformed or with a low value → strip shows `3.300+` / `3,300+`, never `NaN`, `0+` or an error. Test in Task 12 (`falls back to floor`).

---

## File Structure

```
app/[locale]/layout.tsx            locale layout, fonts, providers, metadata
app/[locale]/page.tsx              home: composes sections in spec order
app/[locale]/cv/page.tsx           printable A4 CV from content
app/[locale]/opengraph-image.tsx   OG image per locale
app/sitemap.ts, app/robots.ts
i18n/routing.ts, i18n/request.ts, middleware.ts
content/schema.ts                  zod schemas + exported types
content/pt.ts, content/en.ts       all copy and numbers per locale
content/github-stats.json          {contributions, publicRepos, updatedAt}
content/index.ts                   getContent(locale)
lib/format.ts                      formatContributions
lib/quote.ts                       quote schema + URL builders
lib/chat/engine.ts                 scripted chat state machine
lib/guard.ts                       content guard (patterns + blocklist)
components/providers/MotionProvider.tsx   Lenis + GSAP + reduced-motion context
components/layout/{Navbar,Footer,ThemeToggle,LocaleSwitch}.tsx
components/ui/{Section,RevealText,MagneticButton,Chip,Counter,TiltCard}.tsx
components/three/{Constellation,ConstellationCanvas}.tsx
components/sections/{Hero,Metrics,Services,Cases,CaseDiagram,Projects,AgentDemo,Experience,Stack,Fundamentals,Contact,QuoteForm}.tsx
components/cv/CvDocument.tsx
scripts/check-content.mjs          runs lib/guard over repo files
scripts/github-stats.mjs           GraphQL fetch → content/github-stats.json
scripts/build-cv.mjs               Chrome headless → public/*.pdf
public/hero-fallback.webp, public/Tarsis-Barreto-Curriculo.pdf, public/Tarsis-Barreto-Resume.pdf
tests/unit/*.test.ts, tests/e2e/*.spec.ts
.github/workflows/{ci.yml,github-stats.yml}, lighthouserc.json
```

---

### Task 1: Project scaffold and tooling

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `app/globals.css`, `eslint.config.mjs`, `.prettierrc`, `vitest.config.ts`, `playwright.config.ts`, `.gitignore`, `README.md`, `tests/unit/smoke.test.ts`

**Interfaces:**
- Produces: npm scripts `dev`, `build`, `start`, `lint`, `typecheck` (`tsc --noEmit`), `test` (vitest run), `e2e` (playwright test), `check:content`, `cv`, `stats`.

- [ ] **Step 1:** In `C:\Users\tarsi\Projetos\portfolio` (already holds `docs/`), run `git init -b main`, then scaffold with `npx create-next-app@latest . --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm` (answer to keep existing `docs/`). Confirm Tailwind v4 (`@import "tailwindcss"` in `app/globals.css`).
- [ ] **Step 2:** Install: `next-intl zod three @react-three/fiber @react-three/drei gsap lenis motion simple-icons` and dev `vitest @vitejs/plugin-react jsdom @testing-library/react @playwright/test @axe-core/playwright prettier @lhci/cli husky`. Run `npx playwright install chromium`.
- [ ] **Step 3:** `.gitignore` adds `.client-blocklist.txt`, `.env*`, `/test-results`, `/playwright-report`, `.lighthouseci`. TS `strict: true`.
- [ ] **Step 4: Write `tests/unit/smoke.test.ts`:** `expect(1 + 1).toBe(2)`; run `npm test` → PASS. Run `npm run build` → exits 0.
- [ ] **Step 5: Commit** `chore: scaffold Next.js 16 portfolio with tooling`.

### Task 2: Content model and data (PT/EN)

**Files:**
- Create: `content/schema.ts`, `content/pt.ts`, `content/en.ts`, `content/github-stats.json`, `content/index.ts`, `lib/format.ts`
- Test: `tests/unit/content.test.ts`, `tests/unit/format.test.ts`

**Interfaces:**
- Produces:
  - `type Locale = 'pt' | 'en'`
  - `type Metric = { id: string; value: string; label: string; context: string; source: 'static' | 'github' }`
  - `type CaseStep = { id: string; label: string; detail: string }`
  - `type CaseStudy = { slug: string; title: string; client: string; team: boolean; problem: string; solution: string; results: string[]; steps: CaseStep[]; stack: string[] }`
  - `type Project = { slug: string; title: string; kind: string; description: string; stack: string[]; repoUrl?: string; liveUrl?: string; privateNote?: string }`
  - `type Job = { company: string; role: string; period: string; place: string; highlights: string[]; stack: string[] }`
  - `type StackGroup = { area: string; items: { name: string; icon?: string }[] }` (`icon` = simple-icons slug)
  - `type SiteContent = { profile: { name: string; title: string; tagline: string; summary: string }; metrics: Metric[]; services: { title: string; text: string }[]; cases: CaseStudy[]; projects: Project[]; experience: Job[]; stack: StackGroup[]; fundamentals: { title: string; text: string; repoUrl?: string }[]; contact: { email: string; whatsapp: string; whatsappDisplay: string; linkedin: string; github: string }; ui: Record<string, string> }`
  - `getContent(locale: Locale): SiteContent` (parses with zod; throws on invalid)
  - `formatContributions(n: number | undefined, locale: Locale): string` — floor to hundreds, minimum 3300; pt `3.300+`, en `3,300+`.

- [ ] **Step 1: Write failing tests** in `tests/unit/format.test.ts`: `formatContributions(3329,'pt')==='3.300+'`, `(4891,'en')==='4,800+'`, `(undefined,'pt')==='3.300+'`, `(120,'en')==='3,300+'`, `(NaN,'pt')==='3.300+'`.
- [ ] **Step 2:** Write failing tests in `tests/unit/content.test.ts`: both locales parse; same number of metrics, cases, projects, jobs in pt and en; metric ids are `tests`, `cost`, `agent`, `contrib`; metric values pt are `1.868`, `−70%`, `19/20`, source of `contrib` is `github`; the case with `slug === 'crm-rede-esportiva'` has `team === true`; projects `aposta-site` and `chat-interview` have no `repoUrl` and have `privateNote`; `raio-x-2026` repoUrl is `https://github.com/Tarsis59/raio-x-2026`; every `repoUrl` starts with `https://github.com/Tarsis59/`.
- [ ] **Step 3:** Run `npm test` → FAIL (modules missing).
- [ ] **Step 4:** Implement schema, `format.ts`, `index.ts`, and write `pt.ts`/`en.ts` copy from `C:\Users\tarsi\Portfolio-Base\inventario\01..03`, `linkedin\textos-novos.md` and `curriculo\curriculo.html`. Cases (slugs): `crm-rede-clinicas`, `crm-rede-esportiva`, `gestao-obras`, `campeonatos`, `chat-interview`. Projects: `raio-x-2026`, `imersa-3d`, `aposta-site`, `chat-interview`. Metric contexts exactly as spec §15.3. `github-stats.json` initial `{ "contributions": 3329, "publicRepos": 19, "updatedAt": "2026-12-02" }`.
- [ ] **Step 5:** `npm test` → PASS. **Commit** `feat: typed bilingual content model`.

### Task 3: Content guard (no client data)

**Files:**
- Create: `lib/guard.ts`, `scripts/check-content.mjs`, `.husky/pre-commit`
- Test: `tests/unit/guard.test.ts`

**Interfaces:**
- Produces: `type Violation = { rule: string; match: string }`; `checkText(text: string, blocklist?: string[]): Violation[]`. Rules: `phone` (BR phone patterns whose digits ≠ `73998489747`), `cpf`, `cnpj`, `ipv4` (excluding `0.0.0.0`, `127.0.0.1`), `email` (any address ≠ `tarsiscarvalhobarreto@gmail.com` and ≠ `noreply@anthropic.com`), `supabase-ref` (`[a-z]{20}\.supabase\.co`), `blocklist` (case-insensitive whole-word).
- `scripts/check-content.mjs`: scans tracked files under `content/ app/ components/ lib/ public/*.svg README.md`; loads `.client-blocklist.txt` if present (one term per line); exits 1 listing `file: rule match`.

- [ ] **Step 1: Write failing tests:** `checkText('ligue (73) 99848-9747')` → `[]`; `checkText('ligue (11) 91234-5678')[0].rule === 'phone'`; CPF `123.456.789-09` flagged; `10.0.0.5` flagged, `127.0.0.1` not; `fulano@empresa.com` flagged, own gmail not; `abcdefghijklmnopqrst.supabase.co` flagged; `checkText('Acme Corp contratou', ['acme'])[0].rule === 'blocklist'`; `checkText('acmeist', ['acme'])` → `[]`.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS; `npm run check:content` → exit 0.
- [ ] **Step 5:** Create local `.client-blocklist.txt` from the "Confidencial" sections of the inventory files (never committed); husky pre-commit runs `npm run check:content`. **Commit** `feat: content guard against client data leaks`.

### Task 4: i18n routing, layout shell, SEO and design system

**Files:**
- Create: `i18n/routing.ts`, `i18n/request.ts`, `middleware.ts`, `app/[locale]/layout.tsx`, `app/[locale]/page.tsx` (placeholder sections), `app/[locale]/opengraph-image.tsx`, `app/sitemap.ts`, `app/robots.ts`, `components/providers/MotionProvider.tsx`, `components/layout/{Navbar,Footer,ThemeToggle,LocaleSwitch}.tsx`, `components/ui/{Section,RevealText,MagneticButton,Chip}.tsx`
- Modify: `app/globals.css` (tokens from Global Constraints as CSS variables + `@theme`)
- Test: `tests/e2e/shell.spec.ts`

**Interfaces:**
- Consumes: `getContent`, `Locale`.
- Produces: `<Section id: string; eyebrow?: string; title: string>`; `<RevealText text: string; as?: 'h1'|'h2'|'p'>`; `<MagneticButton href: string; variant: 'primary'|'ghost'>`; `useMotionPrefs(): { reduced: boolean; lenis: Lenis | null }` from `MotionProvider`. Section ids used by later tasks: `inicio`, `numeros`, `servicos`, `casos`, `projetos`, `agente`, `experiencia`, `stack`, `fundamentos`, `contato`.

- [ ] **Step 1: Write failing e2e:** `/` has `<html lang="pt-BR">` and the `profile.name`; `/en` has `lang="en"`; clicking LocaleSwitch on `/` navigates to `/en` and back; `<link rel="alternate" hreflang="en">` exists on `/`; `/sitemap.xml` lists `/` and `/en` and `/cv` and `/en/cv`; JSON-LD script with `"@type":"Person"` exists.
- [ ] **Step 2:** Run `npm run e2e -- shell` → FAIL. **Step 3:** Implement (next-intl `localePrefix: 'as-needed'`, browser-language suggestion banner on `/` when `navigator.language` starts with `en` and no `locale-dismissed` cookie; MotionProvider disables Lenis/ScrollTrigger when `matchMedia('(prefers-reduced-motion: reduce)')`; Lenis drives `ScrollTrigger.update`; page transitions via the View Transitions API with fade fallback; custom cursor only on `(pointer: fine)` and not when reduced; subtle grain + radial glow background in `globals.css`).
- [ ] **Step 4:** Run → PASS. **Commit** `feat: locale routing, shell, SEO and design tokens`.

### Task 5: Hero with 3D constellation

**Files:**
- Create: `components/three/Constellation.tsx`, `components/three/ConstellationCanvas.tsx`, `components/sections/Hero.tsx`, `public/hero-fallback.webp`
- Test: `tests/e2e/hero.spec.ts`

**Interfaces:**
- Consumes: `profile`, `ui`, `useMotionPrefs`, `MagneticButton`.
- Produces: `<Hero content: SiteContent>`; `<ConstellationCanvas labels: string[]>` (default export, loaded via `dynamic(() => import(...), { ssr: false })`).

- [ ] **Step 1: Write failing e2e:** hero `h1` shows name; buttons "Tenho uma vaga" (href `#experiencia`) and "Quero um sistema" (href `#casos`) and a WhatsApp link `https://wa.me/5573998489747`; with `page.emulateMedia({ reducedMotion: 'reduce' })` the `img[alt*="constelação"]` fallback is visible and no `canvas` exists (`hero shows fallback when reduced motion`); default media → a `canvas` appears within 5 s.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement scene: 6 labeled nodes (`WhatsApp`, `Agente IA`, `Banco`, `n8n`, `API`, `Painel`; EN `AI Agent`, `Database`, `Dashboard`), edges as lines, pulses = small spheres moving along edges (`useFrame`), pointer parallax ±0.25 rad, camera dolly tied to hero scroll progress; `dpr={[1, 1.75]}`, `frameloop` `"demand"` when offscreen (IntersectionObserver). Also render fallback when `!WebGLRenderingContext`. Generate `hero-fallback.webp` by screenshotting the canvas (Playwright) at 1200×900.
- [ ] **Step 4:** Run → PASS. **Commit** `feat: hero with lazy 3D constellation and fallback`.

### Task 6: Metrics strip and services

**Files:**
- Create: `components/ui/Counter.tsx`, `components/ui/TiltCard.tsx`, `components/sections/Metrics.tsx`, `components/sections/Services.tsx`
- Test: `tests/unit/metrics.test.tsx`

**Interfaces:**
- Consumes: `metrics`, `services`, `formatContributions`, `content/github-stats.json`.
- Produces: `<Metrics metrics: Metric[]; contributions: number | undefined; locale: Locale>`; `<Counter to: string>` (animates the numeric part, renders final text immediately when reduced).

- [ ] **Step 1: Write failing tests (Testing Library):** renders `1.868`, `−70%`, `19/20` and `3.300+` for pt with `contributions=3329`; each metric renders its `context`; with `contributions=undefined` shows `3.300+`.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS. **Commit** `feat: metrics strip and service cards`.

### Task 7: Case studies and projects

**Files:**
- Create: `components/sections/Cases.tsx`, `components/sections/CaseDiagram.tsx`, `components/sections/Projects.tsx`
- Test: `tests/e2e/cases.spec.ts`

**Interfaces:**
- Consumes: `cases`, `projects`, `useMotionPrefs`.
- Produces: `<CaseDiagram steps: CaseStep[]; progress: number>` (0–1; step i visible when `progress >= i/steps.length`).

- [ ] **Step 1: Write failing e2e:** 5 case articles in `#casos`; the `crm-rede-esportiva` article contains "Projeto em equipe · Nogma"; each case shows its `results`; after scrolling through a case all diagram steps have `data-visible="true"`; with reduced motion all steps are visible without scrolling; project cards for `aposta-site` and `chat-interview` show `privateNote` and no GitHub link; `raio-x-2026` links to its repo.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement: desktop (≥1024 px) pins each case with `ScrollTrigger` (`pin: true, scrub: true, end: '+=120%'`) feeding `progress`; below 1024 px or reduced motion → no pin, all steps shown. Diagram is inline SVG: nodes as rounded rects, animated connectors (`stroke-dashoffset`).
- [ ] **Step 4:** Run → PASS. **Commit** `feat: scroll-driven case studies and project grid`.

### Task 8: Scripted agent demo

**Files:**
- Create: `lib/chat/engine.ts`, `lib/chat/scripts.ts`, `components/sections/AgentDemo.tsx`
- Test: `tests/unit/chat-engine.test.ts`

**Interfaces:**
- Produces:
  - `type Turn = { from: 'user' | 'agent'; text: string; inside?: { tool: string; data: string; decision: string } }`
  - `type ChatScript = { id: 'agendar' | 'preco' | 'humano'; title: string; turns: Turn[] }`
  - `type ChatState = { scriptId: ChatScript['id'] | null; shown: number; typing: boolean }`
  - `startScript(id: ChatScript['id']): ChatState`; `advance(state: ChatState, script: ChatScript): ChatState` (shows next turn; `typing` true before agent turns); `isDone(state, script): boolean`
  - `getScripts(locale: Locale): ChatScript[]`

- [ ] **Step 1: Write failing tests:** `startScript('agendar')` → `{scriptId:'agendar', shown:0, typing:false}`; advancing through a 4-turn script reaches `shown===4` and `isDone` true; advancing past the end keeps `shown===4`; every script in both locales starts with a `user` turn and contains ≥1 agent turn with `inside`; the `humano` script's last agent turn mentions handoff (pt contains "atendente", en contains "human").
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement engine (pure) and the component: WhatsApp-like window, 3 scenario buttons, typing indicator 700 ms, side panel "Por dentro / Under the hood" showing `inside`; label "Demonstração roteirizada — sem IA real nesta página" / "Scripted demo — no live AI on this page"; reduced motion → no typing delay.
- [ ] **Step 4:** Run → PASS. **Commit** `feat: scripted agent demo`.

### Task 9: Experience timeline, stack and fundamentals

**Files:**
- Create: `components/sections/Experience.tsx`, `components/sections/Stack.tsx`, `components/sections/Fundamentals.tsx`
- Test: `tests/e2e/experience.spec.ts`

**Interfaces:**
- Consumes: `experience`, `stack`, `fundamentals`, `simple-icons` (import icons by slug at build time; unknown slug → text chip).

- [ ] **Step 1: Write failing e2e:** `#experiencia` lists 5 jobs in order Nogma, WiseChats, CroSoften, CEPEDI, UESC; a "Baixar currículo" link points to `/Tarsis-Barreto-Curriculo.pdf` on `/` and "Download résumé" to `/Tarsis-Barreto-Resume.pdf` on `/en`; `#stack` shows the 6 areas; `#fundamentos` links to `berkeley-mpi`, `quoridor-rmi`, `memory-game-multiplayer`.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement: timeline line drawn with `ScrollTrigger` scrub (`scaleY`), static when reduced; stack as slow 3D-ish orbit with CSS `transform` on desktop, grid on mobile/reduced.
- [ ] **Step 4:** Run → PASS. **Commit** `feat: experience timeline, stack and fundamentals`.

### Task 10: Contact and quote form

**Files:**
- Create: `lib/quote.ts`, `components/sections/Contact.tsx`, `components/sections/QuoteForm.tsx`
- Test: `tests/unit/quote.test.ts`, `tests/e2e/quote.spec.ts`

**Interfaces:**
- Produces:
  - `quoteSchema` (zod): `name` 2–80, `company` 0–80 optional, `contact` 5–120, `type: 'crm'|'agente'|'automacao'|'site'|'outro'`, `deadline` 0–60 optional, `description` 10–1500.
  - `type Quote = z.infer<typeof quoteSchema>`
  - `buildQuoteMessage(q: Quote, locale: Locale): string`
  - `buildWhatsAppUrl(message: string): string` → `https://wa.me/5573998489747?text=<encodeURIComponent(message)>`
  - `buildMailtoUrl(q: Quote, locale: Locale): string` → `mailto:tarsiscarvalhobarreto@gmail.com?subject=...&body=...` (encodeURIComponent each)

- [ ] **Step 1: Write failing unit tests:** message includes name, type label, description; `round-trips special characters`: for description `"Preciso de CRM & agente #1? Sim!\nLinha 2 😀 ção"`, `decodeURIComponent(new URL(buildWhatsAppUrl(m)).searchParams.get('text')!) === m` (use `URLSearchParams` decoding) and mailto body decodes to the same; schema rejects description of 9 chars and accepts 1500.
- [ ] **Step 2: Write failing e2e:** fill form, submit → `window.open` called with a `https://wa.me/5573998489747?text=` URL (stub `window.open`); invalid form shows field errors and does not open; "Enviar por e-mail" link has `mailto:` href.
- [ ] **Step 3:** Run → FAIL. **Step 4:** Implement (client component, no backend). **Step 5:** Run → PASS. **Commit** `feat: contact and quote form via WhatsApp/e-mail`.

### Task 11: CV pages and PDF generation

**Files:**
- Create: `app/[locale]/cv/page.tsx`, `components/cv/CvDocument.tsx`, `scripts/build-cv.mjs`, `public/Tarsis-Barreto-Curriculo.pdf`, `public/Tarsis-Barreto-Resume.pdf`
- Test: `tests/e2e/cv.spec.ts`

**Interfaces:**
- Consumes: `getContent`, `formatContributions`.
- Produces: `scripts/build-cv.mjs` — builds if needed, starts `next start -p 4321`, waits for 200, runs Chrome headless `--print-to-pdf` for `/cv` and `/en/cv` into `public/`, stops server; Chrome path from `CHROME_PATH` env or default Windows/Linux paths.

- [ ] **Step 1: Write failing e2e:** `/cv` renders 2 `.cv-page` A4 sheets containing name, email, `(73) 99848-9747`, all 5 jobs and "Ciência da Computação"; `/en/cv` contains "Computer Science"; `/cv` has `noindex`.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement `CvDocument` reproducing `C:\Users\tarsi\Portfolio-Base\curriculo\curriculo.html` layout (sidebar, KPIs, experience, projects) from content.
- [ ] **Step 4:** Run e2e → PASS. Run `npm run cv`; verify with `python -c "import pypdf;r=pypdf.PdfReader('public/Tarsis-Barreto-Curriculo.pdf');print(len(r.pages))"` → `2`, and extracted text contains the email. **Commit** `feat: CV pages and generated PDFs`.

### Task 12: GitHub stats automation

**Files:**
- Create: `scripts/github-stats.mjs`, `.github/workflows/github-stats.yml`
- Test: `tests/unit/github-stats.test.ts`

**Interfaces:**
- Produces: `parseStats(json: unknown): { contributions: number; publicRepos: number } | null` (exported from `scripts/github-stats.mjs`); script queries GraphQL `user(login:"Tarsis59"){ contributionsCollection{ contributionCalendar{ totalContributions } } repositories(privacy:PUBLIC){ totalCount } }` with `GITHUB_TOKEN`, writes `content/github-stats.json` only when parse succeeds.
- Workflow: `schedule: cron '17 6 * * *'` + `workflow_dispatch`; `permissions: contents: write`; runs script, commits `content/github-stats.json` if changed with message `chore: update GitHub stats`.

- [ ] **Step 1: Write failing tests:** valid GraphQL payload → numbers; payload with `errors` → `null`; missing fields → `null`; `falls back to floor`: `formatContributions(parseStats({})?.contributions, 'pt') === '3.300+'`.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS. **Commit** `feat: daily GitHub stats update`.

### Task 13: Quality gates, CI and responsive/a11y checks

**Files:**
- Create: `.github/workflows/ci.yml`, `lighthouserc.json`, `tests/e2e/quality.spec.ts`

- [ ] **Step 1: Write e2e `quality.spec.ts`:** axe has zero `serious`/`critical` violations on `/`, `/en`, `/cv`; `no-horizontal-overflow`: at 360×740 `document.documentElement.scrollWidth <= 360` on `/` and `/en` after scrolling to bottom; tab-order test: pressing Tab from page top reaches, in order, the hero "Tenho uma vaga" button, then "Quero um sistema", and eventually the first chat scenario button and the quote form name field, each with a visible focus outline (computed `outline-style` ≠ `none`); reduced-motion run shows `#experiencia` text without scrolling animations.
- [ ] **Step 2:** Run → fix failures until PASS.
- [ ] **Step 3:** `ci.yml` on push/PR: `npm ci`, `typecheck`, `lint`, `test`, `check:content`, `build`, `npx playwright install --with-deps chromium`, `e2e`, `lhci autorun` (gates from Global Constraints, `numberOfRuns: 3`, mobile preset).
- [ ] **Step 4:** Run the same sequence locally → all green; run `npx lhci autorun` and record scores in `README.md`. **Commit** `ci: quality gates and Lighthouse`.

### Task 14: Publish (GitHub + Vercel) and verify

- [ ] **Step 1:** Final local run: `npm run check:content && npm run typecheck && npm test && npm run build && npm run e2e` → all pass; `git status` clean.
- [ ] **Step 2:** `gh repo create Tarsis59/portfolio --public --source . --remote origin --description "Portfólio de Társis Barreto — Next.js 16, React Three Fiber, GSAP" --push`; add topics `nextjs react threejs gsap portfolio typescript`.
- [ ] **Step 3:** Vercel: `npx vercel link --yes` + `npx vercel --prod` (user logs in if prompted; never type credentials), or import the repo in the Vercel dashboard. Confirm Git integration so pushes to `main` deploy.
- [ ] **Step 4:** Verify production URL: `/` and `/en` return 200; PDFs download; WhatsApp link correct; run Lighthouse against the production URL and report scores.
- [ ] **Step 5:** Update GitHub profile README and LinkedIn "Site" field with the URL (browser for LinkedIn); pin the `portfolio` repo. Report the URL to the user.
