import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { BackToTop } from "@/components/portfolio/back-to-top";
import { CaseFigure } from "@/components/portfolio/case-figure";
import { CaseBrief } from "@/components/portfolio/recruiter-summary";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { projects } from "@/data/projects";
import { useRecruiterMode } from "@/lib/recruiter-mode";

import capa from "@/assets/cases/mori/capa.webp";
import slogan from "@/assets/cases/mori/slogan.gif";

/* Imagens do case: "nome.webp" (2400px, ao ampliar) e "nome-thumb.webp" (1200px, na página) */
const files = import.meta.glob<string>("../assets/cases/mori/*.webp", {
  eager: true,
  import: "default",
});
const img = (name: string) => files[`../assets/cases/mori/${name}.webp`];
const thumb = (name: string) => img(`${name}-thumb`);

export const Route = createFileRoute("/projetos/mori")({
  head: () => ({
    meta: [
      { title: "Mori: identidade visual — Fernanda Santoro" },
      {
        name: "description",
        content:
          "Estudo de caso: branding de uma editora e gráfica independente para escritores iniciantes de terror e suspense.",
      },
    ],
  }),
  component: MoriCase,
});

const overview = [
  {
    label: "Problema",
    text: "Escritores que estão começando têm dificuldade de publicar livros de terror e suspense, ainda mais em baixas tiragens e no meio físico.",
  },
  {
    label: "Solução",
    text: "Uma editora que também atua como gráfica, com uma marca sombria, mas acolhedora, que convida o autor iniciante a publicar.",
  },
  {
    label: "Equipe",
    text: "Projeto em trio com Ana Julia D. da Rosa e Julia Werner, da conceituação às aplicações.",
  },
  {
    label: "Escopo",
    text: "Disciplina Prática Projetual V (UDESC): estratégia de marca, logo, cores, tipografia, grafismo, animações e aplicações.",
  },
];

const services = [
  "Projetos gráficos e editoração",
  "Revisões ortográficas e gramaticais",
  "Arquivos de produção e impressão",
  "Encadernação e acabamentos",
];

const values = [
  { title: "Novo", text: "Para que se saiba o que deseja criar, é preciso conhecer profundamente o passado." },
  { title: "Criatividade", text: "Assimilação de referências e aplicação de conceitos." },
  { title: "Caos", text: "A desordem é uma matéria fértil para que novas coisas possam florescer." },
  { title: "Comunidade", text: "Pessoas são o centro de qualquer criação." },
];

const voice = [
  {
    title: "Sombrio, mas acolhedor",
    traits: "Envolvente · misterioso · curioso",
    text: "Cria conexão emocional com os leitores, promovendo a paixão pela literatura e a exploração do inexplorado.",
  },
  {
    title: "Amigável, mas não informal",
    traits: "Entusiasmado · informativo · acolhedor",
    text: "Linguagem jovem e próxima, mantendo uma postura profissional.",
  },
];

const morphology = [
  { left: "Tenebrosa", right: "Comum" },
  { left: "Clássica", right: "Moderna" },
  { left: "Intrigante", right: "Desinteressante" },
  { left: "Memorável", right: "Esquecível" },
];

type Color = { hex: string; pantone: string; cmyk: string; rgb: string; light?: boolean };

const mainColors: Color[] = [
  { hex: "#D5D2C8", pantone: "427 C", cmyk: "20 15 20 0", rgb: "213 210 200", light: true },
  { hex: "#348671", pantone: "7473 C", cmyk: "80 25 60 10", rgb: "52 134 113" },
  { hex: "#000000", pantone: "Black C", cmyk: "90 80 60 100", rgb: "0 0 0" },
];

const supportColors: Color[] = [
  { hex: "#24444B", pantone: "5405 C", cmyk: "85 50 50 50", rgb: "36 68 75" },
  { hex: "#1F2B29", pantone: "5605 C", cmyk: "80 60 60 70", rgb: "31 43 41" },
  { hex: "#0C1621", pantone: "532 C", cmyk: "100 80 55 75", rgb: "12 22 33" },
];

