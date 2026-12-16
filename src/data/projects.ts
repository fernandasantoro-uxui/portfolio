/**
 * Projetos do portfólio.
 * Conteúdo de EXEMPLO — substitua títulos, textos, links e cores pelos seus estudos de caso reais.
 * Para usar uma imagem de capa, coloque o arquivo em /public/projects/ e preencha `cover`
 * (ex.: cover: "/projects/fintech.jpg").
 */

import type { SceneName } from "@/components/portfolio/decorative-shapes";

export type ProjectCategory = "Product Design" | "UX/UI" | "SaaS B2B";

export type Project = {
  id: string;
  title: string;
  client: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  tags: string[];
  /** Ilustração da capa enquanto não houver imagem: "chart" | "steps" | "phone" | "blocks" */
  scene: SceneName;
  /** Caminho de imagem opcional em /public */
  cover?: string;
  /** Link do estudo de caso (Behance, Notion, página interna...) */
  href?: string;
};

export const projects: Project[] = [
  {
    id: "dashboard-financeiro",
    title: "Dashboard financeiro que se explica sozinho",
    client: "Plataforma SaaS de gestão",
    category: "SaaS B2B",
    year: "2025",
    summary:
      "Redesenho do painel principal para reduzir o tempo de leitura dos indicadores e aumentar a confiança nas decisões.",
    tags: ["Pesquisa", "Data viz", "Design System"],
    scene: "chart",
    href: "https://www.behance.net/fernandasantoro",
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
    scene: "steps",
    href: "https://www.behance.net/fernandasantoro",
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
    scene: "phone",
    href: "https://www.behance.net/fernandasantoro",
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
    scene: "blocks",
    href: "https://www.behance.net/fernandasantoro",
  },
];

export const projectCategories = [
  "Todos",
  ...Array.from(new Set(projects.map((project) => project.category))),
];
