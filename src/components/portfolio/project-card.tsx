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
        {project.cover ? <img src={project.cover} alt="" loading="lazy" /> : <ProjectScene name={project.scene} />}
      </div>
      <div className="project-body">
        <p className="project-meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </p>
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <p className="project-client">{project.client}</p>
        <ul className="project-tags" aria-label="Competências">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {project.href && (
          <span className="project-more">
            Acessar estudo de caso <ArrowUpRight />
          </span>
        )}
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