const printed = [
  { name: "app-cartoes", label: "Cartões de visita" },
  { name: "app-envelope", label: "Envelope" },
  { name: "app-papelaria", label: "Bloco e bottons" },
  { name: "app-marcadores", label: "Marcadores de página" },
  { name: "app-caixa", label: "Caixa" },
  { name: "app-adesivos", label: "Adesivos" },
  { name: "app-ecobag", label: "Ecobag" },
  { name: "app-ecobag-2", label: "Ecobag, versão 2" },
  { name: "app-livro", label: "Livro" },
  { name: "app-expositor", label: "Expositor e crachá" },
  { name: "app-banner", label: "Banner e cavalete" },
  { name: "app-cartoes-2", label: "Cartões, verso" },
];

const digital = [
  { name: "app-instagram", label: "Instagram" },
  { name: "site-home", label: "Site · início" },
  { name: "site-servicos", label: "Site · serviços" },
];

function CaseSectionHead({ eyebrow, title, id, intro }: { eyebrow: string; title: string; id: string; intro?: string }) {
  return (
    <header className="case-section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {intro && <p className="case-section-intro">{intro}</p>}
    </header>
  );
}

function Swatch({ color }: { color: Color }) {
  return (
    <li className="mori-swatch" style={{ background: color.hex, color: color.light ? "#141414" : "#f6f4ef" }}>
      <strong>{color.hex}</strong>
      <dl>
        <div>
          <dt>Pantone</dt>
          <dd>{color.pantone}</dd>
        </div>
        <div>
          <dt>CMYK</dt>
          <dd>{color.cmyk}</dd>
        </div>
        <div>
          <dt>RGB</dt>
          <dd>{color.rgb}</dd>
        </div>
      </dl>
    </li>
  );
}

const brief = projects.find((p) => p.id === "mori")?.brief;

