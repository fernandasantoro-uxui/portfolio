import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { useProjects } from "@/data/projects";
import { useT } from "@/lib/i18n";

const copy = {
  pt: { nav: "Navegação do estudo de caso", thanks: "Obrigada pela leitura.", back: "Voltar aos projetos", next: "Próximo projeto" },
  en: { nav: "Case study navigation", thanks: "Thanks for reading.", back: "Back to projects", next: "Next project" },
};

/** Fim do estudo de caso: voltar aos projetos e seguir para o próximo case */
export function CaseEnd({ id }: { id: string }) {
  const t = useT(copy);
  const projects = useProjects();
  const cases = projects.filter((p) => p.href?.startsWith("/"));
  const next = cases[(cases.findIndex((p) => p.id === id) + 1) % cases.length];

  return (
    <nav className="case-end" aria-label={t.nav}>
      <p>{t.thanks}</p>
      <div className="case-end-actions">
        <Link to="/" hash="projetos" className="cta">
          <ArrowLeft /> {t.back}
        </Link>
        {next && next.id !== id && (
          <Link to={next.href!} className="cta cta-primary">
            {t.next}: {next.title.split(":")[0]} <ArrowRight />
          </Link>
        )}
      </div>
    </nav>
  );
}
