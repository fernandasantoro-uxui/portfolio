import { createFileRoute } from "@tanstack/react-router";
import { Linkedin, Mail } from "lucide-react";

import { BackToTop } from "@/components/portfolio/back-to-top";
import { ExperienceArt } from "@/components/portfolio/decorative-shapes";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { CvButton, ProfileFacts } from "@/components/portfolio/recruiter-summary";
import { MobileMore } from "@/components/portfolio/mobile-more";
import { SiteHeader } from "@/components/portfolio/site-header";
import { Button } from "@/components/ui/button";
import { slugify } from "@/lib/utils";
import { useResume } from "@/data/resume";
import { useDocumentTitle, useT } from "@/lib/i18n";

export const Route = createFileRoute("/experiencia")({
  head: () => ({
    meta: [
      { title: "Experiência — Fernanda Santoro, Product Designer | UX/UI Designer" },
      {
        name: "description",
        content:
          "Experiência profissional, competências, ferramentas e formação de Fernanda Santoro, Product Designer | UX/UI Designer.",
      },
    ],
  }),
  component: ExperiencePage,
});

const copy = {
  pt: {
    docTitle: "Experiência — Fernanda Santoro, Product Designer | UX/UI Designer",
    eyebrow: "Experiência",
    highlights: "Ver destaques",
    sideLabel: "Competências, ferramentas e formação",
    skills: "Competências",
    tools: "Ferramentas",
    education: "Formação",
    courses: "Cursos",
    email: "E-mail",
  },
  en: {
    docTitle: "Experience — Fernanda Santoro, Product Designer | UX/UI Designer",
    eyebrow: "Experience",
    highlights: "See highlights",
    sideLabel: "Skills, tools and education",
    skills: "Skills",
    tools: "Tools",
    education: "Education",
    courses: "Courses",
    email: "Email",
  },
};

function ExperiencePage() {
  const t = useT(copy);
  const profile = useResume();
  const { experiences, skills, tools, education, courses } = profile;
  useDocumentTitle(t.docTitle);

  return (
    <div className="portfolio-shell">
      <SiteHeader />

      <main>
        <section className="cv-hero" aria-labelledby="cv-title">
          <div className="cv-hero-text">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 id="cv-title">
              {profile.name}
              <span>
                {profile.title} · {profile.level}
              </span>
            </h1>
            <ProfileFacts />
            {profile.summary.split(/(?<=\.)\s+/).map((sentence) => (
              <p key={sentence} className="cv-summary">
                {sentence}
              </p>
            ))}
            <div className="hero-actions">
              <Button asChild variant="primary" size="lg">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn <Linkedin />
                </a>
              </Button>
              <CvButton className="cta" />
              <Button asChild variant="outline" size="lg">
                <a href={`mailto:${profile.email}`}>
                  {t.email} <Mail />
                </a>
              </Button>
            </div>
            <p className="cv-contact">{profile.email}</p>
          </div>
          <div className="cv-hero-art" aria-hidden="true">
            <ExperienceArt />
          </div>
        </section>

        <div className="cv-body">
          <section className="cv-main" aria-labelledby="exp-title">
            <h2 id="exp-title" className="cv-section-title">
              {t.eyebrow}
            </h2>
            <ol className="timeline">
              {experiences.map((item) => (
                <li key={item.company} id={slugify(item.company)} className="timeline-item">
                  <div className="timeline-when">
                    <span>{item.period}</span>
                    <span>{item.location}</span>
                  </div>
                  <div className="timeline-what">
                    <h3>
                      {item.role}
                      {item.context && <span> · {item.context}</span>}
                    </h3>
                    <p className="timeline-company">{item.company}</p>
                    <MobileMore visible={1} moreLabel={t.highlights}>
                      {item.highlights.map((text) => (
                        <li key={text}>{text}</li>
                      ))}
                    </MobileMore>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <aside className="cv-side" aria-label={t.sideLabel}>
            <section>
              <h2 className="cv-side-title">{t.skills}</h2>
              <dl className="skill-list">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <dt>{skill.name}</dt>
                    <dd>{skill.detail}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <h2 className="cv-side-title">{t.tools}</h2>
              <ul className="tool-list">
                {tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="cv-side-title">{t.education}</h2>
              <ul className="edu-list">
                {education.map((item) => (
                  <li key={item.school} id={slugify(item.school)}>
                    <strong>{item.course}</strong>
                    <span>
                      {item.school} · {item.period}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="cv-side-title">{t.courses}</h2>
              <ul className="edu-list">
                {courses.map((item) => (
                  <li key={item.course}>
                    <strong>{item.course}</strong>
                    <span>
                      {item.school} · {item.period}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </main>

      <SiteFooter />
      <BackToTop />
    </div>
  );
}
