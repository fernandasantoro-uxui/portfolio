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

## Publicar na Vercel (grátis)

1. Em https://vercel.com, entre com a conta do GitHub.
2. **Add New → Project** e importe este repositório.
3. Não precisa mudar nada: o `vercel.json` já define o build (`npm run build`), a pasta `dist` e o redirecionamento das páginas (`/experiencia`, `/projetos/...`) para o app.
4. Cada `git push` na branch principal publica uma nova versão.

Link direto para o modo recrutador: `https://SEU-DOMINIO/?modo=recrutador`

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Textos e estrutura da home | `src/routes/index.tsx` |
| Currículo (experiências, formação, competências) | `src/data/resume.ts` |
| Projetos e resumos dos cases | `src/data/projects.ts` |
| Páginas dos cases | `src/routes/projetos.dynamarket.tsx`, `src/routes/projetos.mori.tsx` |
| Modo recrutador | `src/components/portfolio/recruiter-summary.tsx`, `src/lib/recruiter-mode.tsx` |
| Cabeçalho e menu do celular | `src/components/portfolio/site-header.tsx` |
| Cores, fontes e todo o visual | `src/styles.css` (tokens no topo, em `:root`) |
| Currículo em PDF para download | `public/Fernanda_Santoro_UXUI_Designer.pdf` |

**Imagens dos cases:** ficam em `src/assets/cases/<case>/` e são importadas nas páginas.

**Novas páginas:** crie um arquivo em `src/routes/` (ex.: `src/routes/projetos.novo-case.tsx`) — a rota é gerada automaticamente.
