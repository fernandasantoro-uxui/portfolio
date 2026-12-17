import { Link } from "@tanstack/react-router";

import { useRecruiterMode } from "@/lib/recruiter-mode";

export function SiteHeader() {
  const { recruiter, setRecruiter } = useRecruiterMode();

  return (
    <header className="site-header">
      <Link to="/" className="brand-mark" aria-label="Fernanda Santoro — início">
        <span className="brand-square" aria-hidden="true" />
        Fernanda Santoro
      </Link>
      <div className="header-end">
        <nav className="main-nav" aria-label="Navegação principal">
          {!recruiter && (
            <Link to="/" hash="sobre" className="nav-about">
              Sobre
            </Link>
          )}
          <Link to="/" hash="projetos">
            Projetos
          </Link>
          <Link to="/experiencia" className="nav-page">
            Experiência
          </Link>
          <Link to="/" hash="contato" className="nav-contact">
            Contato
          </Link>
        </nav>
        <button
          type="button"
          className="mode-toggle"
          aria-pressed={recruiter}
          onClick={() => setRecruiter(!recruiter)}
          title={recruiter ? "Voltar ao portfólio completo" : "Ver o resumo para recrutadores"}
        >
          <span className="mode-switch" aria-hidden="true" />
          <span className="mode-full">Modo recrutador</span>
          <span className="mode-short">Recrutador</span>
        </button>
      </div>
    </header>
  );
}
