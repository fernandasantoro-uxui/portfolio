import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Copy, FileDown, MapPin } from "lucide-react";

import { useProjects } from "@/data/projects";
import type { ProjectBrief } from "@/data/projects";
import { contact, useResume } from "@/data/resume";
import { useLang, useT } from "@/lib/i18n";
import { useRecruiterMode } from "@/lib/recruiter-mode";

/** Currículos em /public, um por idioma. Na prévia do claude.ai downloads são bloqueados, então avisamos. */
const CV_URL = {
  pt: `${import.meta.env.BASE_URL}Fernanda_Santoro_UXUI_Designer.pdf`,
  en: `${import.meta.env.BASE_URL}Resume_FernandaSantoro_UX.pdf`,
};
const IS_PREVIEW = import.meta.env.VITE_ARTIFACT === "1";

const copy = {
  pt: {
    proofsLabel: "Resultados",
    proofs: [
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
    ],
    location: "Florianópolis, SC",
    open: "Aberta a novas oportunidades",
    cv: "Baixar currículo (PDF)",
    cvNote: "A prévia do Claude bloqueia downloads; no site publicado o PDF baixa normalmente.",
    copyEmail: "Copiar e-mail",
    copied: "Copiado",
    copy: "Copiar",
    briefLabel: "Resumo em 30 segundos",
    briefTitle: "Resumo",
    briefRead: (time: string) => `· case completo abaixo, ${time} de leitura`,
    role: "Meu papel",
    problem: "Problema",
    solution: "Solução",
    delivery: "Entrega",
    tools: "Ferramentas",
    kicker: "Resumo para recrutadores · leitura de 30 s",
    pitch:
      "Sou uma profissional orientada por dados e utilizo de técnicas de research e IA para desenhar fluxos, protótipos e interfaces no Figma, trabalhando junto com Produto, Negócios e Engenharia até o handoff.",
    cases: "Estudos de caso",
    seeCase: "Ver case",
    bottomLabel: "Experiência e competências",
    experience: "Experiência",
    education: "Formação e cursos",
    inProgress: "em andamento",
    course: "curso",
    fullExperience: "Experiência completa",
    skillsTitle: "Competências",
    skills: ["Pesquisa e usabilidade", "Fluxos e jornadas", "Prototipação e UI", "Design System", "Acessibilidade", "IA no design"],
    exit: "Quer ver tudo, com processo e bastidores?",
    exitButton: "Abrir o portfólio completo",
  },
  en: {
    proofsLabel: "Results",
    proofs: [
      {
        big: "−35%",
        text: "production time for each educational piece (from ~10h to ~6.5h), using a generative AI prompt.",
        where: "PariPassu",
      },
      {
        big: "KPIs",
        text: "End-to-end redesigns in an HR SaaS, grounded in usage data and tests, with KPIs tracked after launch.",
        where: "Ahgora",
      },
      {
        big: "WCAG",
        text: "A documented, accessible component library in Figma, as a first step toward a Design System.",
        where: "Nexfar",
      },
    ],
    location: "Florianópolis, Brazil",
    open: "Open to new opportunities",
    cv: "Download résumé (PDF)",
    cvNote: "The Claude preview blocks downloads; on the live site the PDF downloads normally.",
    copyEmail: "Copy email",
    copied: "Copied",
    copy: "Copy",
    briefLabel: "30-second summary",
    briefTitle: "Summary",
    briefRead: (time: string) => `· full case below, ${time} read`,
    role: "My role",
    problem: "Problem",
    solution: "Solution",
    delivery: "Deliverables",
    tools: "Tools",
    kicker: "Summary for recruiters · 30-second read",
    pitch:
      "I'm a data-driven professional and use research techniques and AI to design flows, prototypes and interfaces in Figma, working with Product, Business and Engineering through handoff.",
    cases: "Case studies",
    seeCase: "See case",
    bottomLabel: "Experience and skills",
    experience: "Experience",
    education: "Education and courses",
    inProgress: "in progress",
    course: "course",
    fullExperience: "Full experience",
    skillsTitle: "Skills",
    skills: ["Research and usability", "Flows and journeys", "Prototyping and UI", "Design System", "Accessibility", "AI in design"],
    exit: "Want to see everything, with process and behind the scenes?",
    exitButton: "Open the full portfolio",
  },
};

const mainTools = ["Figma", "Claude Code", "Metabase", "Clarity", "Hotjar", "Jira"];

