import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { BackToTop } from "@/components/portfolio/back-to-top";
import { CaseEnd } from "@/components/portfolio/case-end";
import { CaseFigure } from "@/components/portfolio/case-figure";
import { CaseSectionHead } from "@/components/portfolio/case-section-head";
import { CaseBrief } from "@/components/portfolio/recruiter-summary";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { useProjects } from "@/data/projects";
import { useDocumentTitle, useT } from "@/lib/i18n";

import capa from "@/assets/cases/cupons/capa.webp";
import cartao from "@/assets/cases/cupons/cartao.webp";
import erros from "@/assets/cases/cupons/erros.webp";
import etapas from "@/assets/cases/cupons/etapas.webp";
import jornada from "@/assets/cases/cupons/jornada.webp";

export const Route = createFileRoute("/projetos/cupons")({
  head: () => ({
    meta: [
      { title: "Cupons B2B: do comercial ao carrinho — Fernanda Santoro" },
      {
        name: "description",
        content:
          "Estudo de caso: funcionalidade de cupons B2B para distribuidores e farmácias, desenhada de ponta a ponta na web e no app e lançada.",
      },
    ],
  }),
  component: CuponsCase,
});

type Note = { title: string; text: string };

/* Textos do case nos dois idiomas: edite o bloco pt e o bloco en */
const copy = {
  pt: {
    docTitle: "Cupons B2B: do comercial ao carrinho — Fernanda Santoro",
    back: "Projetos",
    eyebrow: "Projeto real · Estágio · 2021 · Product Design · UX/UI · Web e app",
    title: ["Cupons B2B: ", "um cupom, dois perfis"],
    lead: "Desenhei do zero uma funcionalidade de cupons para um e-commerce B2B: o distribuidor cria campanhas com regras de atacado, e o cliente precisa entender e usar o cupom sozinho.",
    ndaLabel: "Sobre a confidencialidade:",
    nda: "este projeto está sob acordo de confidencialidade. As imagens são ilustrações criadas para este case, sem telas, identidade visual, dados ou regras do produto real.",
    coverAlt:
      "Ilustração: à esquerda, a tela do perfil comercial configurando as regras de uma campanha; à direita, um celular do perfil cliente com o cupom aplicado no carrinho",
    challenge: {
      eyebrow: "O desafio",
      title: "O mesmo cupom, duas pessoas com necessidades opostas",
      intro:
        "A plataforma ainda não tinha cupons. Cada regra criada pelo comercial precisava chegar ao cliente de um jeito que ele entendesse e conseguisse cumprir.",
      salesTitle: "Perfil comercial · distribuidor",
      customerTitle: "Perfil cliente · farmácia",
      sales: [
        { title: "Controle das regras", text: "Valor mínimo, itens, produtos obrigatórios, período e quem pode usar." },
        { title: "Campanha sem erro", text: "Nada pode ir ao ar configurado pela metade." },
        { title: "Termos de atacado", text: "Conceitos como mix e cumulativo nem sempre são óbvios." },
      ] as Note[],
      customer: [
        { title: "Entender rápido", text: "Saber em segundos se o cupom vale a pena." },
        { title: "Usar sem ajuda", text: "Aplicar no carrinho sem ligar para o vendedor." },
        { title: "Saber o que falta", text: "Quando não dá certo, entender por quê e como resolver." },
      ] as Note[],
    },
    journey: {
      eyebrow: "Jornada",
      title: "Dois perfis, uma jornada em quatro momentos",
      intro:
        "O comercial usa a web, e o cliente, a web e o app. As etapas foram desenhadas lado a lado para que cada decisão de um perfil tivesse resposta no outro.",
      alt: "Jornada ilustrada em quatro momentos. Comercial, na web: criar campanha, configurar regras, escolher produtos, revisar e iniciar. Cliente, na web e no app: descobrir cupons, aplicar no carrinho, ver o que falta, concluir com desconto",
      figTitle: "Jornada simplificada nos dois perfis",
      caption: "Telas esquemáticas, sem o layout real do produto.",
    },
    translation: {
      eyebrow: "Do parâmetro ao carrinho",
      title: "O comercial pensa em regras; o cliente, no carrinho",
      label: "Comercial configura",
      items: [
        {
          before: "Valor mínimo do pedido",
          title: "Uma frase do que falta",
          text: "A condição aparece como compra: “pedido a partir de R$ X”.",
        },
        {
          before: "Itens obrigatórios",
          title: "O nome do item que falta",
          text: "O erro diz o que adicionar ao carrinho, não só que a regra falhou.",
        },
        {
          before: "Prazo da campanha",
          title: "Urgência visível",
          text: "Tempo restante em texto e em barra, sem conta para fazer.",
        },
      ],
    },
    sales: {
      eyebrow: "Perfil comercial",
      title: "Criar uma campanha sem errar nas regras",
      alt: "Ilustração: modal Criar cupom com três campos e, em seguida, a configuração das regras em abas, com uma dica explicando o valor mínimo do pedido",
      figTitle: "Duas etapas e ajuda no ponto certo",
      caption:
        "Começa pelo essencial e configura as regras depois, com uma explicação em cada termo de atacado. A campanha fica em rascunho até ser iniciada.",
    },
    customer: {
      eyebrow: "Perfil cliente",
      title: "Entender e usar sem pedir ajuda",
      cardAlt: "Ilustração: anatomia do cartão de cupom com benefício, condições, código e validade numerados",
      cardTitle: "Cupom em linguagem de compra",
      cardCaption:
        "Benefício primeiro, condições como lista do que comprar, código pronto para usar e validade visível. O modelo vem dos apps de delivery.",
      errorsAlt:
        "Ilustração: à esquerda, um erro que impede o uso, sozinho; à direita, uma lista com tudo o que falta para usar o cupom",
      errorsTitle: "Tudo o que falta, de uma vez",
      errorsCaption:
        "Erros que impedem o uso aparecem sozinhos. Erros de regra se acumulam numa lista, e cada um diz o que fazer.",
    },
    process: {
      eyebrow: "Processo",
      title: "Das regras recebidas ao handoff",
      items: [
        {
          title: "Entender as regras",
          text: "Recebi as regras de negócio definidas e mapeei as combinações de tipo de cupom e benefício, com os casos de borda.",
        },
        {
          title: "Buscar referências",
          text: "Analisei como iFood e outros apps de delivery apresentam cupons, um padrão que o cliente já conhece do celular.",
        },
        {
          title: "Desenhar os dois perfis",
          text: "Fluxos do comercial na web e do cliente na web e no app, pensados juntos.",
        },
        { title: "Cobrir os estados", text: "Vazio, sucesso, erro e brinde fizeram parte do escopo desde o início." },
        {
          title: "Validar e especificar",
          text: "Revisão com a PM e handoff com o comportamento de cada componente documentado.",
        },
      ] as Note[],
    },
    learnings: {
      eyebrow: "Aprendizados",
      title: "O que levo deste projeto",
      items: [
        {
          title: "Regra de negócio é conteúdo de interface",
          text: "O trabalho maior foi decidir como cada regra seria dita para cada perfil.",
        },
        {
          title: "Estado também é escopo",
          text: "Erros e telas vazias pensados junto com o fluxo principal evitam remendos no desenvolvimento.",
        },
        {
          title: "Especificar comportamento, não só tela",
          text: "Documentar quando um botão fica desativado ou que erro aparece primeiro poupa perguntas da engenharia.",
        },
      ] as Note[],
    },
  },
  en: {
    docTitle: "B2B Coupons: from sales to cart — Fernanda Santoro",
    back: "Projects",
    eyebrow: "Real project · Internship · 2021 · Product Design · UX/UI · Web and app",
    title: ["B2B Coupons: ", "one coupon, two profiles"],
    lead: "I designed a coupon feature from scratch for a B2B e-commerce: distributors create campaigns with wholesale rules, and customers need to understand and use the coupon on their own.",
    ndaLabel: "About confidentiality:",
    nda: "this project is under a non-disclosure agreement. The images are illustrations made for this case, with no screens, visual identity, data or rules from the real product.",
    coverAlt:
      "Illustration: on the left, the sales profile screen setting up a campaign's rules; on the right, a phone from the customer profile with the coupon applied in the cart",
    challenge: {
      eyebrow: "The challenge",
      title: "The same coupon, two people with opposite needs",
      intro:
        "The platform had no coupons yet. Every rule created by the sales team had to reach the customer in a way they could understand and meet.",
      salesTitle: "Sales profile · distributor",
      customerTitle: "Customer profile · pharmacy",
      sales: [
        { title: "Control over rules", text: "Minimum order, items, required products, period and who can use it." },
        { title: "Error-free campaigns", text: "Nothing can go live half-configured." },
        { title: "Wholesale terms", text: "Concepts like product mix and stacking aren't always obvious." },
      ] as Note[],
      customer: [
        { title: "Understand fast", text: "Know in seconds whether the coupon is worth it." },
        { title: "Use it without help", text: "Apply it in the cart without calling the sales rep." },
        { title: "Know what's missing", text: "When it doesn't work, understand why and how to fix it." },
      ] as Note[],
    },
    journey: {
      eyebrow: "Journey",
      title: "Two profiles, one journey in four moments",
      intro:
        "The sales team uses the web, and the customer uses both web and app. The steps were designed side by side so that every decision in one profile had an answer in the other.",
      alt: "Illustrated journey in four moments. Sales, on the web: create campaign, set rules, choose products, review and launch. Customer, on web and app: discover coupons, apply in the cart, see what's missing, check out with the discount",
      figTitle: "Simplified journey for both profiles",
      caption: "Schematic screens, without the product's real layout.",
    },
    translation: {
      eyebrow: "From parameter to cart",
      title: "Sales thinks in rules; the customer, in the cart",
      label: "Sales sets up",
      items: [
        {
          before: "Minimum order value",
          title: "One sentence about what's missing",
          text: "The condition reads like shopping: “orders from R$ X”.",
        },
        {
          before: "Required items",
          title: "The name of the missing item",
          text: "The error says what to add to the cart, not just that the rule failed.",
        },
        {
          before: "Campaign deadline",
          title: "Visible urgency",
          text: "Time left shown as text and as a bar, with no math to do.",
        },
      ],
    },
    sales: {
      eyebrow: "Sales profile",
      title: "Create a campaign without getting the rules wrong",
      alt: "Illustration: a Create coupon modal with three fields, followed by the rules setup in tabs, with a tooltip explaining the minimum order value",
      figTitle: "Two steps and help at the right moment",
      caption:
        "It starts with the essentials and sets the rules afterwards, with an explanation for each wholesale term. The campaign stays as a draft until it's launched.",
    },
    customer: {
      eyebrow: "Customer profile",
      title: "Understand and use it without asking for help",
      cardAlt: "Illustration: anatomy of the coupon card with benefit, conditions, code and expiry numbered",
      cardTitle: "A coupon in shopping language",
      cardCaption:
        "Benefit first, conditions as a list of what to buy, a code ready to use and a visible expiry. The model comes from food delivery apps.",
      errorsAlt:
        "Illustration: on the left, a blocking error shown on its own; on the right, a list of everything missing to use the coupon",
      errorsTitle: "Everything that's missing, at once",
      errorsCaption:
        "Errors that block use appear on their own. Rule errors stack up in a list, and each one says what to do.",
    },
    process: {
      eyebrow: "Process",
      title: "From the rules I received to handoff",
      items: [
        {
          title: "Understand the rules",
          text: "I received the defined business rules and mapped the combinations of coupon type and benefit, including edge cases.",
        },
        {
          title: "Look for references",
          text: "I analyzed how iFood and other food delivery apps present coupons, a pattern customers already know from their phones.",
        },
        {
          title: "Design both profiles",
          text: "Sales flows on the web and customer flows on web and app, designed together.",
        },
        { title: "Cover the states", text: "Empty, success, error and free-gift states were in scope from the start." },
        {
          title: "Validate and specify",
          text: "Review with the PM and a handoff documenting the behavior of each component.",
        },
      ] as Note[],
    },
    learnings: {
      eyebrow: "Learnings",
      title: "What I take from this project",
      items: [
        {
          title: "Business rules are interface content",
          text: "The biggest part of the work was deciding how each rule would be worded for each profile.",
        },
        {
          title: "States are scope too",
          text: "Designing errors and empty screens together with the main flow avoids patches during development.",
        },
        {
          title: "Specify behavior, not just screens",
          text: "Documenting when a button is disabled or which error shows first saves Engineering a lot of questions.",
        },
      ] as Note[],
    },
  },
};

