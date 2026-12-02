# Társis Barreto — portfólio

Site pessoal bilíngue (PT/EN) com cena 3D, estudos de caso montados pela rolagem, demonstração roteirizada de agente de IA, pedido de orçamento via WhatsApp/e-mail e currículo em PDF gerado a partir do mesmo conteúdo.

**Stack:** Next.js 16.4 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4, React Three Fiber, GSAP + ScrollTrigger, Lenis, zod, Vitest, Playwright + axe, Lighthouse CI.

## Como rodar

```bash
npm ci
npm run dev          # desenvolvimento
npm run build && npm start
npm test             # unitários (Vitest)
npm run e2e          # navegador (Playwright, porta 4317)
npm run cv           # gera public/*.pdf a partir de /cv e /en/cv (após o build)
npm run check:content # bloqueia dados de clientes (telefones, CPF, IPs, e-mails, nomes da lista local)
```

## Estrutura

- `content/` — todo texto e número do site, tipado e validado (PT e EN). Mudou aqui, muda no site e no currículo.
- `app/[lang]/` — páginas por idioma (português na raiz, inglês em `/en`), via `proxy.ts`.
- `components/sections/` — seções da página; `components/three/` — cena 3D (carregada só em desktop, com imagem estática de reserva).
- `scripts/` — geração do currículo, estatísticas do GitHub (Action diária) e capturas de revisão.

## Qualidade (medida em 2026-12-02, Lighthouse mobile simulado)

| Página | Desempenho | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|
| `/` | 79–83 | 97 | 100 | 100 |
| `/en` | 100 | 97 | 100 | 100 |

Acessibilidade, boas práticas e SEO são obrigatórios na CI; desempenho é meta acompanhada (≥ 90).

## Privacidade

Projetos de clientes são descritos sem nomes. A lista de nomes bloqueados fica só na máquina do autor (`.client-blocklist.txt`, fora do Git); a CI verifica padrões genéricos.
