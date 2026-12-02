# Site-portfólio de Társis Barreto — design

Data: 2026-12-02 · Status: revisado (builder check feito), aguardando aprovação

## 1. Intenção e porquê

Társis é engenheiro de software full stack (Nogma; antes WiseChats, CroSoften, CEPEDI, UESC). O site precisa provar, em segundos e sem exigir leitura, que ele constrói sistemas reais de ponta a ponta: banco de dados, WhatsApp, agentes de IA e automação, tudo em produção.

Dois públicos, com duas ações-alvo (decisão do usuário):
1. **Recrutador / empresa com vaga** → chamar para entrevista: ver experiência, números, baixar o currículo, falar por e-mail/WhatsApp/LinkedIn.
2. **Cliente que quer um sistema** → pedir orçamento: ver estudos de caso (problema → solução → resultado) e enviar um pedido.

O próprio site é peça de portfólio: o código fica público no GitHub e precisa estar no nível do que ele afirma (qualidade, desempenho, acessibilidade).

## 2. Objetivos

- Primeira dobra com cena 3D que representa o trabalho dele (constelação de sistemas: WhatsApp, Agente IA, Banco, n8n, API) e dois caminhos claros: "Tenho uma vaga" e "Quero um sistema".
- Números de impacto verificáveis (os mesmos do currículo): 1.868 testes; −70% custo por resposta; 19/20 conversas corretas; 3.300+ contribuições no GitHub.
- Estudos de caso com diagrama que se monta na rolagem.
- "Agente ao vivo": chat roteirizado que demonstra um atendimento automático (sem chamada real de LLM).
- Linha do tempo de experiência, stack em 3D, fundamentos acadêmicos, contato.
- Pedido de orçamento funcional.
- Português e inglês.
- Uma fonte única de dados para site e currículo; currículo em PDF gerado a partir dela.
- Atualização automática: estatísticas do GitHub revalidadas 1x/dia; deploy automático a cada push.

## 3. Não-objetivos

- Blog, CMS, painel administrativo, login.
- Agente com LLM real na página (custo, abuso, risco de resposta errada em público).
- Domínio próprio na primeira entrega (fica no subdomínio da Vercel; domínio é decisão e compra do usuário depois).

## 4. Anti-objetivos (falhas mesmo que "funcione")

