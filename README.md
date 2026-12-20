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

Links diretos:

- Modo recrutador: `https://SEU-DOMINIO/?modo=recrutador`
- Site em inglês: `https://SEU-DOMINIO/?lang=en`
- Modo recrutador em inglês: `https://SEU-DOMINIO/?lang=en&mode=recruiter`

## Idiomas (português e inglês)

O botão **PT | EN** no topo troca o idioma (no celular, ele fica dentro do menu ☰). A escolha fica salva no navegador de quem visita. Na primeira visita, o site segue o idioma do navegador: português para quem usa o navegador em português, inglês para os demais.

Cada arquivo guarda os textos dos dois idiomas lado a lado, em blocos `pt` e `en`. Ao mudar um texto, mude nos dois blocos.

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Textos e estrutura da home | `src/routes/index.tsx` (objeto `copy`, com `pt` e `en`) |
| Currículo (experiências, formação, competências) | `src/data/resume.ts` (blocos `pt` e `en`) |
| Projetos e resumos dos cases | `src/data/projects.ts` (cada projeto tem `pt` e `en`) |
| Páginas dos cases | `src/routes/projetos.cupons.tsx`, `src/routes/projetos.dynamarket.tsx`, `src/routes/projetos.mori.tsx` (objeto `copy` no topo de cada uma) |
| Modo recrutador | `src/components/portfolio/recruiter-summary.tsx`, `src/lib/recruiter-mode.tsx` |
| Cabeçalho, menu do celular e botão PT/EN | `src/components/portfolio/site-header.tsx` |
| Troca de idioma (como funciona) | `src/lib/i18n.tsx` |
| Cores, fontes e todo o visual | `src/styles.css` (tokens no topo, em `:root`) |
| Currículo em PDF para download | `public/Fernanda_Santoro_UXUI_Designer.pdf` (português) e `public/Resume_FernandaSantoro_UX.pdf` (inglês) |

**Imagens dos cases:** ficam em `src/assets/cases/<case>/` e são importadas nas páginas.

**Novas páginas:** crie um arquivo em `src/routes/` (ex.: `src/routes/projetos.novo-case.tsx`) — a rota é gerada automaticamente.
