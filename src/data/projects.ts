/**
 * Projetos do portfólio.
 * Os dois primeiros (DynaMarket e Mori) são reais; os demais ainda são EXEMPLOS para substituir.
 * Capa: importe a imagem de src/assets (como no DynaMarket) ou use um caminho em /public.
 */

import type { SceneName } from "@/components/portfolio/decorative-shapes";
import dynamarketCover from "@/assets/cases/dynamarket/executar-thumb.webp";
import moriCover from "@/assets/cases/mori/papelaria-geral-thumb.webp";

export type ProjectCategory = "Product Design" | "UX/UI" | "Identidade visual" | "SaaS B2B";

export type Project = {
  id: string;
  title: string;
  client: string;
  category: ProjectCategory;
  /** Opcional: deixe vazio enquanto não houver ano confirmado */
  year?: string;
  summary: string;
  tags: string[];
  /** Ilustração da capa enquanto não houver imagem: "stripes" | "waves" | "dots" | "arcs" */
  scene: SceneName;
  /** Imagem de capa opcional (import ou caminho em /public) */
  cover?: string;
  /** Link do estudo de caso: página interna ("/projetos/...") ou link externo */
  href?: string;
};

export const projects: Project[] = [
  {
    id: "dynamarket",
    title: "DynaMarket: gôndolas com IA",
    client: "Projeto conceitual · teste prático",
    category: "Product Design",
    year: "2026",
    summary:
      "Dashboard que ajuda gestores de supermercado a decidir, delegar correções e acompanhar a operação com auxílio de IA.",
    tags: ["Dashboard", "IA", "Design System"],
    scene: "stripes",
    cover: dynamarketCover,
    href: "/projetos/dynamarket",
  },
  {
    id: "mori",
    title: "Mori: identidade visual",
    client: "Projeto acadêmico em equipe · UDESC",
    category: "Identidade visual",
    year: "2023",
    summary:
      "Branding de uma editora e gráfica independente que ajuda escritores iniciantes a publicar livros de terror e suspense.",
    tags: ["Branding", "Estratégia de marca", "Aplicações"],
    scene: "dots",
    cover: moriCover,
    href: "/projetos/mori",
  },
  {
    id: "onboarding-b2b",
    title: "Onboarding sem manual de 40 páginas",
    client: "Ferramenta de RH",
    category: "Product Design",
    year: "2025",
    summary:
      "Fluxo de ativação guiado que leva novas empresas do cadastro ao primeiro valor em poucos passos.",
    tags: ["Discovery", "Fluxos", "Testes de usabilidade"],
    scene: "waves",
  },
  {
    id: "app-agendamentos",
    title: "Agenda que cabe no bolso de quem atende",
    client: "App de agendamentos",
    category: "UX/UI",
    year: "2024",
    summary:
      "Interface mobile para profissionais autônomos organizarem horários, clientes e lembretes sem fricção.",
    tags: ["Mobile", "UI", "Protótipo"],
    scene: "dots",
  },
  {
    id: "design-system",
    title: "Um design system para falar a mesma língua",
    client: "Suíte de produtos B2B",
    category: "SaaS B2B",
    year: "2024",
    summary:
      "Base de componentes, tokens e documentação para acelerar squads e manter consistência entre produtos.",
    tags: ["Design System", "Tokens", "Documentação"],
    scene: "arcs",
  },
];

export const projectCategories = [
  "Todos",
  ...Array.from(new Set(projects.map((project) => project.category))),
];
