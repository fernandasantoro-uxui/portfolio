import { ArrowUpRight } from "lucide-react";

import { ProjectScene } from "@/components/portfolio/decorative-shapes";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const external = project.href?.startsWith("http");

  const content = (
    <>
      <div className="project-cover">
        {project.cover ? (
          <img src={project.cover} alt="" loading="lazy" />
        ) : (
          <ProjectScene name={project.scene} />
        )}
        <span className="project-tag">{project.category}</span>
      </div>
      <div className="project-body">
        <div className="project-title-row">
          <h3>{project.title}</h3>
          <span className="project-arrow" aria-hidden="true">
            <ArrowUpRight />
          </span>
        </div>
        <p className="project-summary">{project.summary}</p>
        <p className="project-meta">
          {project.client} · {project.year}
        </p>
        <ul className="project-tags" aria-label="Competências">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </>
  );

  return (
    <article className="project-card">
      {project.href ? (
        <a
          href={project.href}
          className="project-link"
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {content}
        </a>
      ) : (
        <div className="project-link">{content}</div>
      )}
    </article>
  );
}
