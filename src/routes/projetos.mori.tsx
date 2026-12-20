import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { BackToTop } from "@/components/portfolio/back-to-top";
import { CaseEnd } from "@/components/portfolio/case-end";
import { CaseFigure } from "@/components/portfolio/case-figure";
import { CaseSectionHead } from "@/components/portfolio/case-section-head";
import { MobileMore } from "@/components/portfolio/mobile-more";
import { CaseBrief } from "@/components/portfolio/recruiter-summary";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { useProjects } from "@/data/projects";
import { useDocumentTitle, useT } from "@/lib/i18n";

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

/* Nomes dos arquivos das aplicações, na mesma ordem dos rótulos em copy.applications */
const printedFiles = [
  "app-cartoes",
  "app-envelope",
  "app-papelaria",
  "app-marcadores",
  "app-caixa",
  "app-adesivos",
  "app-ecobag",
  "app-ecobag-2",
  "app-livro",
  "app-expositor",
  "app-banner",
  "app-cartoes-2",
];
const digitalFiles = ["app-instagram", "site-home", "site-servicos"];

/* Textos do case nos dois idiomas: edite o bloco pt e o bloco en */
const copy = {
  pt: {
    docTitle: "Mori: identidade visual — Fernanda Santoro",
    back: "Projetos",
    eyebrow: "Projeto acadêmico · 2023 · Identidade visual · Branding",
    title: ["Editora Mori: ", "make the terror"],
    lead: "Branding de uma editora e gráfica independente que ajuda escritores em início de carreira a publicar seus livros de terror e suspense.",
    challengeLabel: "O desafio:",
    challenge: "uma marca tenebrosa e memorável que não afaste quem está publicando pela primeira vez.",
    coverAlt:
      "Papelaria da editora Mori: cartões, envelopes, papel timbrado, fita, crachá e marcadores em preto e verde",
    strategy: {
      eyebrow: "Estratégia de marca",
      title: "Propósito, valores e tom de voz",
      intro:
        "Propósito: facilitar processos para abrir caminho ao desconhecido. Na prática, abrir oportunidades para que escritores independentes divulguem seus projetos e se expressem como desejam.",
      servicesTitle: "O que a editora faz",
      services: [
        "Projetos gráficos e editoração",
        "Revisões ortográficas e gramaticais",
        "Arquivos de produção e impressão",
        "Encadernação e acabamentos",
      ],
      valuesTitle: "Valores",
      values: [
        { title: "Novo", text: "Para que se saiba o que deseja criar, é preciso conhecer profundamente o passado." },
        { title: "Criatividade", text: "Assimilação de referências e aplicação de conceitos." },
        { title: "Caos", text: "A desordem é uma matéria fértil para que novas coisas possam florescer." },
        { title: "Comunidade", text: "Pessoas são o centro de qualquer criação." },
      ],
      audienceTitle: "Público",
      audience:
        "Escritores de terror que querem levar seu trabalho a quem se interessa pelo gênero e leitores ávidos, que encontram um catálogo extenso com novas mídias de terror.",
      voiceTitle: "Tom de voz",
      voice: [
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
      ],
    },
    brandId: {
      intro: "Expressão que sintetiza a marca de forma inspiradora, também usada nas animações.",
      alt: "Animação da frase make the terror sendo escrita em verde sobre fundo petróleo",
    },
    research: {
      eyebrow: "Conceituação",
      title: "Painéis semânticos e matriz morfológica",
      intro:
        "Painéis semânticos definiram os dois climas da marca, e uma matriz morfológica posicionou a identidade entre atributos opostos.",
      darkAlt: "Moodboard Tenebroso: florestas, estrada com placa de horror, cobra, máscaras e tons de verde escuro",
      darkTitle: "Tenebroso",
      uneasyAlt:
        "Moodboard Inquietante: fotos em preto e branco de máquina de escrever, espiral, vultos e páginas antigas",
      uneasyTitle: "Inquietante",
      matrixAlt:
        "Matriz morfológica com escala de 1 a 5 entre Tenebrosa e Comum, Clássica e Moderna, Intrigante e Desinteressante, Memorável e Esquecível",
      matrixTitle: "Matriz morfológica",
      axes: [
        { left: "Tenebrosa", right: "Comum" },
        { left: "Clássica", right: "Moderna" },
        { left: "Intrigante", right: "Desinteressante" },
        { left: "Memorável", right: "Esquecível" },
      ],
      matrixNote: "Um questionário rápido, de 1 a 5, guiou a marca para o lado tenebroso, intrigante e memorável.",
    },
    logo: {
      eyebrow: "Logo e símbolo",
      title: "Quatro configurações da marca",
      intro: "Vertical, horizontal, logotipo isolado e isotipo isolado.",
      backgroundsAlt: "Símbolo da aranha sobre os fundos bege, verde, petróleo e preto da paleta",
      backgroundsCaption: "O símbolo sobre as cores da marca.",
      lockupsAlt: "Versões vertical e horizontal da marca editora mori",
      lockupsTitle: "Vertical e horizontal",
      isolatedAlt: "Logotipo mori isolado e isotipo da aranha isolado",
      isolatedTitle: "Logotipo e isotipo isolados",
    },
    colors: {
      eyebrow: "Cores",
      title: "Paleta principal e de apoio",
      intro: "Três cores principais e três de apoio, todas com referência Pantone para a impressão.",
      main: "Principais",
      support: "De apoio",
    },
    type: {
      eyebrow: "Tipografia",
      title: "Fonte principal e de apoio",
      mainAlt: "Amostra da fonte SchwarzKopf, gótica, com letras e números",
      mainCaption: "Identidade da marca: uso exclusivo para o logo, títulos e informações de destaque.",
      supportAlt: "Amostra da fonte EB Garamond com letras e números",
      supportCaption: "Tipografia de apoio: subtítulos descritivos e legendas.",
    },
    pattern: {
      eyebrow: "Grafismo",
      title: "Padrões gerados a partir do símbolo",
      intro: "Os padrões da marca foram gerados a partir de uma parte isolada do símbolo.",
      originAlt: "Símbolo da aranha e o recorte ampliado das patas usado nos padrões",
      originCaption: "O recorte do símbolo",
      greenAlt: "Padrões de patas de aranha em verde sobre preto e preto sobre verde",
      greenCaption: "Padrões em verde",
      tealAlt: "Padrões de patas de aranha em petróleo e em bege sobre preto",
      tealCaption: "Padrões em petróleo e bege",
    },
    applications: {
      eyebrow: "Aplicações",
      title: "Peças impressas",
      intro:
        "Peças impressas para uma editora que também é gráfica: papelaria, brindes, ponto de venda e o próprio livro.",
      more: "Ver mais peças",
      altPrefix: "Aplicação da marca Mori",
      printed: [
        "Cartões de visita",
        "Envelope",
        "Bloco e bottons",
        "Marcadores de página",
        "Caixa",
        "Adesivos",
        "Ecobag",
        "Ecobag, versão 2",
        "Livro",
        "Expositor e crachá",
        "Banner e cavalete",
        "Cartões, verso",
      ],
      digitalEyebrow: "Digital",
      digitalTitle: "Redes sociais e site",
      digitalIntro: "No digital, o tom de voz aproxima o leitor e explica os serviços da gráfica e da editora.",
      digital: ["Instagram", "Site · início", "Site · serviços"],
    },
    closingAlt: "Palavra mori sobre a foto desfocada de uma mão segurando um livro",
  },
  en: {
    docTitle: "Mori: visual identity — Fernanda Santoro",
    back: "Projects",
    eyebrow: "Academic project · 2023 · Visual identity · Branding",
    title: ["Mori Publishing: ", "make the terror"],
    lead: "Branding for an independent publisher and print shop that helps early-career authors publish their horror and thriller books.",
    challengeLabel: "The challenge:",
    challenge: "an eerie, memorable brand that doesn't scare away people publishing for the first time.",
    coverAlt:
      "Mori stationery: business cards, envelopes, letterhead, ribbon, badge and bookmarks in black and green",
    strategy: {
      eyebrow: "Brand strategy",
      title: "Purpose, values and tone of voice",
      intro:
        "Purpose: make processes easier to open the way to the unknown. In practice, creating opportunities for independent authors to share their projects and express themselves the way they want.",
      servicesTitle: "What the publisher does",
      services: [
        "Book design and typesetting",
        "Proofreading and copy editing",
        "Production and print-ready files",
        "Binding and finishing",
      ],
      valuesTitle: "Values",
      values: [
        { title: "New", text: "To know what you want to create, you need to know the past deeply." },
        { title: "Creativity", text: "Absorbing references and applying concepts." },
        { title: "Chaos", text: "Disorder is fertile ground for new things to bloom." },
        { title: "Community", text: "People are at the heart of every creation." },
      ],
      audienceTitle: "Audience",
      audience:
        "Horror authors who want to bring their work to people interested in the genre, and avid readers who find an extensive catalog of new horror media.",
      voiceTitle: "Tone of voice",
      voice: [
        {
          title: "Dark, but welcoming",
          traits: "Engaging · mysterious · curious",
          text: "Builds an emotional connection with readers, fostering a passion for literature and the exploration of the unexplored.",
        },
        {
          title: "Friendly, but not casual",
          traits: "Enthusiastic · informative · welcoming",
          text: "Young, approachable language that keeps a professional stance.",
        },
      ],
    },
    brandId: {
      intro: "A phrase that sums up the brand in an inspiring way, also used in the animations.",
      alt: "Animation of the phrase make the terror being written in green on a dark teal background",
    },
    research: {
      eyebrow: "Concept",
      title: "Mood boards and morphological matrix",
      intro:
        "Mood boards defined the brand's two moods, and a morphological matrix placed the identity between opposite attributes.",
      darkAlt: "Eerie mood board: forests, a road with a horror sign, a snake, masks and dark green tones",
      darkTitle: "Eerie",
      uneasyAlt:
        "Unsettling mood board: black and white photos of a typewriter, a spiral, shadowy figures and old pages",
      uneasyTitle: "Unsettling",
      matrixAlt:
        "Morphological matrix with a 1 to 5 scale between Eerie and Ordinary, Classic and Modern, Intriguing and Dull, Memorable and Forgettable",
      matrixTitle: "Morphological matrix",
      axes: [
        { left: "Eerie", right: "Ordinary" },
        { left: "Classic", right: "Modern" },
        { left: "Intriguing", right: "Dull" },
        { left: "Memorable", right: "Forgettable" },
      ],
      matrixNote: "A quick 1-to-5 questionnaire steered the brand toward the eerie, intriguing and memorable side.",
    },
    logo: {
      eyebrow: "Logo and symbol",
      title: "Four brand configurations",
      intro: "Vertical, horizontal, standalone wordmark and standalone symbol.",
      backgroundsAlt: "The spider symbol on the palette's beige, green, teal and black backgrounds",
      backgroundsCaption: "The symbol on the brand colors.",
      lockupsAlt: "Vertical and horizontal versions of the editora mori logo",
      lockupsTitle: "Vertical and horizontal",
      isolatedAlt: "Standalone mori wordmark and standalone spider symbol",
      isolatedTitle: "Standalone wordmark and symbol",
    },
    colors: {
      eyebrow: "Colors",
      title: "Main and supporting palette",
      intro: "Three main colors and three supporting ones, all with a Pantone reference for print.",
      main: "Main",
      support: "Supporting",
    },
    type: {
      eyebrow: "Typography",
      title: "Main and supporting typefaces",
      mainAlt: "Sample of the SchwarzKopf blackletter typeface, with letters and numbers",
      mainCaption: "Brand identity: used only for the logo, headings and highlighted information.",
      supportAlt: "Sample of the EB Garamond typeface with letters and numbers",
      supportCaption: "Supporting typeface: descriptive subtitles and captions.",
    },
    pattern: {
      eyebrow: "Graphic patterns",
      title: "Patterns generated from the symbol",
      intro: "The brand patterns were generated from an isolated part of the symbol.",
      originAlt: "The spider symbol and the enlarged crop of its legs used in the patterns",
      originCaption: "The symbol crop",
      greenAlt: "Spider leg patterns in green on black and black on green",
      greenCaption: "Patterns in green",
      tealAlt: "Spider leg patterns in teal and in beige on black",
      tealCaption: "Patterns in teal and beige",
    },
    applications: {
      eyebrow: "Applications",
      title: "Printed pieces",
      intro:
        "Printed pieces for a publisher that is also a print shop: stationery, merchandise, point of sale and the book itself.",
      more: "See more pieces",
      altPrefix: "Mori brand application",
      printed: [
        "Business cards",
        "Envelope",
        "Notepad and buttons",
        "Bookmarks",
        "Box",
        "Stickers",
        "Tote bag",
        "Tote bag, version 2",
        "Book",
        "Display stand and badge",
        "Banner and sidewalk sign",
        "Cards, back",
      ],
      digitalEyebrow: "Digital",
      digitalTitle: "Social media and website",
      digitalIntro:
        "In digital channels, the tone of voice brings readers closer and explains the print shop's and publisher's services.",
      digital: ["Instagram", "Website · home", "Website · services"],
    },
    closingAlt: "The word mori over a blurred photo of a hand holding a book",
  },
};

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

