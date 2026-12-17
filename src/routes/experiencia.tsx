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
import { courses, education, experiences, profile, skills, tools } from "@/data/resume";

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

function ExperiencePage() {
  return (
    <div className="portfolio-shell">
      <SiteHeader />

      <main>
        <section className="cv-hero" aria-labelledby="cv-title">
          <div className="cv-hero-text">
            <p className="eyebrow">Experiência</p>
            <h1 id="cv-title">
              {profile.name}
              <span>{profile.title} · Júnior/Pleno</span>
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
                  E-mail <Mail />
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
            <h2 id="exp-title" className="cv-section-title">Experiência</h2>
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
                    <MobileMore visible={1} moreLabel="Ver destaques">
                      {item.highlights.map((text) => (
                        <li key={text}>{text}</li>
                      ))}
                    </MobileMore>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <aside className="cv-side" aria-label="Competências, ferramentas e formação">
            <section>
              <h2 className="cv-side-title">Competências</h2>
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
              <h2 className="cv-side-title">Ferramentas</h2>
              <ul className="tool-list">
                {tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="cv-side-title">Formação</h2>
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
              <h2 className="cv-side-title">Cursos</h2>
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
