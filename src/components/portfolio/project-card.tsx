import { ArrowUpRight } from "lucide-react";

import { ProjectScene } from "@/components/portfolio/decorative-shapes";
import { Easel, MuseumLabel } from "@/components/portfolio/easel";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const external = project.href?.startsWith("http");
  const number = String(index + 1).padStart(2, "0");

  const content = (
    <>
      <Easel>
        {project.cover ? <img src={project.cover} alt="" loading="lazy" /> : <ProjectScene name={project.scene} />}
      </Easel>
      <div className="project-label">
        <MuseumLabel
          number={number}
          title={project.title}
          year={project.year}
          lines={[
            project.client,
            <em key="t">{project.tags.join(", ")}</em>,
          ]}
        />
        <p className="project-summary">{project.summary}</p>
        {project.href && (
          <span className="project-more">
            Ver estudo de caso <ArrowUpRight />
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
          aria-label={`${project.title} — ver estudo de caso`}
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