function MoriCase() {
  const t = useT(copy);
  const brief = useProjects().find((p) => p.id === "mori")?.brief;
  useDocumentTitle(t.docTitle);
  const s = t.strategy;
  const a = t.applications;

  return (
    <div className="portfolio-shell">
      <SiteHeader />

      <main className="case case--mori">
        {/* ---------- Abertura ---------- */}
        <section className="case-hero" aria-labelledby="case-title">
          <Link to="/" hash="projetos" className="case-back">
            <ArrowLeft /> {t.back}
          </Link>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 id="case-title">
            {t.title[0]}
            <span>{t.title[1]}</span>
          </h1>
          <p className="case-lead">{t.lead}</p>

          {brief && <CaseBrief brief={brief} />}

          <p className="case-challenge">
            <strong>{t.challengeLabel}</strong> {t.challenge}
          </p>
        </section>

        <div className="case-cover">
          <CaseFigure src={thumb("papelaria-geral")} full={img("papelaria-geral")} alt={t.coverAlt} />
        </div>

        {/* ---------- Estratégia ---------- */}
        <section className="case-section" aria-labelledby="estrategia-title">
          <CaseSectionHead eyebrow={s.eyebrow} title={s.title} id="estrategia-title" intro={s.intro} />

          <div className="case-split">
            <div>
              <h3 className="case-col-title">{s.servicesTitle}</h3>
              <ul className="mori-services">
                {s.services.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="case-col-title">{s.valuesTitle}</h3>
              <ul className="mori-values">
                {s.values.map((v) => (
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
              <h3 className="case-col-title">{s.audienceTitle}</h3>
              <p className="mori-text">{s.audience}</p>
            </div>
            <div>
              <h3 className="case-col-title">{s.voiceTitle}</h3>
              <dl className="case-defs">
                {s.voice.map((v) => (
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
          <CaseSectionHead eyebrow="Brand ID" title="make the terror" id="brandid-title" intro={t.brandId.intro} />
          <figure className="mori-motion">
            <img src={slogan} alt={t.brandId.alt} />
          </figure>
        </section>

        {/* ---------- Pesquisa visual ---------- */}
        <section className="case-section" aria-labelledby="pesquisa-title">
          <CaseSectionHead
            eyebrow={t.research.eyebrow}
            title={t.research.title}
            id="pesquisa-title"
            intro={t.research.intro}
          />
          <div className="case-pair">
            <CaseFigure
              src={thumb("moodboard-tenebroso")}
              full={img("moodboard-tenebroso")}
              alt={t.research.darkAlt}
              title={t.research.darkTitle}
            />
            <CaseFigure
              src={thumb("moodboard-inquietante")}
              full={img("moodboard-inquietante")}
              alt={t.research.uneasyAlt}
              title={t.research.uneasyTitle}
            />
          </div>

          <div className="case-split case-split--wide mori-matrix">
            <CaseFigure src={thumb("matriz")} full={img("matriz")} alt={t.research.matrixAlt} />
            <div>
              <h3 className="case-col-title">{t.research.matrixTitle}</h3>
              <ul className="mori-axes">
                {t.research.axes.map((m) => (
                  <li key={m.left}>
                    <strong>{m.left}</strong>
                    <span aria-hidden="true" />
                    <em>{m.right}</em>
                  </li>
                ))}
              </ul>
              <p className="mori-note">{t.research.matrixNote}</p>
            </div>
          </div>
        </section>

        {/* ---------- Logo ---------- */}
        <section className="case-section" aria-labelledby="logo-title">
          <CaseSectionHead eyebrow={t.logo.eyebrow} title={t.logo.title} id="logo-title" intro={t.logo.intro} />
          <CaseFigure
            src={thumb("marca-fundos")}
            full={img("marca-fundos")}
            alt={t.logo.backgroundsAlt}
            caption={t.logo.backgroundsCaption}
          />
          <div className="case-pair mori-gap">
            <CaseFigure
              src={thumb("marca-vertical-horizontal")}
              full={img("marca-vertical-horizontal")}
              alt={t.logo.lockupsAlt}
              title={t.logo.lockupsTitle}
            />
            <CaseFigure
              src={thumb("marca-isolados")}
              full={img("marca-isolados")}
              alt={t.logo.isolatedAlt}
              title={t.logo.isolatedTitle}
            />
          </div>
        </section>

        {/* ---------- Cores ---------- */}
        <section className="case-section" aria-labelledby="cores-title">
          <CaseSectionHead eyebrow={t.colors.eyebrow} title={t.colors.title} id="cores-title" intro={t.colors.intro} />
          <h3 className="case-col-title">{t.colors.main}</h3>
          <ul className="mori-swatches">
            {mainColors.map((c) => (
              <Swatch key={c.hex} color={c} />
            ))}
          </ul>
          <h3 className="case-col-title mori-gap">{t.colors.support}</h3>
          <ul className="mori-swatches">
            {supportColors.map((c) => (
              <Swatch key={c.hex} color={c} />
            ))}
          </ul>
        </section>

        {/* ---------- Tipografia ---------- */}
        <section className="case-section" aria-labelledby="tipografia-title">
          <CaseSectionHead eyebrow={t.type.eyebrow} title={t.type.title} id="tipografia-title" />
          <div className="case-pair">
            <CaseFigure
              src={thumb("tipo-schwarzkopf")}
              full={img("tipo-schwarzkopf")}
              alt={t.type.mainAlt}
              title="SchwarzKopf"
              caption={t.type.mainCaption}
            />
            <CaseFigure
              src={thumb("tipo-garamond")}
              full={img("tipo-garamond")}
              alt={t.type.supportAlt}
              title="EB Garamond"
              caption={t.type.supportCaption}
            />
          </div>
        </section>

        {/* ---------- Grafismo ---------- */}
        <section className="case-section" aria-labelledby="grafismo-title">
          <CaseSectionHead
            eyebrow={t.pattern.eyebrow}
            title={t.pattern.title}
            id="grafismo-title"
            intro={t.pattern.intro}
          />
          <div className="case-trio">
            <CaseFigure
              src={thumb("grafismo-origem")}
              full={img("grafismo-origem")}
              alt={t.pattern.originAlt}
              caption={t.pattern.originCaption}
            />
            <CaseFigure
              src={thumb("grafismo-padroes-1")}
              full={img("grafismo-padroes-1")}
              alt={t.pattern.greenAlt}
              caption={t.pattern.greenCaption}
            />
            <CaseFigure
              src={thumb("grafismo-padroes-2")}
              full={img("grafismo-padroes-2")}
              alt={t.pattern.tealAlt}
              caption={t.pattern.tealCaption}
            />
          </div>
        </section>

        {/* ---------- Aplicações ---------- */}
        <section className="case-section" aria-labelledby="aplicacoes-title">
          <CaseSectionHead eyebrow={a.eyebrow} title={a.title} id="aplicacoes-title" intro={a.intro} />
          <MobileMore className="case-screens" moreLabel={a.more}>
            {printedFiles.map((name, i) => (
              <li key={name}>
                <CaseFigure
                  src={thumb(name)}
                  full={img(name)}
                  alt={`${a.altPrefix}: ${a.printed[i]}`}
                  caption={a.printed[i]}
                />
              </li>
            ))}
          </MobileMore>
        </section>

        <section className="case-section" aria-labelledby="digital-title">
          <CaseSectionHead eyebrow={a.digitalEyebrow} title={a.digitalTitle} id="digital-title" intro={a.digitalIntro} />
          <ul className="case-screens">
            {digitalFiles.map((name, i) => (
              <li key={name}>
                <CaseFigure
                  src={thumb(name)}
                  full={img(name)}
                  alt={`${a.altPrefix}: ${a.digital[i]}`}
                  caption={a.digital[i]}
                />
              </li>
            ))}
          </ul>
        </section>

        <div className="case-section">
          <CaseFigure src={capa} alt={t.closingAlt} />
        </div>

        <CaseEnd id="mori" />
      </main>

      <SiteFooter />
      <BackToTop />
    </div>
  );
}