export function ProofList({ className = "rec-proofs" }: { className?: string }) {
  const t = useT(copy);
  return (
    <ul className={className} aria-label={t.proofsLabel}>
      {t.proofs.map((p) => (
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
  const t = useT(copy);
  return (
    <ul className="rec-facts">
      <li>
        <MapPin /> {t.location}
      </li>
      <li className="rec-open">{t.open}</li>
    </ul>
  );
}

export function CvButton({ className = "cta cta-primary" }: { className?: string }) {
  const t = useT(copy);
  const { lang } = useLang();
  const [note, setNote] = useState(false);
  return (
    <span className="rec-cv">
      <a
        href={CV_URL[lang]}
        download
        className={className}
        onClick={(e) => {
          if (IS_PREVIEW) {
            e.preventDefault();
            setNote(true);
          }
        }}
      >
        <FileDown /> {t.cv}
      </a>
      {note && <small role="status">{t.cvNote}</small>}
    </span>
  );
}

export function CopyEmail() {
  const t = useT(copy);
  const [copied, setCopied] = useState(false);
  return (
    <span className="rec-email">
      <a href={`mailto:${contact.email}`}>{contact.email}</a>
      <button
        type="button"
        className="rec-copy"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(contact.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            /* sem área de transferência: o e-mail continua visível para copiar à mão */
          }
        }}
        aria-label={t.copyEmail}
      >
        {copied ? <Check /> : <Copy />}
        {copied ? t.copied : t.copy}
      </button>
    </span>
  );
}

/** Bloco de resumo no topo de cada case */
export function CaseBrief({ brief }: { brief: ProjectBrief }) {
  const t = useT(copy);
  const rows: [string, string | undefined][] = [
    [t.role, brief.papel],
    [t.problem, brief.problema],
    [t.solution, brief.solucao],
    [t.delivery, brief.entrega],
    [t.tools, brief.ferramentas],
  ];
  return (
    <aside className="case-brief" aria-label={t.briefLabel}>
      <p className="case-brief-title">
        {t.briefTitle} <span>{t.briefRead(brief.leitura)}</span>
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
  const t = useT(copy);
  const { setRecruiter } = useRecruiterMode();
  const profile = useResume();
  const cases = useProjects().filter((p) => p.brief && p.href);

  return (
    <main className="rec">
      {/* ---------- Quem é ---------- */}
      <section className="rec-top" aria-labelledby="rec-title">
        <div className="rec-id">
          <p className="rec-kicker">{t.kicker}</p>
          <h1 id="rec-title">{profile.name}</h1>
          <p className="rec-role">
            {profile.title} <span>{profile.level}</span>
          </p>
          <ProfileFacts />
          <p className="rec-pitch">{t.pitch}</p>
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
          {t.cases}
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
                      <dt>{t.problem}</dt>
                      <dd>{p.brief!.problema}</dd>
                    </div>
                    <div>
                      <dt>{t.role}</dt>
                      <dd>{p.brief!.papel}</dd>
                    </div>
                    <div>
                      <dt>{t.delivery}</dt>
                      <dd>{p.brief!.entrega}</dd>
                    </div>
                  </dl>
                  <span className="rec-more">
                    {t.seeCase} · {p.brief!.leitura} <ArrowRight />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Trajetória ---------- */}
      <section className="rec-section rec-bottom" aria-label={t.bottomLabel}>
        <div>
          <h2 className="rec-h2">{t.experience}</h2>
          <ul className="rec-exp">
            {profile.experiences.map((e) => (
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
          <h2 className="rec-h2 rec-gap">{t.education}</h2>
          <ul className="rec-exp">
            {profile.education.map((e) => (
              <li key={e.school}>
                <strong>{e.school}</strong>
                <span>{e.inProgress ? `${e.course} · ${t.inProgress}` : e.course}</span>
                <time>{e.period.replace(/ \((previsto|expected)\)/, "")}</time>
              </li>
            ))}
            {profile.courses.map((c) => (
              <li key={c.course}>
                <strong>{c.school}</strong>
                <span>
                  {c.course} · {t.course}
                </span>
                <time>{c.period}</time>
              </li>
            ))}
          </ul>
          <Link to="/experiencia" className="rec-link">
            {t.fullExperience} <ArrowRight />
          </Link>
        </div>
        <div>
          <h2 className="rec-h2">{t.skillsTitle}</h2>
          <ul className="rec-chips">
            {t.skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <h2 className="rec-h2 rec-gap">{t.tools}</h2>
          <ul className="rec-chips rec-chips--tools">
            {mainTools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </section>

      <p className="rec-exit">
        {t.exit}{" "}
        <button type="button" onClick={() => setRecruiter(false)}>
          {t.exitButton} <ArrowRight />
        </button>
      </p>
    </main>
  );
}
