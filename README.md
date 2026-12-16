# Portfólio — Fernanda Santoro

Site em React + TanStack Router + Vite + Tailwind CSS v4.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em http://localhost:5173

## Gerar versão de produção

```bash
npm run build
npm run preview
```

Os arquivos finais ficam em `dist/` (pode publicar em Vercel, Netlify, GitHub Pages etc.).

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Textos e estrutura da home | `src/routes/index.tsx` |
| Projetos (títulos, textos, links, cores, capas) | `src/data/projects.ts` |
| Cores, fontes e todo o visual | `src/styles.css` (tokens no topo, em `:root`) |
| Card de projeto | `src/components/portfolio/project-card.tsx` |
| Flor e brilho decorativos | `src/components/portfolio/decorative-shapes.tsx` |
| Botão "voltar ao topo" | `src/components/portfolio/back-to-top.tsx` |
| Botão (variantes `pop`, `paper`...) | `src/components/ui/button.tsx` |

**Capas de projeto:** coloque imagens em `public/projects/` e preencha `cover: "/projects/nome.jpg"` no projeto.

**Novas páginas:** crie um arquivo em `src/routes/` (ex.: `src/routes/projetos.$id.tsx`) — a rota é gerada automaticamente.
