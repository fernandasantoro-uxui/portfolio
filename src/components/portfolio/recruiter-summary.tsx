import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Copy, FileDown, MapPin } from "lucide-react";

import { projects } from "@/data/projects";
import type { ProjectBrief } from "@/data/projects";
import { courses, education, experiences, profile } from "@/data/resume";
import { useRecruiterMode } from "@/lib/recruiter-mode";

/** Currículo em /public. Na prévia do claude.ai downloads são bloqueados, então avisamos. */
const CV_URL = `${import.meta.env.BASE_URL}Fernanda_Santoro_UXUI_Designer.pdf`;
const IS_PREVIEW = import.meta.env.VITE_ARTIFACT === "1";

const proofs = [
  {
    big: "−35%",
    text: "no tempo de produção de cada conteúdo educacional (de ~10h para ~6h30), com um prompt de IA generativa.",
    where: "PariPassu",
  },
  {
    big: "KPIs",
    text: "Redesigns de ponta a ponta em SaaS de RH, embasados em dados de uso e testes, com KPIs após o lançamento.",
    where: "Ahgora",
  },
  {
    big: "WCAG",
    text: "Biblioteca de componentes no Figma, documentada e acessível, como primeiro passo para um Design System.",
    where: "Nexfar",
  },
];

const skills = ["Pesquisa e usabilidade", "Fluxos e jornadas", "Prototipação e UI", "Design System", "Acessibilidade", "IA no design"];
const mainTools = ["Figma", "Claude Code", "Metabase", "Clarity", "Hotjar", "Jira"];

export function ProofList({ className = "rec-proofs" }: { className?: string }) {
  return (
    <ul className={className} aria-label="Resultados">
      {proofs.map((p) => (
        <li key={p.where}>
          <strong>{p.big}</strong>
          <p>{p.text}</p>
          <span>{p.where}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProfileFacts() {
  return (
    <ul className="rec-facts">
      <li>
        <MapPin /> Florianópolis, SC
      </li>
      <li className="rec-open">Aberta a novas oportunidades</li>
    </ul>
  );
}

export function CvButton({ className = "cta cta-primary" }: { className?: string }) {
  const [note, setNote] = useState(false);
  return (
    <span className="rec-cv">
      <a
        href={CV_URL}
        download
        className={className}
        onClick={(e) => {
          if (IS_PREVIEW) {
            e.preventDefault();
            setNote(true);
          }
        }}
      >
        <FileDown /> Baixar currículo (PDF)
      </a>
      {note && (
        <small role="status">A prévia do Claude bloqueia downloads; no site publicado o PDF baixa normalmente.</small>
      )}
    </span>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <span className="rec-email">
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
      <button
        type="button"
        className="rec-copy"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            /* sem área de transferência: o e-mail continua visível para copiar à mão */
          }
        }}
        aria-label="Copiar e-mail"
      >
        {copied ? <Check /> : <Copy />}
        {copied ? "Copiado" : "Copiar"}
      </button>
    </span>
  );
}

/** Bloco de resumo no topo de cada case */
export function CaseBrief({ brief }: { brief: ProjectBrief }) {
  const rows: [string, string | undefined][] = [
    ["Meu papel", brief.papel],
    ["Problema", brief.problema],
    ["Solução", brief.solucao],
    ["Entrega", brief.entrega],
    ["Ferramentas", brief.ferramentas],
  ];
  return (
    <aside className="case-brief" aria-label="Resumo em 30 segundos">
      <p className="case-brief-title">
        Resumo <span>· case completo abaixo, {brief.leitura} de leitura</span>
      </p>
      <dl>
        {rows
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
      </dl>
    </aside>
  );
}

export function RecruiterSummary() {
  const { setRecruiter } = useRecruiterMode();
  const cases = projects.filter((p) => p.brief && p.href);

  return (
    <main className="rec">
      {/* ---------- Quem é ---------- */}
      <section className="rec-top" aria-labelledby="rec-title">
        <div className="rec-id">
          <p className="rec-kicker">Resumo para recrutadores · leitura de 30 s</p>
          <h1 id="rec-title">{profile.name}</h1>
          <p className="rec-role">
            {profile.title} <span>Júnior/Pleno</span>
          </p>
          <ProfileFacts />
          <p className="rec-pitch">
            Sou uma profissional orientada por dados e utilizo de técnicas de research e IA para desenhar fluxos,
            protótipos e interfaces no Figma, trabalhando junto com Produto, Negócios e Engenharia até o handoff.
          </p>
          <div className="rec-actions" id="contato">
            <div className="rec-buttons">
              <a href={profile.linkedin} className="cta cta-primary" target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight />
              </a>
              <CvButton className="cta" />
            </div>
            <CopyEmail />
          </div>
        </div>

        <ProofList />
      </section>

      {/* ---------- Cases ---------- */}
      <section className="rec-section" id="projetos" aria-labelledby="rec-cases">
        <h2 id="rec-cases" className="rec-h2">
          Estudos de caso
        </h2>
        <ul className="rec-cases">
          {cases.map((p) => (
            <li key={p.id}>
              <Link to={p.href!} className="rec-case">
                {p.cover && <img src={p.cover} alt="" loading="lazy" />}
                <div>
                  <p className="rec-case-meta">
                    {p.category}
                    {p.year && ` · ${p.year}`} · {p.client}
                  </p>
                  <h3>{p.title}</h3>
                  <dl>
                    <div>
                      <dt>Problema</dt>
                      <dd>{p.brief!.problema}</dd>
                    </div>
                    <div>
                      <dt>Meu papel</dt>
                      <dd>{p.brief!.papel}</dd>
                    </div>
                    <div>
                      <dt>Entrega</dt>
                      <dd>{p.brief!.entrega}</dd>
                    </div>
                  </dl>
                  <span className="rec-more">
                    Ver case · {p.brief!.leitura} <ArrowRight />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Trajetória ---------- */}
      <section className="rec-section rec-bottom" aria-label="Experiência e competências">
        <div>
          <h2 className="rec-h2">Experiência</h2>
          <ul className="rec-exp">
            {experiences.map((e) => (
              <li key={e.company}>
                <strong>{e.company}</strong>
                <span>
                  {e.role}
                  {e.context && ` · ${e.context}`}
                </span>
                <time>{e.period}</time>
              </li>
            ))}
          </ul>
          <h2 className="rec-h2 rec-gap">Formação e cursos</h2>
          <ul className="rec-exp">
            {education.map((e) => (
              <li key={e.school}>
                <strong>{e.school}</strong>
                <span>{e.period.includes("previsto") ? `${e.course} · em andamento` : e.course}</span>
                <time>{e.period.replace(" (previsto)", "")}</time>
              </li>
            ))}
            {courses.map((c) => (
              <li key={c.course}>
                <strong>{c.school}</strong>
                <span>{c.course} · curso</span>
                <time>{c.period}</time>
              </li>
            ))}
          </ul>
          <Link to="/experiencia" className="rec-link">
            Experiência completa <ArrowRight />
          </Link>
        </div>
        <div>
          <h2 className="rec-h2">Competências</h2>
          <ul className="rec-chips">
            {skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <h2 className="rec-h2 rec-gap">Ferramentas</h2>
          <ul className="rec-chips rec-chips--tools">
            {mainTools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <p className="rec-exit">
        Quer ver tudo, com processo e bastidores?{" "}
        <button type="button" onClick={() => setRecruiter(false)}>
          Abrir o portfólio completo <ArrowRight />
        </button>
      </p>
    </main>
  );
}
