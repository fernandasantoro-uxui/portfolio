/**
 * Conteúdo do currículo (Fernanda_Santoro_UXUI_Designer.pdf).
 * Textos copiados exatamente como estão no currículo — edite aqui para atualizar o site.
 */

export const profile = {
  name: "Fernanda Santoro",
  title: "UX/UI Designer",
  email: "fernandabalbys@gmail.com",
  linkedin: "https://www.linkedin.com/in/fernanda-santoro-2a335a1a2/",
  linkedinLabel: "linkedin.com/in/fernanda-santoro-2a335a1a2",
  behance: "https://www.behance.net/fernandasantoro",
  behanceLabel: "behance.net/fernandasantoro",
  summary:
    "UX/UI Designer com experiência em produtos digitais B2B (RH, farmacêutico e educação). Parto de entrevistas e dados de uso para desenhar fluxos, protótipos e interfaces no Figma, trabalhando junto com Produto, Negócios e Engenharia até o handoff. Estudo e aplico IA nos processos de design, como análise de dados, prototipação com Claude Code e revisão de fluxos.",
};

export type Experience = {
  role: string;
  /** Contexto que aparece depois do cargo, ex.: "SaaS B2B de RH" */
  context?: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
};

export const experiences: Experience[] = [
  {
    role: "Designer de Serviço Educacional (Estágio)",
    company: "PariPassu",
    period: "Fev 2026 – Set 2026",
    location: "Florianópolis, híbrido",
    highlights: [
      "Backlog com muitas demandas, sem prioridades nem métricas claras: propus e implementei um modelo de trabalho baseado no Duplo Diamante, com etapas de pesquisa, criação de conteúdo, acompanhamento e lançamento.",
      "Cruzei tickets de suporte, produto e educação (HubSpot/Treble) e descobri demandas importantes que estavam fora do backlog, que ficou mais embasado e priorizado.",
      "Reduzi em ~35% o tempo de produção de cada conteúdo educacional, em todos os formatos (de ~10h para ~6h30), com um prompt de IA generativa alimentado pela Central de Conhecimento e por diretrizes de UX Writing.",
      "Mapeei trilhas e fluxos de onboarding e executei projetos para reduzir churn.",
    ],
  },
  {
    role: "Product Designer (Estágio)",
    context: "SaaS B2B de RH",
    company: "Ahgora",
    period: "Mar 2023 – Dez 2023",
    location: "Florianópolis, híbrido",
    highlights: [
      "Software com grande legado e problemas de usabilidade: atuei em redesigns de ponta a ponta (pesquisa, escopo, ideação e protótipos no Figma) para reduzir inconsistências e melhorar a usabilidade e a eficiência das funcionalidades.",
      "Embasei as decisões com dados (Clarity, Metabase, Hotjar), entrevistas e testes de usabilidade.",
      "Defini e acompanhei KPIs para medir o impacto das entregas depois do lançamento.",
      "Conduzi discovery colaborativo com Produto, Engenharia e Negócio e fiz o handoff para a Engenharia.",
    ],
  },
  {
    role: "UX/UI Designer (Estágio)",
    context: "E-commerce B2B farmacêutico",
    company: "Nexfar",
    period: "Abr 2021 – Nov 2021",
    location: "Florianópolis",
    highlights: [
      "Desenhei novas funcionalidades web e mobile, dos fluxos à UI de alta fidelidade.",
      "Documentei as inconsistências de interface e de componentes e criei uma biblioteca de componentes no Figma, categorizada, documentada e alinhada à WCAG, como primeiro passo para um Design System e pensando na escalabilidade do produto.",
    ],
  },
  {
    role: "Voluntária",
    company: "Ladies that UX Florianópolis",
    period: "Fev 2022 – Mai 2023",
    location: "Florianópolis",
    highlights: [
      "Organizei eventos, dinâmicas de design colaborativo e workshops sobre inclusão e diversidade de gênero na tecnologia.",
      "Criei documentação de processo (material de consulta, treinamentos e facilitação de UX Research) em conformidade com a LGPD.",
    ],
  },
];

export const skills = [
  { name: "Pesquisa e usabilidade", detail: "entrevistas, testes, métricas" },
  { name: "Fluxos e jornadas", detail: "user flow, onboarding" },
  { name: "Prototipação e UI", detail: "wireframes, alta fidelidade" },
  {
    name: "Design System",
    detail: "criação e manutenção: tokens, componentes, documentação, com Engenharia",
  },
  { name: "Acessibilidade", detail: "WCAG" },
  { name: "IA no design", detail: "Claude, Claude Code, Figma agents" },
  { name: "Colaboração", detail: "Produto, Negócios, Engenharia" },
];

export const tools = [
  "Figma",
  "Claude Code",
  "Miro",
  "Notion",
  "Jira",
  "Metabase",
  "Microsoft Clarity",
  "Hotjar",
  "HubSpot",
  "Treble",
  "Zapier",
  "Pacote Adobe",
];

export const education = [
  { course: "Pós em UX Design and Beyond", school: "PUCRS", period: "Out 2026 – Out 2027 (previsto)" },
  { course: "Bacharelado em Design Gráfico", school: "UNINTER", period: "2025 – 2026" },
  { course: "Bacharelado em Design Gráfico", school: "UDESC", period: "2020 – 2024" },
];

export const courses = [
  { course: "Acessibilidade para UX Design", school: "TheStarter", period: "2023" },
  { course: "UX Design", school: "How Bootcamps", period: "2020" },
];
