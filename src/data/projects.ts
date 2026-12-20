/**
 * Projetos do portfólio, em português e inglês.
 * Para adicionar um case: crie a página em src/routes/projetos.<id>.tsx e um item aqui, com os textos pt e en.
 * Capa: importe a imagem de src/assets (como no DynaMarket) ou use um caminho em /public.
 */

import type { SceneName } from "@/components/portfolio/decorative-shapes";
import { useLang } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";
import dynamarketCover from "@/assets/cases/dynamarket/executar-thumb.webp";
import moriCover from "@/assets/cases/mori/papelaria-geral-thumb.webp";
import cuponsCover from "@/assets/cases/cupons/capa-thumb.webp";

export type ProjectBrief = {
  papel: string;
  problema: string;
  solucao: string;
  entrega: string;
  ferramentas?: string;
  /** Tempo aproximado de leitura do case completo */
  leitura: string;
};

/** Textos de um projeto em um idioma */
type ProjectText = {
  title: string;
  client: string;
  /** Categoria usada no filtro da home */
  category: string;
  summary: string;
  tags: string[];
  /** Resumo de 30 segundos, usado no modo recrutador (home e topo do case) */
  brief?: ProjectBrief;
};

type ProjectEntry = {
  id: string;
  /** Opcional: deixe vazio enquanto não houver ano confirmado */
  year?: string;
  /** Ilustração da capa enquanto não houver imagem: "stripes" | "waves" | "dots" | "arcs" */
  scene: SceneName;
  /** Imagem de capa opcional (import ou caminho em /public) */
  cover?: string;
  /** Link do estudo de caso: página interna ("/projetos/...") ou link externo */
  href?: string;
  pt: ProjectText;
  en: ProjectText;
};

export type Project = Omit<ProjectEntry, "pt" | "en"> & ProjectText;

