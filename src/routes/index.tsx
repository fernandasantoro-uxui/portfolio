import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

import { BackToTop } from "@/components/portfolio/back-to-top";
import { HeroScene, ResearchScene } from "@/components/portfolio/decorative-shapes";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { ProjectCard } from "@/components/portfolio/project-card";
import { Button } from "@/components/ui/button";
import { projectCategories, projects } from "@/data/projects";
import { experiences, profile } from "@/data/resume";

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

const principles = [
  {
    color: "var(--orange)",
    title: "Entender antes de desenhar",
    text: "Contexto, escuta e boas perguntas para encontrar o problema que realmente importa.",
  },
  {
    color: "var(--teal)",
    title: "Dar forma à complexidade",
    text: "Fluxos, sistemas e interfaces que organizam informação sem apagar a personalidade.",
  },
  {
    color: "var(--yellow)",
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
              <Button asChild variant="primary" size="xl">
                <a href="#projetos">
                  Ver projetos <ArrowDown />
                </a>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link to="/experiencia">Ver experiência</Link>
              </Button>
            </div>
            <ul className="specialties" aria-label="Especialidades">
              {specialties.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="hero-art" aria-hidden="true">
            <HeroScene />
          </div>
        </section>

        {/* ---------- Sobre ---------- */}
        <section className="about-section" id="sobre" aria-labelledby="about-title">
          <div className="section-head">
            <p className="eyebrow">Sobre mim</p>
            <h2 id="about-title">
              Design para fazer <span>“agora faz sentido!”</span>
            </h2>
          </div>

          <div className="about-grid">
            <div className="bio">
              <ResearchScene className="bio-art" />
              <p className="bio-lead">Oi, eu sou a Fernanda.</p>
              <p>{profile.summary}</p>
              <div className="bio-highlight">
                <strong>~35%</strong>
                <span>
                  menos tempo de produção de cada conteúdo educacional na PariPassu, com um prompt de IA
                  generativa.
                </span>
              </div>
            </div>

            <div className="career">
              <h3 className="list-title">Por onde passei</h3>
              <ol className="career-list">
                {experiences.map((item) => (
                  <li key={item.company}>
                    <div>
                      <h4>{item.company}</h4>
                      <p>{item.role}{item.context ? ` · ${item.context}` : ""}</p>
                    </div>
                    <span>{item.period}</span>
                  </li>
                ))}
              </ol>
              <Link to="/experiencia" className="text-link">
                Ver experiência completa <ArrowRight />
              </Link>
            </div>
          </div>

          <div className="principles">
            <h3 className="list-title">Como eu trabalho</h3>
            <ol className="principles-list">
              {principles.map((principle) => (
                <li key={principle.title}>
                  <span className="principle-dot" style={{ background: principle.color }} />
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
            <div className="section-head">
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
            <a href="https://www.behance.net/fernandasantoro" target="_blank" rel="noreferrer">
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
