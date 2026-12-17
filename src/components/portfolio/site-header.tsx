import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import { useRecruiterMode } from "@/lib/recruiter-mode";

export function SiteHeader() {
  const { recruiter, setRecruiter } = useRecruiterMode();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useRouterState({ select: (s) => s.location.href });

  // Fecha o menu do celular ao trocar de página ou de seção
  useEffect(() => setMenuOpen(false), [location]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  const links = (
    <>
      {!recruiter && (
        <Link to="/" hash="sobre" className="nav-about" onClick={close}>
          Sobre
        </Link>
      )}
      <Link to="/" hash="projetos" onClick={close}>
        Projetos
      </Link>
      <Link to="/experiencia" className="nav-page" onClick={close}>
        Experiência
      </Link>
      <Link to="/" hash="contato" className="nav-contact" onClick={close}>
        Contato
      </Link>
    </>
  );

  return (
    <header className="site-header">
      <Link to="/" className="brand-mark" aria-label="Fernanda Santoro — início">
        <span className="brand-square" aria-hidden="true" />
        Fernanda Santoro
      </Link>
      <div className="header-end">
        <nav className="main-nav" aria-label="Navegação principal">
          {links}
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
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <>
          <div className="mobile-menu-backdrop" onClick={close} aria-hidden="true" />
          <nav id="mobile-menu" className="mobile-menu" aria-label="Menu">
            {links}
          </nav>
        </>
      )}
    </header>
  );
}
