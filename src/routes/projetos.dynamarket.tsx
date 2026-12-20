import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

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

import analisar from "@/assets/cases/dynamarket/analisar.webp";
import analisarThumb from "@/assets/cases/dynamarket/analisar-thumb.webp";
import delegado from "@/assets/cases/dynamarket/delegado.webp";
import descarte from "@/assets/cases/dynamarket/descarte.webp";
import executar from "@/assets/cases/dynamarket/executar.webp";
import executarThumb from "@/assets/cases/dynamarket/executar-thumb.webp";
import graficoAlertas from "@/assets/cases/dynamarket/grafico-alertas.webp";
import graficoTarefas from "@/assets/cases/dynamarket/grafico-tarefas.webp";
import lote from "@/assets/cases/dynamarket/lote.webp";
import painelLateral from "@/assets/cases/dynamarket/painel-lateral.webp";
import painelLateralThumb from "@/assets/cases/dynamarket/painel-lateral-thumb.webp";
import setor from "@/assets/cases/dynamarket/setor.webp";
import setorThumb from "@/assets/cases/dynamarket/setor-thumb.webp";
import unidades from "@/assets/cases/dynamarket/unidades.webp";
import unidadesThumb from "@/assets/cases/dynamarket/unidades-thumb.webp";
import validar from "@/assets/cases/dynamarket/validar.webp";
import validarThumb from "@/assets/cases/dynamarket/validar-thumb.webp";
import visaoGeral from "@/assets/cases/dynamarket/visao-geral.webp";

export const Route = createFileRoute("/projetos/dynamarket")({
  head: () => ({
    meta: [
      { title: "DynaMarket: gôndolas com IA — Fernanda Santoro" },
      {
        name: "description",
        content:
          "Estudo de caso: dashboard que ajuda gestores de supermercado a decidir, delegar correções e acompanhar a operação com auxílio de IA.",
      },
    ],
  }),
  component: DynaMarketCase,
});

/* Imagens das telas principais, na mesma ordem dos rótulos em copy.screens.labels */
const screenImages = [
  { src: executarThumb, full: executar },
  { src: validarThumb, full: validar },
  { src: analisarThumb, full: analisar },
  { src: unidadesThumb, full: unidades },
  { src: setorThumb, full: setor },
  { src: painelLateralThumb, full: painelLateral },
];

type Note = { title: string; text: string };
type Def = { term: string; text: string };

