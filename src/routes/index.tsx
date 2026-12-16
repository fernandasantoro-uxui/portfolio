import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Linkedin, Mail } from "lucide-react";

import { BackToTop } from "@/components/portfolio/back-to-top";
import { Bloom, BloomTile, Dots, Meadow, Stripes } from "@/components/portfolio/decorative-shapes";
import { ProjectCard } from "@/components/portfolio/project-card";
import { Button } from "@/components/ui/button";
import { projectCategories, projects } from "@/data/projects";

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

const specialties = ["Product Design", "UX/UI", "SaaS B2B", "Design Systems"];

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
      <header className="site-header">
        <a href="#inicio" className="brand-mark" aria-label="Fernanda Santoro — início">
          fernanda santoro
        </a>
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#sobre">Sobre</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <main>
        {/* ---------- Hero ---------- */}
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-text">
            <p className="eyebrow">Product Designer · UX/UI · SaaS B2B</p>
            <h1 id="hero-title">
              Eu desenho o complexo para parecer <span>simples.</span>
            </h1>
            <p className="hero-lead">
              Sou a Fernanda Santoro. Transformo produtos digitais complexos em experiências claras,
              úteis e com personalidade.
            </p>
            <div className="hero-actions">
              <Button asChild variant="primary" size="xl">
                <a href="#projetos">
                  Ver projetos <ArrowDown />
                </a>
              </Button>
              <Button asChild variant="outline" size="xl">
                <a href="#contato">Vamos conversar</a>
              </Button>
            </div>
            <ul className="specialties" aria-label="Especialidades">
              {specialties.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="tile tile-a"><BloomTile /></div>
            <div className="tile tile-b"><Stripes /></div>
            <div className="tile tile-c"><Dots /></div>
            <div className="tile tile-d"><Meadow /></div>
            <div className="hero-badge">
              <strong>fernanda santoro</strong>
              <span>portfólio 2026</span>
            </div>
          </div>
        </section>

        <div className="stripe-band" aria-hidden="true" />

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
              <Bloom className="bio-bloom" />
              <p className="bio-lead">Oi, eu sou a Fernanda.</p>
              <p>
                Product Designer com foco em UX/UI e produtos SaaS B2B. Meu trabalho começa na escuta e
                ganha forma em experiências que ajudam pessoas a entender, agir e decidir com confiança.
              </p>
              <p>
                Gosto de unir raciocínio estruturado e repertório visual — porque clareza e
                personalidade podem, sim, dividir a mesma tela.
              </p>
            </div>

            <div className="principles">
              <h3 className="principles-title">Como eu trabalho</h3>
              <ol className="principles-list">
                {principles.map((principle) => (
                  <li key={principle.title}>
                    <span className="principle-dot" style={{ background: principle.color }} />
                    <div>
                      <h4>{principle.title}</h4>
                      <p>{principle.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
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

      {/* ---------- Contato ---------- */}
      <footer className="site-footer" id="contato">
        <Bloom className="footer-bloom" />
        <div className="footer-inner">
          <p className="eyebrow">Contato</p>
          <h2>
            Um bom projeto começa com um <span>“e se…”</span>
          </h2>
          <p className="footer-lead">
            Estou aberta a novas oportunidades e boas conversas sobre produto.
          </p>
          <div className="footer-actions">
            <Button asChild variant="light" size="xl">
              <a href="mailto:fernandabalbys@gmail.com">
                Enviar um e-mail <Mail />
              </a>
            </Button>
            <Button asChild variant="outline" size="xl" className="btn-on-dark">
              <a
                href="https://www.linkedin.com/in/fernanda-santoro-2a335a1a2/"
                target="_blank"
                rel="noreferrer"
              >
                Conectar no LinkedIn <Linkedin />
              </a>
            </Button>
          </div>
          <p className="footer-email">fernandabalbys@gmail.com</p>
        </div>
        <div className="footer-bottom">
          <span>Fernanda Santoro © 2026</span>
          <a href="#inicio">
            Voltar ao topo <ArrowRight className="footer-up-arrow" />
          </a>
        </div>
      </footer>
      <BackToTop />
    </div>
  );
}
