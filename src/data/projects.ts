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
  /** Resumo de 30 segundos, usado no modo recrutador (home e topo do case) */
  brief?: ProjectBrief;
};

export type ProjectBrief = {
  papel: string;
  problema: string;
  solucao: string;
  entrega: string;
  ferramentas?: string;
  /** Tempo aproximado de leitura do case completo */
  leitura: string;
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
    brief: {
      papel: "Product Designer solo: fluxos, arquitetura, interface, design system, UX writing e plano de testes.",
      problema:
        "Gestores de supermercado recebem alertas de gôndola da IA e precisam decidir rápido, delegar a correção e saber se ela foi feita.",
      solucao: "Dashboard web com central de pendências para executar, visão para analisar e hierarquia unidade → setor.",
      entrega: "17 telas, design system com 39 tokens e 27 componentes, e 4 hipóteses com plano de teste.",
      ferramentas: "Figma",
      leitura: "6 min",
    },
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
    brief: {
      papel: "Projeto em trio na UDESC, da conceituação às aplicações: estratégia, logo, cores, tipografia, grafismo e peças.",
      problema: "Escritores iniciantes de terror e suspense têm dificuldade de publicar, ainda mais em baixas tiragens.",
      solucao: "Marca para uma editora que também é gráfica: sombria, mas acolhedora, com o conceito “make the terror”.",
      entrega: "Estratégia de marca, identidade visual completa e 15 aplicações impressas e digitais.",
      leitura: "3 min",
    },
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
