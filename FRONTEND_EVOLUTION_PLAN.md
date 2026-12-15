# Diagnóstico e Plano de Evolução do Front-end — DJ BOSS

## Auditoria (Etapa 1)

Stack: Next.js 16 (App Router) + React 19 + Tailwind 4 + TypeScript. Projeto é um site de artista (marketing/CRM leve), não um SaaS multi-tenant. A missão genérica SaaS foi adaptada para o contexto real: site institucional do DJ BOSS com agenda, música, fotos, vídeos, fã-clube, contratação e painel admin.

Pontos fortes já existentes:
- Design tokens em `globals.css` (cores, espaçamento, raio, sombra, duração/easing, z-index).
- `prefers-color-scheme` respeitado; foco visível em vários componentes.
- Formulários com validação, estados loading/ok/error, ARIA.
- Responsividade básica com grids e breakpoints.
- Cards com hover de elevação em várias páginas.

Oportunidades (Etapa 2):
- Microinterações limitadas: sem scroll-reveal, sem transições de página, hover inconsistente entre cards (alguns usam `hover:bg-white/10`, outros `hover:bg-white/5`).
- Radius inconsistente: mistura de `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-full` sem regra clara por função.
- Sem `prefers-reduced-motion` explícito para animações customizadas.
- Navbar mobile abre/fecha abruptamente (condicional `open &&` sem exit animation).
- Sem command palette / breadcrumbs (baixa prioridade para site de artista — mantido fora do escopo inicial).
- Sem dashboard personalizável (não se aplica — não há dashboard de usuário; painel admin é operacional).
- Gráficos: apenas SVG estático no mapa de pedidos; sem animação de entrada.

## Plano de execução (adaptado)

1. Refinar Design System em `globals.css`: utilitários de reveal, card-lift, reduced-motion, focus ring padrão, transição de página.
2. Criar componente `Reveal` (IntersectionObserver) para animações de entrada progressivas.
3. Aplicar `Reveal` em seções principais da home e páginas internas.
4. Refinar Navbar: active state por rota, animação de mobile menu, hover consistente.
5. Microinterações em cards, botões e inputs (transform/opacity only).
6. Admin: skeleton loading, hover de linhas, transições de tabs.
7. Testes: build, lint, responsividade via preview.

Escopo conscientemente reduzido: dashboard personalizável e command palette não se aplicam ao produto atual; podem ser propostos como follow-up se desejado.
