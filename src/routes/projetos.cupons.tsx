import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { BackToTop } from "@/components/portfolio/back-to-top";
import { CaseEnd } from "@/components/portfolio/case-end";
import { CaseFigure } from "@/components/portfolio/case-figure";
import { CaseSectionHead } from "@/components/portfolio/case-section-head";
import { CaseBrief } from "@/components/portfolio/recruiter-summary";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { projects } from "@/data/projects";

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

const comercial: Note[] = [
  { title: "Controle das regras", text: "Valor mínimo, itens, produtos obrigatórios, período e quem pode usar." },
  { title: "Campanha sem erro", text: "Nada pode ir ao ar configurado pela metade." },
  { title: "Termos de atacado", text: "Conceitos como mix e cumulativo nem sempre são óbvios." },
];

const cliente: Note[] = [
  { title: "Entender rápido", text: "Saber em segundos se o cupom vale a pena." },
  { title: "Usar sem ajuda", text: "Aplicar no carrinho sem ligar para o vendedor." },
  { title: "Saber o que falta", text: "Quando não dá certo, entender por quê e como resolver." },
];

const translations = [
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
];

const process: Note[] = [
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
];

const learnings: Note[] = [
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
];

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

const brief = projects.find((p) => p.id === "cupons")?.brief;

function CuponsCase() {
  return (
    <div className="portfolio-shell">
      <SiteHeader />

      <main className="case">
        {/* ---------- Abertura ---------- */}
        <section className="case-hero" aria-labelledby="case-title">
          <Link to="/" hash="projetos" className="case-back">
            <ArrowLeft /> Projetos
          </Link>
          <p className="eyebrow">Projeto real · Estágio · 2021 · Product Design · UX/UI · Web e app</p>
          <h1 id="case-title">
            Cupons B2B: <span>um cupom, dois perfis</span>
          </h1>
          <p className="case-lead">
            Desenhei do zero uma funcionalidade de cupons para um e-commerce B2B: o distribuidor cria campanhas com
            regras de atacado, e o cliente precisa entender e usar o cupom sozinho.
          </p>

          {brief && <CaseBrief brief={brief} />}

          <p className="case-challenge">
            <strong>Sobre a confidencialidade:</strong> este projeto está sob acordo de confidencialidade. As imagens
            são ilustrações criadas para este case, sem telas, identidade visual, dados ou regras do produto real.
          </p>
        </section>

        <div className="case-cover">
          <CaseFigure
            src={capa}
            alt="Ilustração: à esquerda, a tela do perfil comercial configurando as regras de uma campanha; à direita, um celular do perfil cliente com o cupom aplicado no carrinho"
          />
        </div>

        {/* ---------- Desafio ---------- */}
        <section className="case-section" aria-labelledby="desafio-title">
          <CaseSectionHead
            eyebrow="O desafio"
            title="O mesmo cupom, duas pessoas com necessidades opostas"
            id="desafio-title"
            intro="A plataforma ainda não tinha cupons. Cada regra criada pelo comercial precisava chegar ao cliente de um jeito que ele entendesse e conseguisse cumprir."
          />
          <div className="case-learn">
            <div>
              <h3 className="case-col-title">Perfil comercial · distribuidor</h3>
              <Notes items={comercial} />
            </div>
            <div>
              <h3 className="case-col-title">Perfil cliente · farmácia</h3>
              <Notes items={cliente} />
            </div>
          </div>
        </section>

        {/* ---------- Jornada ---------- */}
        <section className="case-section" aria-labelledby="jornada-title">
          <CaseSectionHead
            eyebrow="Jornada"
            title="Dois perfis, uma jornada em quatro momentos"
            id="jornada-title"
            intro="O comercial usa a web, e o cliente, a web e o app. As etapas foram desenhadas lado a lado para que cada decisão de um perfil tivesse resposta no outro."
          />
          <CaseFigure
            src={jornada}
            alt="Jornada ilustrada em quatro momentos. Comercial, na web: criar campanha, configurar regras, escolher produtos, revisar e iniciar. Cliente, na web e no app: descobrir cupons, aplicar no carrinho, ver o que falta, concluir com desconto"
            title="Jornada simplificada nos dois perfis"
            caption="Telas esquemáticas, sem o layout real do produto."
          />
        </section>

        {/* ---------- Do parâmetro ao carrinho ---------- */}
        <section className="case-section" aria-labelledby="traducao-title">
          <CaseSectionHead
            eyebrow="Do parâmetro ao carrinho"
            title="O comercial pensa em regras; o cliente, no carrinho"
            id="traducao-title"
          />
          <ol className="case-decisions">
            {translations.map((d, i) => (
              <li key={d.before}>
                <p className="decision-before" style={{ textDecoration: "none", color: "var(--ink)" }}>
                  <span>Comercial configura</span>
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
          <CaseSectionHead
            eyebrow="Perfil comercial"
            title="Criar uma campanha sem errar nas regras"
            id="comercial-title"
          />
          <CaseFigure
            src={etapas}
            alt="Ilustração: modal Criar cupom com três campos e, em seguida, a configuração das regras em abas, com uma dica explicando o valor mínimo do pedido"
            title="Duas etapas e ajuda no ponto certo"
            caption="Começa pelo essencial e configura as regras depois, com uma explicação em cada termo de atacado. A campanha fica em rascunho até ser iniciada."
          />
        </section>

        {/* ---------- Perfil cliente ---------- */}
        <section className="case-section" aria-labelledby="cliente-title">
          <CaseSectionHead eyebrow="Perfil cliente" title="Entender e usar sem pedir ajuda" id="cliente-title" />
          <CaseFigure
            src={cartao}
            alt="Ilustração: anatomia do cartão de cupom com benefício, condições, código e validade numerados"
            title="Cupom em linguagem de compra"
            caption="Benefício primeiro, condições como lista do que comprar, código pronto para usar e validade visível. O modelo vem dos apps de delivery."
          />
          <div style={{ marginTop: "3rem" }}>
            <CaseFigure
              src={erros}
              alt="Ilustração: à esquerda, um erro que impede o uso, sozinho; à direita, uma lista com tudo o que falta para usar o cupom"
              title="Tudo o que falta, de uma vez"
              caption="Erros que impedem o uso aparecem sozinhos. Erros de regra se acumulam numa lista, e cada um diz o que fazer."
            />
          </div>
        </section>

        {/* ---------- Processo ---------- */}
        <section className="case-section" aria-labelledby="processo-title">
          <CaseSectionHead eyebrow="Processo" title="Das regras recebidas ao handoff" id="processo-title" />
          <Notes items={process} />
        </section>

        {/* ---------- Aprendizados ---------- */}
        <section className="case-section" aria-labelledby="aprendi-title">
          <CaseSectionHead eyebrow="Aprendizados" title="O que levo deste projeto" id="aprendi-title" />
          <Notes items={learnings} />
        </section>

        <CaseEnd id="cupons" />
      </main>

      <SiteFooter />
      <BackToTop />
    </div>
  );
}
