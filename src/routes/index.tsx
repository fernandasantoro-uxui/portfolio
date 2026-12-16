import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

import { BackToTop } from "@/components/portfolio/back-to-top";
import { AboutArt, HeroArt } from "@/components/portfolio/decorative-shapes";
import { ProjectCard } from "@/components/portfolio/project-card";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { projectCategories, projects } from "@/data/projects";
import { profile } from "@/data/resume";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fernanda Santoro — Product Designer" },
      {
        name: "description",
        content:
          "Portfólio de Fernanda Santoro: Product Design, UX/UI e SaaS B2B com clareza, personalidade e foco em experiências digitais.",
      },
      { property: "og:title", content: "Fernanda Santoro — Product Designer" },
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

/** Cronologia montada a partir do currículo (src/data/resume.ts). */
const chronology = [
  { year: "2020", items: ["Bacharelado em Design Gráfico, UDESC", "UX Design, How Bootcamps"] },
  { year: "2021", items: ["UX/UI Designer (Estágio), Nexfar"] },
  { year: "2022", items: ["Voluntária, Ladies that UX Florianópolis"] },
  { year: "2023", items: ["Product Designer (Estágio), Ahgora", "Acessibilidade para UX Design, TheStarter"] },
  { year: "2025", items: ["Bacharelado em Design Gráfico, UNINTER"] },
  { year: "2026", items: ["Designer de Serviço Educacional (Estágio), PariPassu", "Pós em UX Design and Beyond, PUCRS (previsto)"] },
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
  const visibleProjects =
    activeCategory === "Todos"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="portfolio-shell">
      <SiteHeader />

      <main>
        {/* ---------- Hero ---------- */}
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-text">
            <p className="eyebrow">UX/UI Designer · Produtos digitais B2B</p>
            <h1 id="hero-title">
              Eu desenho o complexo para parecer <span>simples.</span>
            </h1>
            <p className="hero-lead">
              Sou a Fernanda Santoro, UX/UI Designer com experiência em produtos digitais B2B — RH,
              farmacêutico e educação.
            </p>
            <div className="hero-actions">
              <a href="#projetos" className="cta cta-primary">
                Ver projetos <ArrowDown />
              </a>
              <Link to="/experiencia" className="cta">
                Ver experiência <ArrowRight />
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
              <p className="eyebrow">Sobre mim</p>
              <AboutArt className="bio-art" />
            </div>
            <div className="wall-text">
              <h2 id="about-title">
                Design para fazer <span>“agora faz sentido!”</span>
              </h2>
              <p className="wall-lead">Oi, eu sou a Fernanda.</p>
              <p>{profile.summary}</p>
              <div className="bio-highlight">
                <strong>~35%</strong>
                <span>
                  menos tempo de produção de cada conteúdo educacional na PariPassu, com um prompt de IA
                  generativa.
                </span>
              </div>
            </div>
          </div>

          <div className="chronology">
            <div className="chronology-head">
              <h3 className="list-title">Trajetória</h3>
              <Link to="/experiencia" className="text-link">
                Experiência completa <ArrowRight />
              </Link>
            </div>
            <ol>
              {chronology.map((entry) => (
                <li key={entry.year}>
                  <span className="chrono-year">{entry.year}</span>
                  {entry.items.map((item) => (
                    <p key={item}>{item}</p>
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
                Menos “complicado”. <span>Mais “quero usar”.</span>
              </h2>
            </div>
            <p className="section-intro">
              Estudos de caso sobre como estratégia, pesquisa e interface podem trabalhar juntas.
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

          <div className="behance-cta">
            <p>Quer ver processos, detalhes e bastidores?</p>
            <a href="https://www.behance.net/fernandasantoro" target="_blank" rel="noreferrer" className="text-link">
              Explorar meu Behance <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
      <BackToTop />
    </div>
  );
}
