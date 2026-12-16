import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");
  const style = { "--accent": project.accent } as CSSProperties;
  const external = project.href?.startsWith("http");

  const content = (
    <>
      <div className="project-cover">
        {project.cover ? (
          <img src={project.cover} alt="" loading="lazy" />
        ) : (
          <div className="project-cover-placeholder" aria-hidden="true">
            <span className="cover-window">
              <i /><i /><i />
            </span>
            <span className="cover-lines">
              <b /><b /><b />
            </span>
          </div>
        )}
        <span className="project-number">{number}</span>
        <span className="project-arrow" aria-hidden="true">
          <ArrowUpRight />
        </span>
      </div>
      <div className="project-body">
        <div className="project-meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-client">{project.client}</p>
        <p className="project-summary">{project.summary}</p>
        <ul className="project-tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </>
  );

  return (
    <article className="project-card" style={style}>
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
