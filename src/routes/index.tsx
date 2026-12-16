import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Asterisk,
  Linkedin,
  Mail,
  MoveDownRight,
} from "lucide-react";

import { BackToTop } from "@/components/portfolio/back-to-top";
import { FlowerMark, SparkMark } from "@/components/portfolio/decorative-shapes";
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

const principles = [
  {
    number: "01",
    title: "Entender antes de desenhar",
    text: "Contexto, escuta e boas perguntas para encontrar o problema que realmente importa.",
  },
  {
    number: "02",
    title: "Dar forma à complexidade",
    text: "Fluxos, sistemas e interfaces que organizam informação sem apagar a personalidade.",
  },
  {
    number: "03",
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
          FS<span>✳</span>
        </a>
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#sobre">Sobre mim</a>
          <a href="#projetos">Projetos</a>
        </nav>
        <Button asChild variant="pop" size="xl" className="header-cta">
          <a href="#projetos">
            Ver projetos <ArrowDownRight />
          </a>
        </Button>
      </header>

      <main>
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-topline">
            <span>Portfólio / 2026</span>
            <span className="hero-location">Product Designer · UX/UI · SaaS B2B</span>
          </div>

          <div className="hero-name-wrap">
            <h1 id="hero-title" className="hero-title">
              <span>Fernanda</span>
              <span className="hero-last-name">Santoro</span>
            </h1>
            <div className="hero-scribble" aria-hidden="true">
              <svg viewBox="0 0 460 60">
                <path d="M8 39c82-25 177 15 266-6 67-16 122-18 178 2" />
                <path d="M52 51c93-15 190 4 280-11" />
              </svg>
            </div>
          </div>

          <div className="hero-intro">
            <span className="intro-icon" aria-hidden="true">
              <Asterisk />
            </span>
            <p>
              Eu desenho o <strong>complexo</strong> para parecer <em>simples.</em>
            </p>
          </div>

          <div className="hero-flower" aria-hidden="true">
            <FlowerMark />
          </div>
          <div className="hero-sticker" aria-hidden="true">
            <span>ideias fora</span>
            <strong>da caixa!</strong>
            <MoveDownRight />
          </div>
          <SparkMark className="hero-spark" />

          <a href="#sobre" className="scroll-cue">
            <span>Role para conhecer</span>
            <ArrowDown />
          </a>
        </section>

        <div className="marquee" aria-label="Especialidades">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div className="marquee-content" key={copy} aria-hidden={copy === 1}>
                <span>PRODUCT DESIGN</span><i>✦</i>
                <span>UX / UI</span><i>✦</i>
                <span>SAAS B2B</span><i>✦</i>
                <span>CRIATIVIDADE COM PROPÓSITO</span><i>✦</i>
              </div>
            ))}
          </div>
        </div>

        <section className="about-section" id="sobre" aria-labelledby="about-title">
          <div className="section-label light-label">
            <span>01</span>
            <span>Sobre mim</span>
          </div>

          <div className="about-heading-grid">
            <h2 id="about-title">
              Design para fazer<br />
              <span>“agora faz sentido!”</span>
            </h2>
            <div className="about-stamp" aria-hidden="true">
              <SparkMark />
              <span>curiosidade<br />sempre ON</span>
            </div>
          </div>

          <div className="about-content-grid">
            <div className="bio-card">
              <span className="bio-tape" aria-hidden="true" />
              <p className="bio-lead">Oi, eu sou a Fernanda. <span>👋</span></p>
              <p>
                Product Designer com foco em UX/UI e produtos SaaS B2B. Meu trabalho começa na escuta e ganha forma em experiências que ajudam pessoas a entender, agir e decidir com confiança.
              </p>
              <p>
                Gosto de unir raciocínio estruturado e repertório visual — porque clareza e personalidade podem, sim, dividir a mesma tela.
              </p>
              <div className="bio-signature" aria-label="Assinatura: Fernanda">Fernanda</div>
            </div>

            <ol className="principles-list">
              {principles.map((principle) => (
                <li key={principle.number}>
                  <span>{principle.number}</span>
                  <div>
                    <h3>{principle.title}</h3>
                    <p>{principle.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="projects-section" id="projetos" aria-labelledby="projects-title">
          <div className="section-label">
            <span>02</span>
            <span>Projetos selecionados</span>
          </div>

          <div className="projects-heading">
            <h2 id="projects-title">Menos “complicado”.<br /><span>Mais “quero usar”.</span></h2>
            <p>
              Alguns estudos de caso sobre como estratégia, pesquisa e interface podem trabalhar juntas.
            </p>
          </div>

          <div className="project-toolbar">
            <div className="project-filters" aria-label="Filtrar projetos por categoria">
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
              {String(visibleProjects.length).padStart(2, "0")} {visibleProjects.length === 1 ? "projeto" : "projetos"}
            </span>
          </div>

          <div className="projects-grid" aria-live="polite">
            {visibleProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          <div className="behance-cta">
            <p>
              <Asterisk aria-hidden="true" />
              Quer ver processos, detalhes e bastidores?
            </p>
            <Button asChild variant="paper" size="xl">
              <a
                href="https://www.behance.net/fernandasantoro"
                target="_blank"
                rel="noreferrer"
              >
                Explorar meu Behance <ArrowUpRight />
              </a>
            </Button>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-flower" aria-hidden="true"><FlowerMark /></div>
        <p className="footer-kicker">Fim da página, começo de uma conversa?</p>
        <h2>Um bom projeto começa<br />com um <em>“e se...”</em></h2>
        <div className="footer-actions">
          <Button asChild variant="pop" size="xl">
            <a href="mailto:fernandabalbys@gmail.com">
              Enviar um e-mail <Mail />
            </a>
          </Button>
          <Button asChild variant="paper" size="xl">
            <a
              href="https://www.linkedin.com/in/fernanda-santoro-2a335a1a2/"
              target="_blank"
              rel="noreferrer"
            >
              Conectar no LinkedIn <Linkedin />
            </a>
          </Button>
        </div>
        <div className="footer-bottom">
          <span>Fernanda Santoro © 2026</span>
          <a href="#inicio">Voltar ao topo <ArrowDown className="footer-up-arrow" /></a>
          <span>Feito com intenção + personalidade</span>
        </div>
      </footer>
      <BackToTop />
    </div>
  );
}