function Notes({ items }: { items: Note[] }) {
  return (
    <ol className="case-notes">
      {items.map((n) => (
        <li key={n.title}>
          <h3>{n.title}</h3>
          <p>{n.text}</p>
        </li>
      ))}
    </ol>
  );
}

function CuponsCase() {
  const t = useT(copy);
  const brief = useProjects().find((p) => p.id === "cupons")?.brief;
  useDocumentTitle(t.docTitle);

  return (
    <div className="portfolio-shell">
      <SiteHeader />

      <main className="case">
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
            <strong>{t.ndaLabel}</strong> {t.nda}
          </p>
        </section>

        <div className="case-cover">
          <CaseFigure src={capa} alt={t.coverAlt} />
        </div>

        {/* ---------- Desafio ---------- */}
        <section className="case-section" aria-labelledby="desafio-title">
          <CaseSectionHead
            eyebrow={t.challenge.eyebrow}
            title={t.challenge.title}
            id="desafio-title"
            intro={t.challenge.intro}
          />
          <div className="case-learn">
            <div>
              <h3 className="case-col-title">{t.challenge.salesTitle}</h3>
              <Notes items={t.challenge.sales} />
            </div>
            <div>
              <h3 className="case-col-title">{t.challenge.customerTitle}</h3>
              <Notes items={t.challenge.customer} />
            </div>
          </div>
        </section>

        {/* ---------- Jornada ---------- */}
        <section className="case-section" aria-labelledby="jornada-title">
          <CaseSectionHead
            eyebrow={t.journey.eyebrow}
            title={t.journey.title}
            id="jornada-title"
            intro={t.journey.intro}
          />
          <CaseFigure src={jornada} alt={t.journey.alt} title={t.journey.figTitle} caption={t.journey.caption} />
        </section>

        {/* ---------- Do parâmetro ao carrinho ---------- */}
        <section className="case-section" aria-labelledby="traducao-title">
          <CaseSectionHead eyebrow={t.translation.eyebrow} title={t.translation.title} id="traducao-title" />
          <ol className="case-decisions">
            {t.translation.items.map((d, i) => (
              <li key={d.before}>
                <p className="decision-before" style={{ textDecoration: "none", color: "var(--ink)" }}>
                  <span>{t.translation.label}</span>
                  {d.before}
                </p>
                <ArrowRight className="decision-arrow" aria-hidden="true" />
                <div className="decision-after">
                  <span className="decision-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Perfil comercial ---------- */}
        <section className="case-section" aria-labelledby="comercial-title">
          <CaseSectionHead eyebrow={t.sales.eyebrow} title={t.sales.title} id="comercial-title" />
          <CaseFigure src={etapas} alt={t.sales.alt} title={t.sales.figTitle} caption={t.sales.caption} />
        </section>

        {/* ---------- Perfil cliente ---------- */}
        <section className="case-section" aria-labelledby="cliente-title">
          <CaseSectionHead eyebrow={t.customer.eyebrow} title={t.customer.title} id="cliente-title" />
          <CaseFigure
            src={cartao}
            alt={t.customer.cardAlt}
            title={t.customer.cardTitle}
            caption={t.customer.cardCaption}
          />
          <div style={{ marginTop: "3rem" }}>
            <CaseFigure
              src={erros}
              alt={t.customer.errorsAlt}
              title={t.customer.errorsTitle}
              caption={t.customer.errorsCaption}
            />
          </div>
        </section>

        {/* ---------- Processo ---------- */}
        <section className="case-section" aria-labelledby="processo-title">
          <CaseSectionHead eyebrow={t.process.eyebrow} title={t.process.title} id="processo-title" />
          <Notes items={t.process.items} />
        </section>

        {/* ---------- Aprendizados ---------- */}
        <section className="case-section" aria-labelledby="aprendi-title">
          <CaseSectionHead eyebrow={t.learnings.eyebrow} title={t.learnings.title} id="aprendi-title" />
          <Notes items={t.learnings.items} />
        </section>

        <CaseEnd id="cupons" />
      </main>

      <SiteFooter />
      <BackToTop />
    </div>
  );
}
