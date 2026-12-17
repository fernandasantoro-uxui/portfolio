import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ChevronDown } from "lucide-react";

import { BackToTop } from "@/components/portfolio/back-to-top";
import { AboutArt, HeroArt } from "@/components/portfolio/decorative-shapes";
import { ProjectCard } from "@/components/portfolio/project-card";
import { ProfileFacts, ProofList, RecruiterSummary } from "@/components/portfolio/recruiter-summary";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { projectCategories, projects } from "@/data/projects";
import { profile } from "@/data/resume";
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

const specialties = ["Pesquisa e usabilidade", "Fluxos e jornadas", "Design System", "IA no design"];

/** Trajetória montada a partir do currículo (src/data/resume.ts). */
type ChronoItem = { t: string; o: string; p: string; k: string; d?: string };

const chronology: { year: string; items: ChronoItem[] }[] = [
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
];

const principles = [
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
];

function Index() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [activeYear, setActiveYear] = useState<number | null>(null);
  // No celular, cada ano abre e fecha com um toque
  const [openYear, setOpenYear] = useState<number | null>(null);
  const visibleProjects =
    activeCategory === "Todos"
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
            <p className="eyebrow">Product Designer | UX/UI Designer · Júnior/Pleno</p>
            <h1 id="hero-title">
              Eu desenho o complexo para parecer <span>simples.</span>
            </h1>
            <p className="hero-lead">
              Sou a Fernanda Santoro, Product Designer e UX/UI Designer com experiência em produtos digitais B2B — RH,
              farmacêutico e educação.
            </p>
            <ProfileFacts />
            <div className="hero-actions">
              <a href="#projetos" className="cta cta-primary">
                Ir para projetos <ArrowDown />
              </a>
              <Link to="/experiencia" className="cta">
                Acessar experiência <ArrowRight />
              </Link>
            </div>
            <ul className="specialties" aria-label="Especialidades">
              {specialties.map((item) => (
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
              <p className="eyebrow">Sobre mim</p>
              <h2 id="about-title">
                Estratégia, pesquisa e interface para <span>produtos digitais</span>
              </h2>
              <p className="wall-lead">Oi, eu sou a Fernanda.</p>
              {profile.summary.split(/(?<=\.)\s+/).map((sentence) => (
                <p key={sentence}>{sentence}</p>
              ))}
              <ProofList className="rec-proofs about-proofs" />
            </div>
          </div>

          <div className="chronology">
            <div className="chronology-head">
              <h3 className="list-title">Minha trajetória</h3>
              <Link to="/experiencia" className="cta cta-primary">
                Acessar experiência completa <ArrowRight />
              </Link>
            </div>
            <ol>
              {chronology.map((entry, i) => (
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
            <h3 className="list-title">Como eu trabalho</h3>
            <ol className="principles-list">
              {principles.map((principle, i) => (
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
              <p className="eyebrow">Projetos selecionados</p>
              <h2 id="projects-title">
                Estudos de caso em <span>produtos digitais</span>
              </h2>
            </div>
            <p className="section-intro">
              Do problema à entrega: como pesquisa, fluxos e interface foram aplicados em cada projeto.
            </p>
          </div>

          <div className="project-toolbar">
            <div className="project-filters" role="group" aria-label="Filtrar projetos por categoria">
              {projectCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <span className="project-count">
              {visibleProjects.length} {visibleProjects.length === 1 ? "projeto" : "projetos"}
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
