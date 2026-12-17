import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { BackToTop } from "@/components/portfolio/back-to-top";
import { CaseFigure } from "@/components/portfolio/case-figure";
import { CaseBrief } from "@/components/portfolio/recruiter-summary";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { projects } from "@/data/projects";
import { useRecruiterMode } from "@/lib/recruiter-mode";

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

const overview = [
  {
    label: "Problema",
    text: "O repositor em conjunto com a IA encontra problemas nas gôndolas, mas o gestor precisa decidir rápido sobre cada alerta, delegar a correção e saber se ela foi feita.",
  },
  {
    label: "Solução",
    text: "Um dashboard web com uma central de pendências para executar, uma visão para analisar e a hierarquia unidade → setor para investigar.",
  },
  {
    label: "Meu papel",
    text: "Product Designer solo: fluxos, arquitetura, interface, design system, UX writing e plano de pesquisa e testes.",
  },
  {
    label: "Escopo",
    text: "Projeto conceitual a partir de um teste prático. 17 telas, 27 componentes de tela e card e 39 tokens no Figma.",
  },
];

const mainScreens = [
  { src: executarThumb, full: executar, label: "Pendências · Executar" },
  { src: validarThumb, full: validar, label: "Validar correção" },
  { src: analisarThumb, full: analisar, label: "Pendências · Analisar" },
  { src: unidadesThumb, full: unidades, label: "Minhas unidades" },
  { src: setorThumb, full: setor, label: "Setor" },
  { src: painelLateralThumb, full: painelLateral, label: "Tarefa em painel lateral" },
];

const decisions = [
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
];

const dsStats = [
  { n: "39", label: "tokens semânticos", text: "Texto, superfície, borda, ação, status e gráfico, ligados às primitivas." },
  { n: "12", label: "componentes de tela", text: "Menu lateral, filtro, busca, breadcrumb, abas, item da fila e outros." },
  { n: "15", label: "componentes de card", text: "Usados em 75 lugares; o título do card sozinho está em 70." },
  { n: "0", label: "cores soltas em texto", text: "Todos os textos usam tokens e estilos tipográficos do DS." },
];

const learnings = [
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
];

const hypotheses = [
  { id: "H1", title: "O gestor começa o dia pelo que é urgente", how: "teste com 5 pessoas; 4 de 5 concluem pela Central" },
  { id: "H2", title: "Antes e depois dão segurança para validar", how: "mesmo teste; 4 de 5 validam sem ajuda" },
  { id: "H3", title: "Unidade → Setor é um caminho claro", how: "teste de navegação online com a estrutura" },
  { id: "H4", title: "Quem distribui as tarefas é o encarregado", how: "conversas de 20 min com 3 a 5 pessoas do varejo" },
];