const entries: ProjectEntry[] = [
  {
    id: "cupons",
    year: "2021",
    scene: "stripes",
    cover: cuponsCover,
    href: "/projetos/cupons",
    pt: {
      title: "Cupons B2B: um cupom, dois perfis",
      client: "Projeto real · estágio · sob confidencialidade",
      category: "Product Design",
      summary:
        "Funcionalidade lançada para o distribuidor criar campanhas de cupom com regras de atacado e o cliente entender e usar sozinho, na web e no app.",
      tags: ["B2B", "Web e app", "Dois perfis"],
      brief: {
        papel:
          "Product Designer (estágio), responsável pelo fluxo e pela interface da funcionalidade nos dois perfis, da definição ao handoff.",
        problema:
          "O distribuidor (perfil comercial) precisava criar campanhas com regras de atacado, e o cliente, entender e aplicar o cupom sem pedir ajuda.",
        solucao:
          "Criação em duas etapas, cupons em linguagem de compra e erros que mostram tudo o que falta de uma vez.",
        entrega: "Fluxos, interface web e mobile e especificação para a engenharia. Funcionalidade lançada.",
        ferramentas: "Figma",
        leitura: "4 min",
      },
    },
    en: {
      title: "B2B Coupons: one coupon, two profiles",
      client: "Real project · internship · under NDA",
      category: "Product Design",
      summary:
        "A shipped feature that lets distributors create coupon campaigns with wholesale rules, and lets customers understand and use them on their own, on web and app.",
      tags: ["B2B", "Web and app", "Two profiles"],
      brief: {
        papel:
          "Product Designer (intern), responsible for the feature's flow and interface for both profiles, from definition to handoff.",
        problema:
          "Distributors (the sales profile) needed to create campaigns with wholesale rules, and customers needed to understand and apply the coupon without asking for help.",
        solucao:
          "Two-step creation, coupons written in shopping language, and errors that show everything that's missing at once.",
        entrega: "Flows, web and mobile interface, and specs for Engineering. Feature shipped.",
        ferramentas: "Figma",
        leitura: "4 min",
      },
    },
  },
  {
    id: "dynamarket",
    year: "2026",
    scene: "stripes",
    cover: dynamarketCover,
    href: "/projetos/dynamarket",
    pt: {
      title: "DynaMarket: gôndolas com IA",
      client: "Projeto conceitual · teste prático",
      category: "Product Design",
      summary:
        "Dashboard que ajuda gestores de supermercado a decidir, delegar correções e acompanhar a operação com auxílio de IA.",
      tags: ["Dashboard", "IA", "Design System"],
      brief: {
        papel:
          "Product Designer solo: fluxos, arquitetura, interface, design system, UX writing e plano de testes.",
        problema:
          "Gestores de supermercado recebem alertas de gôndola da IA e precisam decidir rápido, delegar a correção e saber se ela foi feita.",
        solucao:
          "Dashboard web com central de pendências para executar, visão para analisar e hierarquia unidade → setor.",
        entrega: "17 telas, design system com 39 tokens e 27 componentes, e 4 hipóteses com plano de teste.",
        ferramentas: "Figma",
        leitura: "6 min",
      },
    },
    en: {
      title: "DynaMarket: AI-powered shelves",
      client: "Concept project · design challenge",
      category: "Product Design",
      summary:
        "A dashboard that helps supermarket managers decide, delegate fixes and monitor operations with the help of AI.",
      tags: ["Dashboard", "AI", "Design System"],
      brief: {
        papel:
          "Solo Product Designer: flows, information architecture, interface, design system, UX writing and test plan.",
        problema:
          "Supermarket managers get shelf alerts from an AI and need to decide fast, delegate the fix and know whether it was done.",
        solucao:
          "A web dashboard with an action center to act on, a view to analyze, and a store → section hierarchy.",
        entrega: "17 screens, a design system with 39 tokens and 27 components, and 4 hypotheses with a test plan.",
        ferramentas: "Figma",
        leitura: "6 min",
      },
    },
  },
  {
    id: "mori",
    year: "2023",
    scene: "dots",
    cover: moriCover,
    href: "/projetos/mori",
    pt: {
      title: "Mori: identidade visual",
      client: "Projeto acadêmico em equipe · UDESC",
      category: "Identidade visual",
      summary:
        "Branding de uma editora e gráfica independente que ajuda escritores iniciantes a publicar livros de terror e suspense.",
      tags: ["Branding", "Estratégia de marca", "Aplicações"],
      brief: {
        papel:
          "Projeto em trio com Ana Julia D. da Rosa e Julia Werner (Prática Projetual V, UDESC), da conceituação às aplicações: estratégia, logo, cores, tipografia, grafismo e peças.",
        problema:
          "Escritores iniciantes de terror e suspense têm dificuldade de publicar, ainda mais em baixas tiragens.",
        solucao:
          "Marca para uma editora que também é gráfica: sombria, mas acolhedora, com o conceito “make the terror”.",
        entrega: "Estratégia de marca, identidade visual completa e 15 aplicações impressas e digitais.",
        leitura: "3 min",
      },
    },
    en: {
      title: "Mori: visual identity",
      client: "Academic team project · UDESC",
      category: "Visual identity",
      summary:
        "Branding for an independent publisher and print shop that helps first-time authors publish horror and thriller books.",
      tags: ["Branding", "Brand strategy", "Applications"],
      brief: {
        papel:
          "A three-person project with Ana Julia D. da Rosa and Julia Werner (Design Practice V, UDESC), from concept to applications: strategy, logo, colors, typography, graphic patterns and pieces.",
        problema: "First-time horror and thriller authors struggle to get published, especially in small print runs.",
        solucao:
          "A brand for a publisher that is also a print shop: dark but welcoming, built on the concept “make the terror”.",
        entrega: "Brand strategy, a complete visual identity and 15 print and digital applications.",
        leitura: "3 min",
      },
    },
  },
];

export const projectsByLang: Record<Lang, Project[]> = {
  pt: entries.map(({ pt, en: _en, ...rest }) => ({ ...rest, ...pt })),
  en: entries.map(({ en, pt: _pt, ...rest }) => ({ ...rest, ...en })),
};

/** Projetos no idioma atual */
export function useProjects() {
  return projectsByLang[useLang().lang];
}