/* Textos do case nos dois idiomas: edite o bloco pt e o bloco en */
const copy = {
  pt: {
    docTitle: "DynaMarket: gôndolas com IA — Fernanda Santoro",
    back: "Projetos",
    eyebrow: "Projeto conceitual · Product Design · UX/UI · Web",
    title: ["DynaMarket: ", "gôndolas com IA"],
    lead: "Dashboard que ajuda gestores de supermercado a decidir, delegar correções e acompanhar a operação com auxílio de IA.",
    challengeLabel: "O desafio:",
    challenge: "colocar as decisões do gestor a poucos cliques, sem esconder os dados que ele precisa para investigar.",
    coverAlt: "Tela Pendências na visão Executar, com KPIs, fila de alertas e o alerta aberto ao lado",
    screens: {
      eyebrow: "Visão geral",
      title: "As telas principais em um olhar",
      more: "Ver mais telas",
      screen: "Tela",
      labels: [
        "Pendências · Executar",
        "Validar correção",
        "Pendências · Analisar",
        "Minhas unidades",
        "Setor",
        "Tarefa em painel lateral",
      ],
    },
    decisions: {
      eyebrow: "Das decisões ao fluxo",
      title: "Cada etapa do improviso virou uma decisão",
      before: "Antes",
      items: [
        {
          before: "Olha foto por foto, sem saber o que é urgente",
          title: "Maior prioridade primeiro",
          text: "A tela inicial ordena unidades e setores.",
        },
        {
          before: "Decide no olho, foto por foto",
          title: "A IA sugere, o gestor decide",
          text: "A IA pré-analisa; o gestor confirma ou descarta.",
        },
        {
          before: "Cobra o repositor por mensagem",
          title: "Tarefa com contexto",
          text: "Motivo, prazo, foto e responsável, no app ou WhatsApp.",
        },
        {
          before: "Não sabe se a gôndola foi corrigida",
          title: "Só fecha com validação",
          text: "A IA compara antes e depois e o gestor aprova.",
        },
        {
          before: "Monta o relatório na mão",
          title: "Relatório facilitado",
          text: "A IA monta o rascunho e o gestor revisa e envia.",
        },
      ],
    },
    execute: {
      eyebrow: "Central de pendências · Executar",
      title: "Tudo o que precisa de decisão, em uma tela",
      notes: [
        { title: "Duas visões", text: "Executar para decidir agora; Analisar para acompanhar o período." },
        { title: "KPIs clicáveis", text: "Alertas, correções, atrasadas e cobertura de fotos abrem a fila filtrada." },
        { title: "Todas as unidades", text: "O gestor não precisa entrar em cada loja para saber o que fazer." },
      ] as Note[],
      alt: "Pendências · Executar com o alerta delegado e o próximo alerta aberto",
    },
    validate: {
      eyebrow: "Central de pendências · Decidir e validar",
      title: "Decidir e validar sem trocar de página",
      queueAlt: "Fila de alertas agrupada por urgência, com foto, leitura da IA e estoque ao lado",
      queueTitle: "Fila por urgência, evidência ao lado",
      queueCaption: "Agrupada por gravidade e prazo, com foto, leitura da IA e estoque no mesmo painel da decisão.",
      validateAlt: "Correção para validar com as fotos de antes e depois lado a lado",
      validateTitle: "Antes e depois para fechar o ciclo",
      validateCaption: "As duas fotos lado a lado. A IA ajuda, o gestor aprova ou devolve com comentário.",
    },
    edge: {
      eyebrow: "Central de pendências · Casos de borda",
      title: "Menos cliques e uma IA que aprende",
      bulkAlt: "Três alertas selecionados com o resumo da seleção e as ações delegar ou descartar",
      bulkTitle: "Ações em lote",
      bulkCaption: "Alertas parecidos são delegados ou descartados de uma vez, com um resumo do que foi selecionado.",
      dismissAlt: "Modal perguntando por que o alerta não é um problema, com opções de motivo",
      dismissTitle: "Descarte com motivo",
      dismissCaption:
        "Ao descartar, o gestor escolhe um motivo. Isso alimenta a métrica de precisão da IA na aba Analisar.",
    },
    analyze: {
      eyebrow: "Central de pendências · Analisar",
      title: "Métricas que dizem se a operação melhora",
      alt: "Aba Analisar com KPIs, alertas abertos e resolvidos, precisão da IA e ranking de setores",
      defs: [
        { term: "Comparação", text: "Todo KPI mostra a variação ou a meta." },
        { term: "Abertos x resolvidos", text: "Mostra se a fila está crescendo." },
        { term: "Precisão da IA", text: "Taxa e motivos de descarte." },
        { term: "Ranking", text: "Leva direto à página do setor." },
      ] as Def[],
    },
    stores: {
      eyebrow: "Minhas unidades",
      title: "Todas as lojas em uma tela",
      notes: [
        { title: "Busca global", text: "Produto, código ou setor em todas as unidades." },
        { title: "KPIs que levam à ação", text: "Cada número abre a lista já filtrada." },
        { title: "Dado atualizado", text: "Horário da última leitura e cobertura de fotos sempre à vista." },
      ] as Note[],
      alt: "Tela Minhas unidades com busca global, KPIs, tabela de unidades e gráficos",
    },
    hierarchy: {
      eyebrow: "Hierarquia e navegação",
      title: "Investigar sem depender do Voltar",
      storeAlt: "Visão geral de uma unidade com breadcrumb e setores ordenados por urgência",
      storeTitle: "Unidade",
      storeCaption: "Breadcrumb clicável e setores do mais urgente ao normal, com busca e filtro.",
      sectionAlt: "Página do setor Limpeza e utilidades com filtros, produtos e fotos das gôndolas",
      sectionTitle: "Setor",
      sectionCaption: "Os filtros de unidade e setor também trocam de tela, na mesma ordem em todas as páginas.",
      panelAlt: "Tarefa aberta em painel lateral sobre a página do setor",
      panelTitle: "Detalhe em painel lateral",
      panelCaption: "Tarefas e registros abrem ao lado, sem perder a lista. Dá para ir ao anterior e ao próximo.",
    },
    data: {
      eyebrow: "Visualização de dados",
      title: "Um gráfico que responde mais perguntas",
      alertsAlt: "Gráfico de barras empilhadas de alertas por mês e tipo",
      alertsTitle: "Alertas no período",
      alertsCaption: "Urgentes e atenção no mesmo gráfico, empilhado por tipo de alerta e com controles próprios.",
      tasksAlt: "Gráfico de tarefas concluídas por setor, com resumo antes das barras",
      tasksTitle: "Tarefas dos repositores",
      tasksCaption: "Troca de métrica, agrupamento por setor ou responsável e um resumo antes das barras.",
    },
    color: {
      eyebrow: "Design system · Cor",
      title: "O vermelho da marca não é o vermelho do erro",
      brand: "Marca",
      brandText: "Logo, item ativo, foco e ação principal. Ícones e ações secundárias ficam em neutro.",
      error: "Erro: carmim",
      errorText: "Mais escuro e rosado, com 8,02:1 de contraste. Status sempre com ícone, texto e cor.",
    },
    ds: {
      eyebrow: "Design system · Estrutura",
      title: "Tokens e componentes para escalar o protótipo",
      stats: [
        {
          n: "39",
          label: "tokens semânticos",
          text: "Texto, superfície, borda, ação, status e gráfico, ligados às primitivas.",
        },
        {
          n: "12",
          label: "componentes de tela",
          text: "Menu lateral, filtro, busca, breadcrumb, abas, item da fila e outros.",
        },
        { n: "15", label: "componentes de card", text: "Usados em 75 lugares; o título do card sozinho está em 70." },
        { n: "0", label: "cores soltas em texto", text: "Todos os textos usam tokens e estilos tipográficos do DS." },
      ],
    },
    learn: {
      eyebrow: "Aprendizados e próximos passos",
      title: "O que levo e o que validaria a seguir",
      learnedTitle: "O que aprendi",
      learned: [
        {
          title: "Dashboard não é vitrine",
          text: "Um painel operacional começa pelo que exige ação agora, não pelo histórico.",
        },
        {
          title: "Cor é decisão de sistema",
          text: "Separar marca de status resolveu um conflito que nenhum ajuste de tela resolveria.",
        },
        {
          title: "Hipótese também é entrega",
          text: "Sem usuários reais, deixar claro o que falta validar torna o case mais honesto.",
        },
      ] as Note[],
      hypothesesTitle: "Hipóteses para testar",
      hypotheses: [
        {
          id: "H1",
          title: "O gestor começa o dia pelo que é urgente",
          how: "teste com 5 pessoas; 4 de 5 concluem pela Central",
        },
        { id: "H2", title: "Antes e depois dão segurança para validar", how: "mesmo teste; 4 de 5 validam sem ajuda" },
        { id: "H3", title: "Unidade → Setor é um caminho claro", how: "teste de navegação online com a estrutura" },
        {
          id: "H4",
          title: "Quem distribui as tarefas é o encarregado",
          how: "conversas de 20 min com 3 a 5 pessoas do varejo",
        },
      ],
    },
  },
  en: {
    docTitle: "DynaMarket: AI-powered shelves — Fernanda Santoro",
    back: "Projects",
    eyebrow: "Concept project · Product Design · UX/UI · Web",
    title: ["DynaMarket: ", "AI-powered shelves"],
    lead: "A dashboard that helps supermarket managers decide, delegate fixes and monitor operations with the help of AI.",
    challengeLabel: "The challenge:",
    challenge: "put the manager's decisions a few clicks away, without hiding the data they need to investigate.",
    coverAlt: "Action center screen in the Act view, with KPIs, the alert queue and the selected alert open on the side",
    screens: {
      eyebrow: "Overview",
      title: "The main screens at a glance",
      more: "See more screens",
      screen: "Screen",
      labels: [
        "Action center · Act",
        "Validate fix",
        "Action center · Analyze",
        "My stores",
        "Section",
        "Task in side panel",
      ],
    },
    decisions: {
      eyebrow: "From decisions to flow",
      title: "Every improvised step became a design decision",
      before: "Before",
      items: [
        {
          before: "Goes through photo by photo, without knowing what's urgent",
          title: "Highest priority first",
          text: "The home screen ranks stores and sections.",
        },
        {
          before: "Decides by eye, one photo at a time",
          title: "The AI suggests, the manager decides",
          text: "The AI pre-analyzes; the manager confirms or dismisses.",
        },
        {
          before: "Chases the stock clerk over text messages",
          title: "Tasks with context",
          text: "Reason, deadline, photo and assignee, in the app or on WhatsApp.",
        },
        {
          before: "Doesn't know whether the shelf was fixed",
          title: "Only closes after validation",
          text: "The AI compares before and after, and the manager approves.",
        },
        {
          before: "Builds the report by hand",
          title: "Easier reporting",
          text: "The AI drafts the report; the manager reviews and sends it.",
        },
      ],
    },
    execute: {
      eyebrow: "Action center · Act",
      title: "Everything that needs a decision, on one screen",
      notes: [
        { title: "Two views", text: "Act to decide now; Analyze to follow the period." },
        { title: "Clickable KPIs", text: "Alerts, fixes, overdue tasks and photo coverage open the filtered queue." },
        { title: "All stores", text: "The manager doesn't need to open each store to know what to do." },
      ] as Note[],
      alt: "Action center · Act with the alert delegated and the next alert open",
    },
    validate: {
      eyebrow: "Action center · Decide and validate",
      title: "Decide and validate without changing pages",
      queueAlt: "Alert queue grouped by urgency, with the photo, the AI reading and stock on the side",
      queueTitle: "Queue by urgency, evidence on the side",
      queueCaption: "Grouped by severity and deadline, with the photo, AI reading and stock in the same decision panel.",
      validateAlt: "A fix to validate, with the before and after photos side by side",
      validateTitle: "Before and after to close the loop",
      validateCaption:
        "Both photos side by side. The AI helps; the manager approves or sends it back with a comment.",
    },
    edge: {
      eyebrow: "Action center · Edge cases",
      title: "Fewer clicks and an AI that learns",
      bulkAlt: "Three selected alerts with a summary of the selection and the delegate or dismiss actions",
      bulkTitle: "Bulk actions",
      bulkCaption: "Similar alerts are delegated or dismissed at once, with a summary of what was selected.",
      dismissAlt: "Modal asking why the alert isn't a problem, with reason options",
      dismissTitle: "Dismiss with a reason",
      dismissCaption: "When dismissing, the manager picks a reason. It feeds the AI accuracy metric in the Analyze tab.",
    },
    analyze: {
      eyebrow: "Action center · Analyze",
      title: "Metrics that show whether operations are improving",
      alt: "Analyze tab with KPIs, open and resolved alerts, AI accuracy and a section ranking",
      defs: [
        { term: "Comparison", text: "Every KPI shows the change or the target." },
        { term: "Open vs. resolved", text: "Shows whether the queue is growing." },
        { term: "AI accuracy", text: "Rate and reasons for dismissal." },
        { term: "Ranking", text: "Goes straight to the section page." },
      ] as Def[],
    },
    stores: {
      eyebrow: "My stores",
      title: "Every store on one screen",
      notes: [
        { title: "Global search", text: "Product, code or section across all stores." },
        { title: "KPIs that lead to action", text: "Each number opens the list already filtered." },
        { title: "Fresh data", text: "Time of the last reading and photo coverage always in view." },
      ] as Note[],
      alt: "My stores screen with global search, KPIs, a store table and charts",
    },
    hierarchy: {
      eyebrow: "Hierarchy and navigation",
      title: "Investigate without relying on the Back button",
      storeAlt: "Store overview with a breadcrumb and sections sorted by urgency",
      storeTitle: "Store",
      storeCaption: "Clickable breadcrumb and sections from most urgent to normal, with search and filter.",
      sectionAlt: "Cleaning and household section page with filters, products and shelf photos",
      sectionTitle: "Section",
      sectionCaption: "The store and section filters also switch screens, in the same order on every page.",
      panelAlt: "Task open in a side panel over the section page",
      panelTitle: "Details in a side panel",
      panelCaption: "Tasks and records open on the side, without losing the list. You can go to the previous and next.",
    },
    data: {
      eyebrow: "Data visualization",
      title: "A chart that answers more questions",
      alertsAlt: "Stacked bar chart of alerts by month and type",
      alertsTitle: "Alerts in the period",
      alertsCaption: "Urgent and warning in the same chart, stacked by alert type and with its own controls.",
      tasksAlt: "Chart of completed tasks by section, with a summary before the bars",
      tasksTitle: "Stock clerk tasks",
      tasksCaption: "Switch metrics, group by section or assignee, and a summary before the bars.",
    },
    color: {
      eyebrow: "Design system · Color",
      title: "The brand red is not the error red",
      brand: "Brand",
      brandText: "Logo, active item, focus and primary action. Icons and secondary actions stay neutral.",
      error: "Error: crimson",
      errorText: "Darker and pinker, with an 8.02:1 contrast ratio. Status always uses icon, text and color.",
    },
    ds: {
      eyebrow: "Design system · Structure",
      title: "Tokens and components to scale the prototype",
      stats: [
        {
          n: "39",
          label: "semantic tokens",
          text: "Text, surface, border, action, status and chart, linked to the primitives.",
        },
        {
          n: "12",
          label: "screen components",
          text: "Side menu, filter, search, breadcrumb, tabs, queue item and more.",
        },
        { n: "15", label: "card components", text: "Used in 75 places; the card title alone appears in 70." },
        { n: "0", label: "hard-coded text colors", text: "Every text uses the DS tokens and type styles." },
      ],
    },
    learn: {
      eyebrow: "Learnings and next steps",
      title: "What I take away and what I'd validate next",
      learnedTitle: "What I learned",
      learned: [
        {
          title: "A dashboard is not a showcase",
          text: "An operational dashboard starts with what needs action now, not with history.",
        },
        {
          title: "Color is a system decision",
          text: "Separating brand from status solved a conflict that no screen-level tweak could.",
        },
        {
          title: "Hypotheses are deliverables too",
          text: "Without real users, being clear about what still needs validating makes the case more honest.",
        },
      ] as Note[],
      hypothesesTitle: "Hypotheses to test",
      hypotheses: [
        {
          id: "H1",
          title: "Managers start the day with what's urgent",
          how: "test with 5 people; 4 out of 5 finish through the Action center",
        },
        {
          id: "H2",
          title: "Before and after give confidence to validate",
          how: "same test; 4 out of 5 validate without help",
        },
        { id: "H3", title: "Store → Section is a clear path", how: "online navigation test with the structure" },
        {
          id: "H4",
          title: "The floor supervisor is who assigns the tasks",
          how: "20-minute conversations with 3 to 5 retail workers",
        },
      ],
    },
  },
};