- Expor cliente: nenhum nome de cliente, pessoa, telefone de terceiros, conversa real, IP, ID de infraestrutura. Clientes descritos genericamente ("rede de clínicas", "rede esportiva", "construtora", "produtora audiovisual", "distribuidora").
- Afirmar algo sem lastro: todo número público precisa existir em `C:\Users\tarsi\Portfolio-Base\inventario\`. O CRM da rede esportiva é **trabalho em equipe** e deve ser apresentado assim.
- Site lento ou pesado: 3D que trava celular, LCP alto, layout que pula.
- Animação que atrapalha leitura ou ignora "reduzir movimento".
- Visual de template genérico.

## 5. Restrições

- Stack escolhida (opção A): **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + React Three Fiber/drei (three) + GSAP com ScrollTrigger + Lenis + Framer Motion (motion)**. Deploy na **Vercel**.
- Usar as versões estáveis mais recentes no momento da instalação.
- Metas: Lighthouse (mobile) Performance ≥ 90, Acessibilidade ≥ 95, SEO 100, Boas práticas ≥ 95; LCP < 2,5 s; CLS < 0,1.
- `prefers-reduced-motion`: sem 3D animado, sem rolagem suave, revelações instantâneas. Dispositivos fracos/sem WebGL: imagem estática da cena (fallback).
- O canvas 3D carrega de forma preguiçosa (dynamic import, `ssr:false`), depois do texto da primeira dobra estar visível.
- Acessível por teclado; contraste AA; textos reais (não em imagem).
- Repositório público novo `Tarsis59/portfolio` (nome final pode mudar); nada de segredo no repositório.
- Contato do usuário (público por decisão dele no currículo): tarsiscarvalhobarreto@gmail.com · (73) 99848-9747 (WhatsApp) · LinkedIn `linkedin.com/in/társis-barreto-59u59` · GitHub `Tarsis59`.

## 6. Abordagens consideradas

| | Como | Ganha | Perde |
|---|---|---|---|
| **A — escolhida** | Next.js 16 + R3F + GSAP/ScrollTrigger + Lenis + Motion, Vercel | Controle total do 3D e das transições; mesma stack que o usuário domina e mantém | Afinar desempenho do 3D dá trabalho |
| B | Cenas do Spline embutidas | Arte 3D rápida | Pesado, pouco controle, dependência externa |
| C | Astro com ilhas de Three.js | Carregamento mínimo | Transições menos fluidas, menos "aplicação" |

O usuário escolheu A. Existe um protótipo em `C:\Users\tarsi\Downloads\Tarsis-Portifolio\portfolio-ultimate` (Next 16, R3F, Tailwind 3, robô voxel). Decisão: **projeto novo e limpo**; do protótipo, só reaproveitar ideias pontuais se ajudarem.

## 7. Conteúdo e seções (ordem da página inicial)

1. **Topo fixo:** monograma "TB", links (Projetos, Experiência, Stack, Contato), seletor PT/EN, botão "Baixar CV".
2. **Hero:** nome, título ("Software Engineer Full Stack · Engenharia de IA · Automação"), frase de valor, dois botões de caminho — **"Tenho uma vaga"** (rola para Experiência/Currículo) e **"Quero um sistema"** (rola para Casos/Orçamento) — e link de WhatsApp. À direita (abaixo, no celular), a **constelação 3D**: 5–7 nós rotulados (WhatsApp, Agente IA, Banco, n8n, API, Painel), arestas com pulsos de luz viajando, leve paralaxe com o mouse, câmera que muda de ângulo com a rolagem do hero.
3. **Faixa de números:** 4 indicadores com contador animado ao entrar na tela, cada um com legenda curta.
4. **O que eu faço:** 4 cartões com inclinação 3D no hover: Full Stack; Agentes de IA; Automação e integrações; Dados e segurança.
5. **Estudos de caso (destaque para clientes):** 4–5 casos. Cada caso: seção que fica presa (pin) enquanto a rolagem monta um diagrama SVG do fluxo (ex.: mensagem → webhook assinado → agente → banco com RLS → resposta), com Problema / Solução / Resultado e chips de stack. Casos: CRM + agente para rede de clínicas; CRM de leads para rede esportiva (equipe); painel de gestão de obras; plataforma multi-escola de campeonatos; Chat.Interview. Projetos próprios públicos (Raio-X 2026, Imersa 3D, APOSTA-SITE) em grade de cartões abaixo, com links.
6. **Agente ao vivo:** janela de chat estilo WhatsApp com 2–3 roteiros clicáveis (ex.: "Quero agendar uma avaliação", "Qual o preço?", "Falar com humano"). Mensagens aparecem com digitação simulada e um painel lateral mostra "por dentro": tool chamada, dado consultado, decisão. Texto deixa claro que é demonstração.
7. **Experiência (destaque para recrutadores):** linha do tempo que se desenha na rolagem: Nogma (atual), WiseChats, CroSoften, CEPEDI, UESC/BAH.IA, com 2–4 resultados cada. Botão "Baixar currículo (PDF)".
8. **Stack:** logos agrupados por área (IA, Back-end, Front/Mobile, Dados, DevOps) em órbita 3D leve (ou grade animada no celular/reduced motion).
9. **Fundamentos:** sistemas distribuídos (Berkeley/MPI, Java RMI, sockets), compiladores, SO, arquitetura, BD; links dos repositórios públicos.
10. **Contato / Orçamento:** dois blocos lado a lado — "Para recrutadores" (e-mail, WhatsApp, LinkedIn, CV) e "Pedir orçamento" (formulário).
11. **Rodapé:** links, "código deste site no GitHub", ano.

Fonte do texto: `C:\Users\tarsi\Portfolio-Base\inventario\*.md`, `linkedin\textos-novos.md`, `curriculo\curriculo.html`. Inglês: tradução fiel do português (o usuário tem inglês avançado e revisa).

## 8. Pedido de orçamento

Formulário: nome, empresa (opcional), contato (e-mail ou WhatsApp), tipo de sistema (CRM, agente de WhatsApp, automação, site/app, outro), prazo desejado, descrição. Validação com zod.
Envio (decisão do Claude, sem conta nova nem segredo): ao enviar, abre o **WhatsApp** do Társis com a mensagem já preenchida (`wa.me/5573998489747?text=...`) e oferece alternativa por **e-mail** (`mailto:` com assunto e corpo preenchidos). Sem backend nesta fase. Se depois o usuário quiser receber direto na caixa de entrada, troca-se por um provedor de e-mail transacional (exige conta dele).

## 9. Direção visual

- Escuro por padrão (azul-noite quase preto), com tema claro alternável.
- Acentos: azul elétrico #2F5BFF → ciano/teal #0EA5A4 em gradiente; destaque lima #B9F24A em pequenos pontos (mesma família do currículo, para a marca ser consistente).
- Tipografia: Space Grotesk (títulos) + Inter (texto), servidas localmente via `next/font`.
- Grão sutil e brilho radial no fundo; cartões com borda fina e vidro leve.
- Movimento: textos revelados por palavra; botões magnéticos; cursor personalizado só em desktop; transições entre páginas com View Transitions API (fallback para fade); rolagem suave com Lenis integrada ao ScrollTrigger.

## 10. Dados únicos e automação

- `content/` com arquivos tipados (TypeScript ou JSON validado por zod) para: perfil, números, experiências, casos, projetos, stack, fundamentos, em PT e EN.
- Página `/cv` que renderiza o currículo a partir desses dados em layout A4 de impressão; script `npm run cv` gera `public/Tarsis-Barreto-Curriculo.pdf` com Chrome headless. O PDF atual (`Portfolio-Base\curriculo\`) é a referência visual.
- Estatísticas do GitHub (contribuições do ano, repositórios públicos) buscadas na API do GitHub no servidor com revalidação diária (ISR, `revalidate: 86400`), sem token no cliente; se falhar, usa o último valor salvo em `content/`.
- Deploy: projeto Vercel ligado ao repositório; push na `main` publica; PRs geram preview.
- SEO: metadados, Open Graph com imagem gerada (`opengraph-image`), `sitemap.ts`, `robots.ts`, JSON-LD `Person`.

## 11. Qualidade

- TypeScript estrito, ESLint, Prettier.
- Testes: Vitest para utilitários e dados (ex.: todo número exibido existe no conteúdo; links válidos; nenhuma string proibida de cliente no build — lista de termos bloqueados); Playwright para fluxo principal (carregar home, trocar idioma, enviar orçamento gera link wa.me correto, baixar CV) e checagem de acessibilidade com axe.
- CI no GitHub Actions: typecheck, lint, testes, build. Lighthouse CI na rota `/` com as metas da seção 5.

## 12. Decisões já tomadas pelo usuário

- Abordagem A.
- Dois públicos: vaga e contratação, ambos com destaque.
- Manter Kubernetes, Kafka e Prometheus nas competências; manter APOSTA-SITE visível.
- Inglês avançado.

## 13. Decisões do Claude (o usuário pode corrigir)

- Projeto novo, não continuar o protótipo.
- Orçamento via WhatsApp/e-mail pré-preenchidos, sem backend.
- Agente ao vivo roteirizado, sem LLM real.
- Subdomínio da Vercel até o usuário escolher domínio.
- Paleta e tipografia iguais às do currículo.
- Pasta local do projeto: `C:\Users\tarsi\Projetos\portfolio`.

## 14. Fica a critério do construtor

Estrutura de pastas, nomes de componentes, modelagem exata da cena 3D (geometria, shaders, quantidade de partículas) dentro das metas de desempenho, curvas de easing, textos de microcópia, ilustrações SVG dos diagramas.

## 15. Respostas à revisão do construtor (decisões do Claude, marcadas para o usuário conferir)

1. **Idiomas:** rotas por idioma com `next-intl`: português na raiz (`/`), inglês em `/en`. Na primeira visita, se o navegador pedir inglês, sugere (não redireciona à força) a versão `/en`. `hreflang`, sitemap, metadados, imagem Open Graph e JSON-LD por idioma. **Dois PDFs**: `Tarsis-Barreto-Curriculo.pdf` (PT) e `Tarsis-Barreto-Resume.pdf` (EN), ambos gerados de `/cv` e `/en/cv`.
2. **Texto dos casos:** o construtor redige a partir dos inventários (`Portfolio-Base\inventario\*.md`), em PT e EN, e o usuário revisa antes de publicar; não bloqueia o desenvolvimento. Cada caso tem 4–6 passos de diagrama definidos no próprio conteúdo. O CRM da rede esportiva aparece com selo "Projeto em equipe · Nogma" e o texto descreve o sistema e os resultados do time, sem atribuir tudo ao Társis.
3. **Faixa de números:** cada legenda diz o contexto: "1.868 testes automatizados em um CRM com agente (cliente da área de saúde)", "−70% no custo por resposta de um agente após otimização de cache", "19/20 conversas corretas na avaliação de um agente de atendimento", "3.300+ contribuições no GitHub nos últimos 12 meses". Os três primeiros são fixos no conteúdo; o quarto é o valor diário, arredondado para baixo à centena, com piso de 3.300 se a busca falhar. O teste de "número existe no conteúdo" usa esse arquivo como fonte.
4. **Bloqueio de nomes de clientes:** a lista com os nomes fica num arquivo local **fora do repositório** (`.client-blocklist.txt`, no `.gitignore`), verificada por script em pré-commit e antes de cada deploy manual. A CI pública verifica padrões genéricos sem expor nomes: telefones que não sejam o do Társis, e-mails de terceiros, CPF/CNPJ, IPs e IDs de projeto Supabase/Cloudflare.
5. **Links públicos:** Raio-X 2026 e Imersa 3D (repositórios públicos e site), AdotaPet, berkeley-mpi, quoridor-rmi, memory-game-multiplayer, ProjectHelix-API. APOSTA-SITE e Chat.Interview são privados: cartão sem link de código, com o texto "código privado, demonstração em entrevista". APOSTA-SITE fica visível por decisão do usuário.
6. **Arte 3D:** tudo procedural em código (geometria, partículas, shaders simples), sem modelos externos. Imagem de fallback gerada a partir da própria cena (captura salva em `public/`). Logos da stack via Simple Icons (CC0), usados só como identificação da tecnologia.
7. **Repositório e Vercel:** ver pergunta ao usuário (criação pública depende de autorização dele). Sem autorização, o construtor entrega o código local pronto e testado.
8. **Estatísticas do GitHub sem segredo:** um GitHub Actions agendado (1x/dia) no próprio repositório usa o `GITHUB_TOKEN` automático do Actions para consultar a API GraphQL, grava `content/github-stats.json` e faz commit, o que dispara o deploy. Nenhum token pessoal, nada no cliente.
9. **Desempenho:** Acessibilidade ≥ 95 e SEO 100 são obrigatórios na CI; Performance ≥ 90 no celular é meta acompanhada. Se não bater, corta-se nesta ordem: cursor personalizado → efeitos extras de Motion → quantidade de partículas/pulsos do 3D → 3D no celular (vira imagem estática).