function MoriCase() {
  const { recruiter } = useRecruiterMode();

  return (
    <div className="portfolio-shell">
      <SiteHeader />

      <main className="case case--mori">
        {/* ---------- Abertura ---------- */}
        <section className="case-hero" aria-labelledby="case-title">
          <Link to="/" hash="projetos" className="case-back">
            <ArrowLeft /> Projetos
          </Link>
          <p className="eyebrow">Projeto acadêmico · 2023 · Identidade visual · Branding</p>
          <h1 id="case-title">
            Editora Mori: <span>make the terror</span>
          </h1>
          <p className="case-lead">
            Branding de uma editora e gráfica independente que ajuda escritores em início de carreira a publicar seus
            livros de terror e suspense.
          </p>

          {recruiter && brief && <CaseBrief brief={brief} />}

          <dl className="case-overview">
            {overview.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>

          <p className="case-challenge">
            <strong>O desafio:</strong> uma marca tenebrosa e memorável que não afaste quem está publicando pela
            primeira vez.
          </p>
        </section>

        <div className="case-cover">
          <CaseFigure
            src={thumb("papelaria-geral")}
            full={img("papelaria-geral")}
            alt="Papelaria da editora Mori: cartões, envelopes, papel timbrado, fita, crachá e marcadores em preto e verde"
          />
        </div>

        {/* ---------- Estratégia ---------- */}
        <section className="case-section" aria-labelledby="estrategia-title">
          <CaseSectionHead
            eyebrow="Estratégia de marca"
            title="Propósito, valores e tom de voz"
            id="estrategia-title"
            intro="Propósito: facilitar processos para abrir caminho ao desconhecido. Na prática, abrir oportunidades para que escritores independentes divulguem seus projetos e se expressem como desejam."
          />

          <div className="case-split">
            <div>
              <h3 className="case-col-title">O que a editora faz</h3>
              <ul className="mori-services">
                {services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="case-col-title">Valores</h3>
              <ul className="mori-values">
                {values.map((v) => (
                  <li key={v.title}>
                    <h4>{v.title}</h4>
                    <p>“{v.text}”</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="case-learn mori-voice">
            <div>
              <h3 className="case-col-title">Público</h3>
              <p className="mori-text">
                Escritores de terror que querem levar seu trabalho a quem se interessa pelo gênero e leitores ávidos,
                que encontram um catálogo extenso com novas mídias de terror.
              </p>
            </div>
            <div>
              <h3 className="case-col-title">Tom de voz</h3>
              <dl className="case-defs">
                {voice.map((v) => (
                  <div key={v.title}>
                    <dt>{v.title}</dt>
                    <dd>
                      <span className="mori-traits">{v.traits}</span>
                      {v.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ---------- Brand ID ---------- */}
        <section className="case-section" aria-labelledby="brandid-title">
          <CaseSectionHead
            eyebrow="Brand ID"
            title="make the terror"
            id="brandid-title"
            intro="Expressão que sintetiza a marca de forma inspiradora, também usada nas animações."
          />
          <figure className="mori-motion">
            <img src={slogan} alt="Animação da frase make the terror sendo escrita em verde sobre fundo petróleo" />
          </figure>
        </section>

        {/* ---------- Pesquisa visual ---------- */}
        <section className="case-section" aria-labelledby="pesquisa-title">
          <CaseSectionHead
            eyebrow="Conceituação"
            title="Painéis semânticos e matriz morfológica"
            id="pesquisa-title"
            intro="Painéis semânticos definiram os dois climas da marca, e uma matriz morfológica posicionou a identidade entre atributos opostos."
          />
          <div className="case-pair">
            <CaseFigure
              src={thumb("moodboard-tenebroso")}
              full={img("moodboard-tenebroso")}
              alt="Moodboard Tenebroso: florestas, estrada com placa de horror, cobra, máscaras e tons de verde escuro"
              title="Tenebroso"
            />
            <CaseFigure
              src={thumb("moodboard-inquietante")}
              full={img("moodboard-inquietante")}
              alt="Moodboard Inquietante: fotos em preto e branco de máquina de escrever, espiral, vultos e páginas antigas"
              title="Inquietante"
            />
          </div>

          <div className="case-split case-split--wide mori-matrix">
            <CaseFigure
              src={thumb("matriz")}
              full={img("matriz")}
              alt="Matriz morfológica com escala de 1 a 5 entre Tenebrosa e Comum, Clássica e Moderna, Intrigante e Desinteressante, Memorável e Esquecível"
            />
            <div>
              <h3 className="case-col-title">Matriz morfológica</h3>
              <ul className="mori-axes">
                {morphology.map((m) => (
                  <li key={m.left}>
                    <strong>{m.left}</strong>
                    <span aria-hidden="true" />
                    <em>{m.right}</em>
                  </li>
                ))}
              </ul>
              <p className="mori-note">
                Um questionário rápido, de 1 a 5, guiou a marca para o lado tenebroso, intrigante e memorável.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- Logo ---------- */}
        <section className="case-section" aria-labelledby="logo-title">
          <CaseSectionHead
            eyebrow="Logo e símbolo"
            title="Quatro configurações da marca"
            id="logo-title"
            intro="Vertical, horizontal, logotipo isolado e isotipo isolado."
          />
          <CaseFigure
            src={thumb("marca-fundos")}
            full={img("marca-fundos")}
            alt="Símbolo da aranha sobre os fundos bege, verde, petróleo e preto da paleta"
            caption="O símbolo sobre as cores da marca."
          />
          <div className="case-pair mori-gap">
            <CaseFigure
              src={thumb("marca-vertical-horizontal")}
              full={img("marca-vertical-horizontal")}
              alt="Versões vertical e horizontal da marca editora mori"
              title="Vertical e horizontal"
            />
            <CaseFigure
              src={thumb("marca-isolados")}
              full={img("marca-isolados")}
              alt="Logotipo mori isolado e isotipo da aranha isolado"
              title="Logotipo e isotipo isolados"
            />
          </div>
        </section>

        {/* ---------- Cores ---------- */}
        <section className="case-section" aria-labelledby="cores-title">
          <CaseSectionHead
            eyebrow="Cores"
            title="Paleta principal e de apoio"
            id="cores-title"
            intro="Três cores principais e três de apoio, todas com referência Pantone para a impressão."
          />
          <h3 className="case-col-title">Principais</h3>
          <ul className="mori-swatches">
            {mainColors.map((c) => (
              <Swatch key={c.hex} color={c} />
            ))}
          </ul>
          <h3 className="case-col-title mori-gap">De apoio</h3>
          <ul className="mori-swatches">
            {supportColors.map((c) => (
              <Swatch key={c.hex} color={c} />
            ))}
          </ul>
        </section>

        {/* ---------- Tipografia ---------- */}
        <section className="case-section" aria-labelledby="tipografia-title">
          <CaseSectionHead
            eyebrow="Tipografia"
            title="Fonte principal e de apoio"
            id="tipografia-title"
          />
          <div className="case-pair">
            <CaseFigure
              src={thumb("tipo-schwarzkopf")}
              full={img("tipo-schwarzkopf")}
              alt="Amostra da fonte SchwarzKopf, gótica, com letras e números"
              title="SchwarzKopf"
              caption="Identidade da marca: uso exclusivo para o logo, títulos e informações de destaque."
            />
            <CaseFigure
              src={thumb("tipo-garamond")}
              full={img("tipo-garamond")}
              alt="Amostra da fonte EB Garamond com letras e números"
              title="EB Garamond"
              caption="Tipografia de apoio: subtítulos descritivos e legendas."
            />
          </div>
        </section>

        {/* ---------- Grafismo ---------- */}
        <section className="case-section" aria-labelledby="grafismo-title">
          <CaseSectionHead
            eyebrow="Grafismo"
            title="Padrões gerados a partir do símbolo"
            id="grafismo-title"
            intro="Os padrões da marca foram gerados a partir de uma parte isolada do símbolo."
          />
          <div className="case-trio">
            <CaseFigure
              src={thumb("grafismo-origem")}
              full={img("grafismo-origem")}
              alt="Símbolo da aranha e o recorte ampliado das patas usado nos padrões"
              caption="O recorte do símbolo"
            />
            <CaseFigure
              src={thumb("grafismo-padroes-1")}
              full={img("grafismo-padroes-1")}
              alt="Padrões de patas de aranha em verde sobre preto e preto sobre verde"
              caption="Padrões em verde"
            />
            <CaseFigure
              src={thumb("grafismo-padroes-2")}
              full={img("grafismo-padroes-2")}
              alt="Padrões de patas de aranha em petróleo e em bege sobre preto"
              caption="Padrões em petróleo e bege"
            />
          </div>
        </section>

        {/* ---------- Aplicações ---------- */}
        <section className="case-section" aria-labelledby="aplicacoes-title">
          <CaseSectionHead
            eyebrow="Aplicações"
            title="Peças impressas"
            id="aplicacoes-title"
            intro="Peças impressas para uma editora que também é gráfica: papelaria, brindes, ponto de venda e o próprio livro."
          />
          <ul className="case-screens">
            {printed.map((a) => (
              <li key={a.name}>
                <CaseFigure src={thumb(a.name)} full={img(a.name)} alt={`Aplicação da marca Mori: ${a.label}`} caption={a.label} />
              </li>
            ))}
          </ul>
        </section>

        <section className="case-section" aria-labelledby="digital-title">
          <CaseSectionHead
            eyebrow="Digital"
            title="Redes sociais e site"
            id="digital-title"
            intro="No digital, o tom de voz aproxima o leitor e explica os serviços da gráfica e da editora."
          />
          <ul className="case-screens">
            {digital.map((a) => (
              <li key={a.name}>
                <CaseFigure src={thumb(a.name)} full={img(a.name)} alt={`Aplicação da marca Mori: ${a.label}`} caption={a.label} />
              </li>
            ))}
          </ul>
        </section>

        <div className="case-section">
          <CaseFigure src={capa} alt="Palavra mori sobre a foto desfocada de uma mão segurando um livro" />
        </div>

        <nav className="case-end" aria-label="Navegação do estudo de caso">
          <p>Obrigada pela leitura.</p>
          <Link to="/" hash="projetos" className="cta">
            <ArrowLeft /> Voltar aos projetos
          </Link>
        </nav>
      </main>

      <SiteFooter />
      <BackToTop />
    </div>
  );
}