function DynaMarketCase() {
  const t = useT(copy);
  const brief = useProjects().find((p) => p.id === "dynamarket")?.brief;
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
            <strong>{t.challengeLabel}</strong> {t.challenge}
          </p>
        </section>

        <div className="case-cover">
          <CaseFigure src={executar} alt={t.coverAlt} />
        </div>

        {/* ---------- Telas principais ---------- */}
        <section className="case-section" aria-labelledby="telas-title">
          <CaseSectionHead eyebrow={t.screens.eyebrow} title={t.screens.title} id="telas-title" />
          <MobileMore className="case-screens" moreLabel={t.screens.more}>
            {screenImages.map((screen, i) => (
              <li key={screen.full}>
                <CaseFigure
                  src={screen.src}
                  full={screen.full}
                  alt={`${t.screens.screen} ${t.screens.labels[i]}`}
                  caption={t.screens.labels[i]}
                />
              </li>
            ))}
          </MobileMore>
        </section>

        {/* ---------- Decisões ---------- */}
        <section className="case-section" aria-labelledby="decisoes-title">
          <CaseSectionHead eyebrow={t.decisions.eyebrow} title={t.decisions.title} id="decisoes-title" />
          <ol className="case-decisions">
            {t.decisions.items.map((d, i) => (
              <li key={d.title}>
                <p className="decision-before">
                  <span>{t.decisions.before}</span>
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

        {/* ---------- Central de pendências: executar ---------- */}
        <section className="case-section" aria-labelledby="executar-title">
          <CaseSectionHead eyebrow={t.execute.eyebrow} title={t.execute.title} id="executar-title" />
          <div className="case-split">
            <ol className="case-notes">
              {t.execute.notes.map((n) => (
                <li key={n.title}>
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                </li>
              ))}
            </ol>
            <CaseFigure src={delegado} alt={t.execute.alt} />
          </div>
        </section>

        {/* ---------- Decidir e validar ---------- */}
        <section className="case-section" aria-labelledby="validar-title">
          <CaseSectionHead eyebrow={t.validate.eyebrow} title={t.validate.title} id="validar-title" />
          <div className="case-pair">
            <CaseFigure
              src={executar}
              alt={t.validate.queueAlt}
              title={t.validate.queueTitle}
              caption={t.validate.queueCaption}
            />
            <CaseFigure
              src={validar}
              alt={t.validate.validateAlt}
              title={t.validate.validateTitle}
              caption={t.validate.validateCaption}
            />
          </div>
        </section>

        {/* ---------- Casos de borda ---------- */}
        <section className="case-section" aria-labelledby="borda-title">
          <CaseSectionHead eyebrow={t.edge.eyebrow} title={t.edge.title} id="borda-title" />
          <div className="case-pair">
            <CaseFigure src={lote} alt={t.edge.bulkAlt} title={t.edge.bulkTitle} caption={t.edge.bulkCaption} />
            <CaseFigure
              src={descarte}
              alt={t.edge.dismissAlt}
              title={t.edge.dismissTitle}
              caption={t.edge.dismissCaption}
            />
          </div>
        </section>

        {/* ---------- Analisar ---------- */}
        <section className="case-section" aria-labelledby="analisar-title">
          <CaseSectionHead eyebrow={t.analyze.eyebrow} title={t.analyze.title} id="analisar-title" />
          <div className="case-split case-split--wide">
            <CaseFigure src={analisar} alt={t.analyze.alt} />
            <dl className="case-defs">
              {t.analyze.defs.map((d) => (
                <div key={d.term}>
                  <dt>{d.term}</dt>
                  <dd>{d.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- Minhas unidades ---------- */}
        <section className="case-section" aria-labelledby="unidades-title">
          <CaseSectionHead eyebrow={t.stores.eyebrow} title={t.stores.title} id="unidades-title" />
          <div className="case-split">
            <ol className="case-notes">
              {t.stores.notes.map((n) => (
                <li key={n.title}>
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                </li>
              ))}
            </ol>
            <CaseFigure src={unidades} alt={t.stores.alt} tall />
          </div>
        </section>

        {/* ---------- Hierarquia e navegação ---------- */}
        <section className="case-section" aria-labelledby="hierarquia-title">
          <CaseSectionHead eyebrow={t.hierarchy.eyebrow} title={t.hierarchy.title} id="hierarquia-title" />
          <div className="case-trio">
            <CaseFigure
              src={visaoGeral}
              alt={t.hierarchy.storeAlt}
              title={t.hierarchy.storeTitle}
              caption={t.hierarchy.storeCaption}
              tall
            />
            <CaseFigure
              src={setor}
              alt={t.hierarchy.sectionAlt}
              title={t.hierarchy.sectionTitle}
              caption={t.hierarchy.sectionCaption}
              tall
            />
            <CaseFigure
              src={painelLateral}
              alt={t.hierarchy.panelAlt}
              title={t.hierarchy.panelTitle}
              caption={t.hierarchy.panelCaption}
              tall
            />
          </div>
        </section>

        {/* ---------- Visualização de dados ---------- */}
        <section className="case-section" aria-labelledby="dados-title">
          <CaseSectionHead eyebrow={t.data.eyebrow} title={t.data.title} id="dados-title" />
          <div className="case-pair">
            <CaseFigure
              src={graficoAlertas}
              alt={t.data.alertsAlt}
              title={t.data.alertsTitle}
              caption={t.data.alertsCaption}
            />
            <CaseFigure
              src={graficoTarefas}
              alt={t.data.tasksAlt}
              title={t.data.tasksTitle}
              caption={t.data.tasksCaption}
            />
          </div>
        </section>

        {/* ---------- Design system: cor ---------- */}
        <section className="case-section" aria-labelledby="cor-title">
          <CaseSectionHead eyebrow={t.color.eyebrow} title={t.color.title} id="cor-title" />
          <div className="case-swatches">
            <div className="swatch">
              <span className="swatch-chip" style={{ background: "#EA1D2C" }} aria-hidden="true" />
              <h3>
                {t.color.brand} <code>#EA1D2C</code>
              </h3>
              <p>{t.color.brandText}</p>
            </div>
            <div className="swatch">
              <span className="swatch-chip" style={{ background: "#9F1239" }} aria-hidden="true" />
              <h3>
                {t.color.error} <code>#9F1239</code>
              </h3>
              <p>{t.color.errorText}</p>
            </div>
          </div>
        </section>

        {/* ---------- Design system: estrutura ---------- */}
        <section className="case-section" aria-labelledby="ds-title">
          <CaseSectionHead eyebrow={t.ds.eyebrow} title={t.ds.title} id="ds-title" />
          <ul className="case-stats">
            {t.ds.stats.map((s) => (
              <li key={s.label}>
                <strong>{s.n}</strong>
                <h3>{s.label}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Aprendizados ---------- */}
        <section className="case-section" aria-labelledby="aprendizados-title">
          <CaseSectionHead eyebrow={t.learn.eyebrow} title={t.learn.title} id="aprendizados-title" />
          <div className="case-learn">
            <div>
              <h3 className="case-col-title">{t.learn.learnedTitle}</h3>
              <ol className="case-notes">
                {t.learn.learned.map((l) => (
                  <li key={l.title}>
                    <h3>{l.title}</h3>
                    <p>{l.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="case-col-title">{t.learn.hypothesesTitle}</h3>
              <ul className="case-hypotheses">
                {t.learn.hypotheses.map((h) => (
                  <li key={h.id}>
                    <span>{h.id}</span>
                    <div>
                      <h4>{h.title}</h4>
                      <p>{h.how}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <CaseEnd id="dynamarket" />
      </main>

      <SiteFooter />
      <BackToTop />
    </div>
  );
}
