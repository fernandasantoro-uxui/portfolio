import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { projects } from "@/data/projects";

/** Fim do estudo de caso: voltar aos projetos e seguir para o próximo case */
export function CaseEnd({ id }: { id: string }) {
  const cases = projects.filter((p) => p.href?.startsWith("/"));
  const next = cases[(cases.findIndex((p) => p.id === id) + 1) % cases.length];

  return (
    <nav className="case-end" aria-label="Navegação do estudo de caso">
      <p>Obrigada pela leitura.</p>
      <div className="case-end-actions">
        <Link to="/" hash="projetos" className="cta">
          <ArrowLeft /> Voltar aos projetos
        </Link>
        {next && next.id !== id && (
          <Link to={next.href!} className="cta cta-primary">
            Próximo projeto: {next.title.split(":")[0]} <ArrowRight />
          </Link>
        )}
      </div>
    </nav>
  );
}
