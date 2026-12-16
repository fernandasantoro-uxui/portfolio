import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

import { BackToTop } from "@/components/portfolio/back-to-top";
import { AboutArt, HeroArt } from "@/components/portfolio/decorative-shapes";
import { Easel, MuseumLabel } from "@/components/portfolio/easel";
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

/** Ficha técnica da "exposição" no topo da página. */
const exhibitionFacts = [
  { label: "Artista", value: "Fernanda Santoro, UX/UI Designer" },
  { label: "Período", value: "2021 – 2026" },
  { label: "Técnica", value: "Pesquisa, fluxos, interface e design system" },
  { label: "Território", value: "Produtos digitais B2B — RH, farmacêutico e educação" },
];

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
        {/* ---------- Parede de entrada ---------- */}
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-text">
            <p className="eyebrow">Exposição permanente</p>
            <h1 id="hero-title">
              O complexo,
              <br />
              simples.
            </h1>
            <p className="hero-lead">
              Eu desenho o complexo para parecer simples. Uma mostra dos trabalhos de Fernanda Santoro
              em produtos digitais B2B.
            </p>

            <dl className="facts">
              {exhibitionFacts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="hero-actions">
              <a href="#acervo" className="cta cta-primary">
                Visitar o acervo <ArrowDown />
              </a>
              <Link to="/experiencia" className="cta">
                Ver catálogo <ArrowRight />
              </Link>
            </div>
          </div>

          <figure className="hero-art">
            <Easel>
              <HeroArt />
            </Easel>
            <figcaption>
              <MuseumLabel
                title="O complexo, simples"
                year="2026"
                lines={["Linhas e formas sobre papel", <em key="c">Coleção da artista</em>]}
              />
            </figcaption>
          </figure>
        </section>

        {/* ---------- Texto curatorial ---------- */}
        <section className="about-section" id="sobre" aria-labelledby="about-title">
          <div className="about-grid">
            <div className="about-side">
              <p className="eyebrow">Texto curatorial</p>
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
              <h3 className="list-title">Cronologia</h3>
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
            <h3 className="list-title">Método</h3>
            <ol className="principles-list">
              {principles.map((principle, i) => (
                <li key={principle.title}>
                  <span className="principle-num">{["I", "II", "III"][i]}</span>
                  <h4>{principle.title}</h4>
                  <p>{principle.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Acervo ---------- */}
        <section className="projects-section" id="acervo" aria-labelledby="projects-title">
          <div className="projects-head">
            <div>
              <p className="eyebrow">Acervo</p>
              <h2 id="projects-title">
                Menos “complicado”. <span>Mais “quero usar”.</span>
              </h2>
            </div>
            <p className="section-intro">
              Estudos de caso sobre como estratégia, pesquisa e interface podem trabalhar juntas.
            </p>
          </div>

          <div className="project-toolbar">
            <div className="project-filters" role="group" aria-label="Filtrar obras por categoria">
              {projectCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category === "Todos" ? "Todas as obras" : category}
                </button>
              ))}
            </div>
            <span className="project-count">
              {visibleProjects.length} {visibleProjects.length === 1 ? "obra" : "obras"}
            </span>
          </div>

          <div className="projects-grid" aria-live="polite">
            {visibleProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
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