function CaseSectionHead({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return (
    <header className="case-section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
    </header>
  );
}

const brief = projects.find((p) => p.id === "dynamarket")?.brief;

function DynaMarketCase() {
  const { recruiter } = useRecruiterMode();

  return (
    <div className="portfolio-shell">
      <SiteHeader />

      <main className="case">
        {/* ---------- Abertura ---------- */}
        <section className="case-hero" aria-labelledby="case-title">
          <Link to="/" hash="projetos" className="case-back">
            <ArrowLeft /> Projetos
          </Link>
          <p className="eyebrow">Projeto conceitual · Product Design · UX/UI · Web</p>
          <h1 id="case-title">
            DynaMarket: <span>gôndolas com IA</span>
          </h1>
          <p className="case-lead">
            Dashboard que ajuda gestores de supermercado a decidir, delegar correções e acompanhar a operação com
            auxílio de IA.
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
            <strong>O desafio:</strong> colocar as decisões do gestor a poucos cliques, sem esconder os dados que ele
            precisa para investigar.
          </p>
        </section>

        <div className="case-cover">
          <CaseFigure src={executar} alt="Tela Pendências na visão Executar, com KPIs, fila de alertas e o alerta aberto ao lado" />
        </div>

        {/* ---------- Telas principais ---------- */}
        <section className="case-section" aria-labelledby="telas-title">
          <CaseSectionHead eyebrow="Visão geral" title="As telas principais em um olhar" id="telas-title" />
          <ul className="case-screens">
            {mainScreens.map((screen) => (
              <li key={screen.label}>
                <CaseFigure src={screen.src} full={screen.full} alt={`Tela ${screen.label}`} caption={screen.label} />
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Decisões ---------- */}
        <section className="case-section" aria-labelledby="decisoes-title">
          <CaseSectionHead
            eyebrow="Das decisões ao fluxo"
            title="Cada etapa do improviso virou uma decisão"
            id="decisoes-title"
          />
          <ol className="case-decisions">
            {decisions.map((d, i) => (
              <li key={d.title}>
                <p className="decision-before">
                  <span>Antes</span>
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
          <CaseSectionHead
            eyebrow="Central de pendências · Executar"
            title="Tudo o que precisa de decisão, em uma tela"
            id="executar-title"
          />
          <div className="case-split">
            <ol className="case-notes">
              <li>
                <h3>Duas visões</h3>
                <p>Executar para decidir agora; Analisar para acompanhar o período.</p>
              </li>
              <li>
                <h3>KPIs clicáveis</h3>
                <p>Alertas, correções, atrasadas e cobertura de fotos abrem a fila filtrada.</p>
              </li>
              <li>
                <h3>Todas as unidades</h3>
                <p>O gestor não precisa entrar em cada loja para saber o que fazer.</p>
              </li>
            </ol>
            <CaseFigure src={delegado} alt="Pendências · Executar com o alerta delegado e o próximo alerta aberto" />
          </div>
        </section>

        {/* ---------- Decidir e validar ---------- */}
        <section className="case-section" aria-labelledby="validar-title">
          <CaseSectionHead
            eyebrow="Central de pendências · Decidir e validar"
            title="Decidir e validar sem trocar de página"
            id="validar-title"
          />
          <div className="case-pair">
            <CaseFigure
              src={executar}
              alt="Fila de alertas agrupada por urgência, com foto, leitura da IA e estoque ao lado"
              title="Fila por urgência, evidência ao lado"
              caption="Agrupada por gravidade e prazo, com foto, leitura da IA e estoque no mesmo painel da decisão."
            />
            <CaseFigure
              src={validar}
              alt="Correção para validar com as fotos de antes e depois lado a lado"
              title="Antes e depois para fechar o ciclo"
              caption="As duas fotos lado a lado. A IA ajuda, o gestor aprova ou devolve com comentário."
            />
          </div>
        </section>

        {/* ---------- Casos de borda ---------- */}
        <section className="case-section" aria-labelledby="borda-title">
          <CaseSectionHead
            eyebrow="Central de pendências · Casos de borda"
            title="Menos cliques e uma IA que aprende"
            id="borda-title"
          />
          <div className="case-pair">
            <CaseFigure
              src={lote}
              alt="Três alertas selecionados com o resumo da seleção e as ações delegar ou descartar"
              title="Ações em lote"
              caption="Alertas parecidos são delegados ou descartados de uma vez, com um resumo do que foi selecionado."
            />
            <CaseFigure
              src={descarte}
              alt="Modal perguntando por que o alerta não é um problema, com opções de motivo"
              title="Descarte com motivo"
              caption="Ao descartar, o gestor escolhe um motivo. Isso alimenta a métrica de precisão da IA na aba Analisar."
            />
          </div>
        </section>

        {/* ---------- Analisar ---------- */}
        <section className="case-section" aria-labelledby="analisar-title">
          <CaseSectionHead
            eyebrow="Central de pendências · Analisar"
            title="Métricas que dizem se a operação melhora"
            id="analisar-title"
          />
          <div className="case-split case-split--wide">
            <CaseFigure src={analisar} alt="Aba Analisar com KPIs, alertas abertos e resolvidos, precisão da IA e ranking de setores" />
            <dl className="case-defs">
              <div>
                <dt>Comparação</dt>
                <dd>Todo KPI mostra a variação ou a meta.</dd>
              </div>
              <div>
                <dt>Abertos x resolvidos</dt>
                <dd>Mostra se a fila está crescendo.</dd>
              </div>
              <div>
                <dt>Precisão da IA</dt>
                <dd>Taxa e motivos de descarte.</dd>
              </div>
              <div>
                <dt>Ranking</dt>
                <dd>Leva direto à página do setor.</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* ---------- Minhas unidades ---------- */}
        <section className="case-section" aria-labelledby="unidades-title">
          <CaseSectionHead eyebrow="Minhas unidades" title="Todas as lojas em uma tela" id="unidades-title" />
          <div className="case-split">
            <ol className="case-notes">
              <li>
                <h3>Busca global</h3>
                <p>Produto, código ou setor em todas as unidades.</p>
              </li>
              <li>
                <h3>KPIs que levam à ação</h3>
                <p>Cada número abre a lista já filtrada.</p>
              </li>
              <li>
                <h3>Dado atualizado</h3>
                <p>Horário da última leitura e cobertura de fotos sempre à vista.</p>
              </li>
            </ol>
            <CaseFigure src={unidades} alt="Tela Minhas unidades com busca global, KPIs, tabela de unidades e gráficos" tall />
          </div>
        </section>

        {/* ---------- Hierarquia e navegação ---------- */}
        <section className="case-section" aria-labelledby="hierarquia-title">
          <CaseSectionHead
            eyebrow="Hierarquia e navegação"
            title="Investigar sem depender do Voltar"
            id="hierarquia-title"
          />
          <div className="case-trio">
            <CaseFigure
              src={visaoGeral}
              alt="Visão geral de uma unidade com breadcrumb e setores ordenados por urgência"
              title="Unidade"
              caption="Breadcrumb clicável e setores do mais urgente ao normal, com busca e filtro."
              tall
            />
            <CaseFigure
              src={setor}
              alt="Página do setor Limpeza e utilidades com filtros, produtos e fotos das gôndolas"
              title="Setor"
              caption="Os filtros de unidade e setor também trocam de tela, na mesma ordem em todas as páginas."
              tall
            />
            <CaseFigure
              src={painelLateral}
              alt="Tarefa aberta em painel lateral sobre a página do setor"
              title="Detalhe em painel lateral"
              caption="Tarefas e registros abrem ao lado, sem perder a lista. Dá para ir ao anterior e ao próximo."
              tall
            />
          </div>
        </section>

        {/* ---------- Visualização de dados ---------- */}
        <section className="case-section" aria-labelledby="dados-title">
          <CaseSectionHead
            eyebrow="Visualização de dados"
            title="Um gráfico que responde mais perguntas"
            id="dados-title"
          />
          <div className="case-pair">
            <CaseFigure
              src={graficoAlertas}
              alt="Gráfico de barras empilhadas de alertas por mês e tipo"
              title="Alertas no período"
              caption="Urgentes e atenção no mesmo gráfico, empilhado por tipo de alerta e com controles próprios."
            />
            <CaseFigure
              src={graficoTarefas}
              alt="Gráfico de tarefas concluídas por setor, com resumo antes das barras"
              title="Tarefas dos repositores"
              caption="Troca de métrica, agrupamento por setor ou responsável e um resumo antes das barras."
            />
          </div>
        </section>

        {/* ---------- Design system: cor ---------- */}
        <section className="case-section" aria-labelledby="cor-title">
          <CaseSectionHead
            eyebrow="Design system · Cor"
            title="O vermelho da marca não é o vermelho do erro"
            id="cor-title"
          />
          <div className="case-swatches">
            <div className="swatch">
              <span className="swatch-chip" style={{ background: "#EA1D2C" }} aria-hidden="true" />
              <h3>
                Marca <code>#EA1D2C</code>
              </h3>
              <p>Logo, item ativo, foco e ação principal. Ícones e ações secundárias ficam em neutro.</p>
            </div>
            <div className="swatch">
              <span className="swatch-chip" style={{ background: "#9F1239" }} aria-hidden="true" />
              <h3>
                Erro: carmim <code>#9F1239</code>
              </h3>
              <p>Mais escuro e rosado, com 8,02:1 de contraste. Status sempre com ícone, texto e cor.</p>
            </div>
          </div>
        </section>

        {/* ---------- Design system: estrutura ---------- */}
        <section className="case-section" aria-labelledby="ds-title">
          <CaseSectionHead
            eyebrow="Design system · Estrutura"
            title="Tokens e componentes para escalar o protótipo"
            id="ds-title"
          />
          <ul className="case-stats">
            {dsStats.map((s) => (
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
          <CaseSectionHead
            eyebrow="Aprendizados e próximos passos"
            title="O que levo e o que validaria a seguir"
            id="aprendizados-title"
          />
          <div className="case-learn">
            <div>
              <h3 className="case-col-title">O que aprendi</h3>
              <ol className="case-notes">
                {learnings.map((l) => (
                  <li key={l.title}>
                    <h3>{l.title}</h3>
                    <p>{l.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="case-col-title">Hipóteses para testar</h3>
              <ul className="case-hypotheses">
                {hypotheses.map((h) => (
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
