/**
 * Conteúdo do currículo (Fernanda_Santoro_UXUI_Designer.pdf), em português e inglês.
 * Edite os dois blocos (pt e en) para atualizar o site nos dois idiomas.
 */

import { useLang } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";

/** Dados que não mudam com o idioma */
export const contact = {
  name: "Fernanda Santoro",
  email: "fernandabalbys@gmail.com",
  linkedin: "https://www.linkedin.com/in/fernanda-santoro-2a335a1a2/",
  linkedinLabel: "linkedin.com/in/fernanda-santoro-2a335a1a2",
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

export type Study = { course: string; school: string; period: string; inProgress?: boolean };

type Resume = {
  title: string;
  level: string;
  summary: string;
  experiences: Experience[];
  skills: { name: string; detail: string }[];
  tools: string[];
  education: Study[];
  courses: Study[];
};

const pt: Resume = {
  title: "Product Designer | UX/UI Designer",
  level: "Júnior/Pleno",
  summary:
    "Product Designer com experiência em produtos digitais B2B (RH, farmacêutico e educação). Sou uma profissional orientada por dados e utilizo de técnicas de research e IA para desenhar fluxos, protótipos e interfaces no Figma, trabalhando junto com Produto, Negócios e Engenharia até o handoff.",
  experiences: [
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
  ],
  skills: [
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
  ],
  tools: [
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
  ],
  education: [
    {
      course: "Pós em UX Design and Beyond",
      school: "PUCRS",
      period: "Out 2026 – Out 2027 (previsto)",
      inProgress: true,
    },
    { course: "Bacharelado em Design Gráfico", school: "UNINTER", period: "2025 – 2026" },
    { course: "Bacharelado em Design Gráfico", school: "UDESC", period: "2020 – 2024" },
  ],
  courses: [
    { course: "Acessibilidade para UX Design", school: "TheStarter", period: "2023" },
    { course: "UX Design", school: "How Bootcamps", period: "2020" },
  ],
};

const en: Resume = {
  title: "Product Designer | UX/UI Designer",
  level: "Junior/Mid-level",
  summary:
    "Product Designer with experience in B2B digital products (HR, pharmaceutical and education). I'm a data-driven professional and use research techniques and AI to design flows, prototypes and interfaces in Figma, working with Product, Business and Engineering through handoff.",
  experiences: [
    {
      role: "Educational Service Designer (Intern)",
      company: "PariPassu",
      period: "Feb 2026 – Sep 2026",
      location: "Florianópolis, Brazil · hybrid",
      highlights: [
        "A backlog full of requests, with no clear priorities or metrics: I proposed and implemented a Double Diamond–based workflow, with research, content creation, follow-up and launch stages.",
        "I cross-referenced support, product and education tickets (HubSpot/Treble) and found important requests that were missing from the backlog, which became better grounded and prioritized.",
        "I cut the production time of each educational piece by ~35%, across all formats (from ~10h to ~6.5h), with a generative AI prompt fed by the Knowledge Base and UX Writing guidelines.",
        "I mapped onboarding paths and flows and ran projects to reduce churn.",
      ],
    },
    {
      role: "Product Designer (Intern)",
      context: "B2B HR SaaS",
      company: "Ahgora",
      period: "Mar 2023 – Dec 2023",
      location: "Florianópolis, Brazil · hybrid",
      highlights: [
        "Software with a large legacy and usability issues: I worked on end-to-end redesigns (research, scoping, ideation and Figma prototypes) to reduce inconsistencies and improve the usability and efficiency of features.",
        "I grounded decisions in data (Clarity, Metabase, Hotjar), interviews and usability tests.",
        "I defined and tracked KPIs to measure the impact of each release after launch.",
        "I led collaborative discovery with Product, Engineering and Business and handed off to Engineering.",
      ],
    },
    {
      role: "UX/UI Designer (Intern)",
      context: "B2B pharmaceutical e-commerce",
      company: "Nexfar",
      period: "Apr 2021 – Nov 2021",
      location: "Florianópolis, Brazil",
      highlights: [
        "I designed new web and mobile features, from flows to high-fidelity UI.",
        "I documented interface and component inconsistencies and built a component library in Figma, categorized, documented and aligned with WCAG, as a first step toward a Design System and with the product's scalability in mind.",
      ],
    },
    {
      role: "Volunteer",
      company: "Ladies that UX Florianópolis",
      period: "Feb 2022 – May 2023",
      location: "Florianópolis, Brazil",
      highlights: [
        "I organized events, collaborative design activities and workshops on inclusion and gender diversity in tech.",
        "I created process documentation (reference material, training and UX Research facilitation) compliant with LGPD, Brazil's data protection law.",
      ],
    },
  ],
  skills: [
    { name: "Research and usability", detail: "interviews, tests, metrics" },
    { name: "Flows and journeys", detail: "user flows, onboarding" },
    { name: "Prototyping and UI", detail: "wireframes, high fidelity" },
    {
      name: "Design System",
      detail: "building and maintaining: tokens, components, documentation, with Engineering",
    },
    { name: "Accessibility", detail: "WCAG" },
    { name: "AI in design", detail: "Claude, Claude Code, Figma agents" },
    { name: "Collaboration", detail: "Product, Business, Engineering" },
  ],
  tools: [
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
    "Adobe Suite",
  ],
  education: [
    {
      course: "Postgraduate degree in UX Design and Beyond",
      school: "PUCRS",
      period: "Oct 2026 – Oct 2027 (expected)",
      inProgress: true,
    },
    { course: "Bachelor's degree in Graphic Design", school: "UNINTER", period: "2025 – 2026" },
    { course: "Bachelor's degree in Graphic Design", school: "UDESC", period: "2020 – 2024" },
  ],
  courses: [
    { course: "Accessibility for UX Design", school: "TheStarter", period: "2023" },
    { course: "UX Design", school: "How Bootcamps", period: "2020" },
  ],
};

export const resume: Record<Lang, Resume> = { pt, en };

/** Currículo no idioma atual, com os dados de contato */
export function useResume() {
  const { lang } = useLang();
  return { ...contact, ...resume[lang] };
}
