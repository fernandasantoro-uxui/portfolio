import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ChevronDown } from "lucide-react";

import { BackToTop } from "@/components/portfolio/back-to-top";
import { AboutArt, HeroArt } from "@/components/portfolio/decorative-shapes";
import { ProjectCard } from "@/components/portfolio/project-card";
import { ProfileFacts, ProofList, RecruiterSummary } from "@/components/portfolio/recruiter-summary";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { useProjects } from "@/data/projects";
import { useResume } from "@/data/resume";
import { useDocumentTitle, useT } from "@/lib/i18n";
import { useRecruiterMode } from "@/lib/recruiter-mode";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fernanda Santoro — Product Designer | UX/UI Designer" },
      {
        name: "description",
        content:
          "Portfólio de Fernanda Santoro, Product Designer | UX/UI Designer: pesquisa, fluxos e interface para produtos digitais.",
      },
      { property: "og:title", content: "Fernanda Santoro — Product Designer | UX/UI Designer" },
      {
        property: "og:description",
        content: "Produtos digitais complexos transformados em experiências simples e memoráveis.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

/** Trajetória montada a partir do currículo (src/data/resume.ts). */
type ChronoItem = { t: string; o: string; p: string; k: string; d?: string };

const copy = {
  pt: {
    docTitle: "Fernanda Santoro — Product Designer | UX/UI Designer",
    eyebrow: "Product Designer | UX/UI Designer · Júnior/Pleno",
    heroTitle: ["Eu desenho o complexo para parecer ", "simples."],
    heroLead:
      "Me chamo Fernanda Santoro e sou Product Designer, com experiência em produtos digitais B2B — RH, farmacêutico e educação.",
    toProjects: "Ir para projetos",
    toExperience: "Acessar experiência",
    specialtiesLabel: "Especialidades",
    specialties: ["Pesquisa e usabilidade", "Fluxos e jornadas", "Design System", "IA no design"],
    aboutEyebrow: "Sobre mim",
    aboutTitle: ["Estratégia, pesquisa e interface para ", "produtos digitais"],
    aboutLead: "Oi, eu sou a Fernanda.",
    chronoTitle: "Minha trajetória",
    chronoCta: "Acessar experiência completa",
    principlesTitle: "Como eu trabalho",
    principles: [
      {
        title: "Entender antes de desenhar",
        text: "Contexto, escuta e boas perguntas para encontrar o problema que realmente importa.",
      },
      {
        title: "Dar forma à complexidade",
        text: "Fluxos, sistemas e interfaces que organizam informação sem apagar a personalidade.",
      },
      {
        title: "Testar, lapidar, simplificar",
        text: "Decisões iteradas com atenção aos detalhes e ao que faz sentido para quem usa.",
      },
    ],
    projectsEyebrow: "Projetos selecionados",
    projectsTitle: ["Estudos de caso em ", "produtos digitais"],
    projectsIntro: "Do problema à entrega: como pesquisa, fluxos e interface foram aplicados em cada projeto.",
    all: "Todos",
    filterLabel: "Filtrar projetos por categoria",
    count: (n: number) => `${n} ${n === 1 ? "projeto" : "projetos"}`,
    chronology: [
      {
        year: "2020",
        items: [
          { t: "Bacharelado em Design Gráfico", o: "UDESC", p: "2020 – 2024", k: "Formação" },
          { t: "UX Design", o: "How Bootcamps", p: "2020", k: "Curso" },
        ],
      },
      {
        year: "2021",
        items: [
          {
            t: "UX/UI Designer (Estágio)",
            o: "Nexfar",
            p: "Abr 2021 – Nov 2021",
            k: "Trabalho",
            d: "E-commerce B2B farmacêutico: novas funcionalidades web e mobile e uma biblioteca de componentes no Figma alinhada à WCAG.",
          },
        ],
      },
      {
        year: "2022",
        items: [
          {
            t: "Voluntária",
            o: "Ladies that UX Florianópolis",
            p: "Fev 2022 – Mai 2023",
            k: "Voluntariado",
            d: "Eventos, workshops e dinâmicas de design colaborativo sobre inclusão e diversidade de gênero na tecnologia.",
          },
        ],
      },
      {
        year: "2023",
        items: [
          {
            t: "Product Designer (Estágio)",
            o: "Ahgora",
            p: "Mar 2023 – Dez 2023",
            k: "Trabalho",
            d: "SaaS B2B de RH: redesigns de ponta a ponta, embasados em dados, entrevistas e testes de usabilidade, com KPIs pós-lançamento.",
          },
          { t: "Acessibilidade para UX Design", o: "TheStarter", p: "2023", k: "Curso" },
        ],
      },
      {
        year: "2025",
        items: [{ t: "Bacharelado em Design Gráfico", o: "UNINTER", p: "2025 – 2026", k: "Formação" }],
      },
      {
        year: "2026",
        items: [
          {
            t: "Designer de Serviço Educacional (Estágio)",
            o: "PariPassu",
            p: "Fev 2026 – Set 2026",
            k: "Trabalho",
            d: "Modelo de trabalho no Duplo Diamante e ~35% menos tempo de produção de cada conteúdo educacional com IA generativa.",
          },
          { t: "Pós em UX Design and Beyond", o: "PUCRS", p: "Out 2026 – Out 2027 (previsto)", k: "Formação" },
        ],
      },
    ] as { year: string; items: ChronoItem[] }[],
  },
  en: {
    docTitle: "Fernanda Santoro — Product Designer | UX/UI Designer",
    eyebrow: "Product Designer | UX/UI Designer · Junior/Mid-level",
    heroTitle: ["I design the complex to feel ", "simple."],
    heroLead:
      "I'm Fernanda Santoro, a Product Designer with experience in B2B digital products — HR, pharmaceutical and education.",
    toProjects: "Go to projects",
    toExperience: "See experience",
    specialtiesLabel: "Specialties",
    specialties: ["Research and usability", "Flows and journeys", "Design System", "AI in design"],
    aboutEyebrow: "About me",
    aboutTitle: ["Strategy, research and interface for ", "digital products"],
    aboutLead: "Hi, I'm Fernanda.",
    chronoTitle: "My path",
    chronoCta: "See full experience",
    principlesTitle: "How I work",
    principles: [
      {
        title: "Understand before designing",
        text: "Context, listening and good questions to find the problem that really matters.",
      },
      {
        title: "Give shape to complexity",
        text: "Flows, systems and interfaces that organize information without erasing personality.",
      },
      {
        title: "Test, refine, simplify",
        text: "Iterated decisions, with attention to detail and to what makes sense for the people using it.",
      },
    ],
    projectsEyebrow: "Selected projects",
    projectsTitle: ["Case studies in ", "digital products"],
    projectsIntro: "From problem to delivery: how research, flows and interface were applied in each project.",
    all: "All",
    filterLabel: "Filter projects by category",
    count: (n: number) => `${n} ${n === 1 ? "project" : "projects"}`,
    chronology: [
      {
        year: "2020",
        items: [
          { t: "Bachelor's degree in Graphic Design", o: "UDESC", p: "2020 – 2024", k: "Education" },
          { t: "UX Design", o: "How Bootcamps", p: "2020", k: "Course" },
        ],
      },
      {
        year: "2021",
        items: [
          {
            t: "UX/UI Designer (Intern)",
            o: "Nexfar",
            p: "Apr 2021 – Nov 2021",
            k: "Work",
            d: "B2B pharmaceutical e-commerce: new web and mobile features and a WCAG-aligned component library in Figma.",
          },
        ],
      },
      {
        year: "2022",
        items: [
          {
            t: "Volunteer",
            o: "Ladies that UX Florianópolis",
            p: "Feb 2022 – May 2023",
            k: "Volunteering",
            d: "Events, workshops and collaborative design activities on inclusion and gender diversity in tech.",
          },
        ],
      },
      {
        year: "2023",
        items: [
          {
            t: "Product Designer (Intern)",
            o: "Ahgora",
            p: "Mar 2023 – Dec 2023",
            k: "Work",
            d: "B2B HR SaaS: end-to-end redesigns grounded in data, interviews and usability tests, with post-launch KPIs.",
          },
          { t: "Accessibility for UX Design", o: "TheStarter", p: "2023", k: "Course" },
        ],
      },
      {
        year: "2025",
        items: [{ t: "Bachelor's degree in Graphic Design", o: "UNINTER", p: "2025 – 2026", k: "Education" }],
      },
      {
        year: "2026",
        items: [
          {
            t: "Educational Service Designer (Intern)",
            o: "PariPassu",
            p: "Feb 2026 – Sep 2026",
            k: "Work",
            d: "A Double Diamond workflow and ~35% less production time for each educational piece using generative AI.",
          },
          {
            t: "Postgraduate degree in UX Design and Beyond",
            o: "PUCRS",
            p: "Oct 2026 – Oct 2027 (expected)",
            k: "Education",
          },
        ],
      },
    ] as { year: string; items: ChronoItem[] }[],
  },
};

function Index() {
  const t = useT(copy);
  const profile = useResume();
  const projects = useProjects();
  useDocumentTitle(t.docTitle);
  const categories = Array.from(new Set(projects.map((project) => project.category)));
  // null = todas as categorias (vale nos dois idiomas)
  const [chosenCategory, setActiveCategory] = useState<string | null>(null);
  const activeCategory = chosenCategory && categories.includes(chosenCategory) ? chosenCategory : null;
  const [activeYear, setActiveYear] = useState<number | null>(null);
  // No celular, cada ano abre e fecha com um toque
  const [openYear, setOpenYear] = useState<number | null>(null);
  const visibleProjects =
    activeCategory === null
      ? projects
      : projects.filter((project) => project.category === activeCategory);
  const { recruiter } = useRecruiterMode();

  if (recruiter) {
    return (
      <div className="portfolio-shell">
        <SiteHeader />
        <RecruiterSummary />
        <BackToTop />
      </div>
    );
  }

  return (
    <div className="portfolio-shell">
      <SiteHeader />

      <main>
        {/* ---------- Hero ---------- */}
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-text">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 id="hero-title">
              {t.heroTitle[0]}
              <span>{t.heroTitle[1]}</span>
            </h1>
            <p className="hero-lead">{t.heroLead}</p>
            <ProfileFacts />
            <div className="hero-actions">
              <a href="#projetos" className="cta cta-primary">
                {t.toProjects} <ArrowDown />
              </a>
              <Link to="/experiencia" className="cta">
                {t.toExperience} <ArrowRight />
              </Link>
            </div>
            <ul className="specialties" aria-label={t.specialtiesLabel}>
              {t.specialties.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="hero-art" aria-hidden="true">
            <HeroArt />
          </div>
        </section>

        {/* ---------- Sobre ---------- */}
        <section className="about-section" id="sobre" aria-labelledby="about-title">
          <div className="about-grid">
            <div className="about-side">
              <AboutArt className="bio-art" />
            </div>
            <div className="wall-text">
              <p className="eyebrow">{t.aboutEyebrow}</p>
              <h2 id="about-title">
                {t.aboutTitle[0]}
                <span>{t.aboutTitle[1]}</span>
              </h2>
              <p className="wall-lead">{t.aboutLead}</p>
              {profile.summary.split(/(?<=\.)\s+/).map((sentence) => (
                <p key={sentence}>{sentence}</p>
              ))}
              <ProofList className="rec-proofs about-proofs" />
            </div>
          </div>

          <div className="chronology">
            <div className="chronology-head">
              <h3 className="list-title">{t.chronoTitle}</h3>
              <Link to="/experiencia" className="cta cta-primary">
                {t.chronoCta} <ArrowRight />
              </Link>
            </div>
            <ol>
              {t.chronology.map((entry, i) => (
                <li
                  key={entry.year}
                  data-active={activeYear === i}
                  data-dim={activeYear !== null && activeYear !== i}
                  data-open={openYear === i}
                  onMouseEnter={() => setActiveYear(i)}
                  onMouseLeave={() => setActiveYear(null)}
                  onClick={() => {
                    setActiveYear(i);
                    setOpenYear(openYear === i ? null : i);
                  }}
                >
                  <button
                    type="button"
                    className="chrono-year"
                    aria-expanded={openYear === i}
                    onFocus={() => setActiveYear(i)}
                    onBlur={() => setActiveYear(null)}
                  >
                    {entry.year}
                    <ChevronDown className="chrono-chevron" aria-hidden="true" />
                  </button>
                  {entry.items.map((item) => (
                    <div key={item.t + item.o} className="chrono-entry">
                      <strong>{item.t}</strong>
                      <span className="chrono-org">{item.o}</span>
                      <span className="chrono-period">{item.p}</span>
                      <span className="chrono-kind">{item.k}</span>
                      {item.d && (
                        <div className="chrono-detail">
                          <p>{item.d}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </li>
              ))}
            </ol>
          </div>

          <div className="principles">
            <h3 className="list-title">{t.principlesTitle}</h3>
            <ol className="principles-list">
              {t.principles.map((principle, i) => (
                <li key={principle.title}>
                  <span className="principle-dot" style={{ background: ["var(--orange)", "var(--pink)", "var(--green)"][i] }} />
                  <h4>{principle.title}</h4>
                  <p>{principle.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Projetos ---------- */}
        <section className="projects-section" id="projetos" aria-labelledby="projects-title">
          <div className="projects-head">
            <div>
              <p className="eyebrow">{t.projectsEyebrow}</p>
              <h2 id="projects-title">
                {t.projectsTitle[0]}
                <span>{t.projectsTitle[1]}</span>
              </h2>
            </div>
            <p className="section-intro">{t.projectsIntro}</p>
          </div>

          <div className="project-toolbar">
            <div className="project-filters" role="group" aria-label={t.filterLabel}>
              {[null, ...categories].map((category) => (
                <button
                  key={category ?? "all"}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category ?? t.all}
                </button>
              ))}
            </div>
            <span className="project-count">
              {t.count(visibleProjects.length)}
            </span>
          </div>

          <div className="projects-grid" aria-live="polite">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
      <BackToTop />
    </div>
  );
}
