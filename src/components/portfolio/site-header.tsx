import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link to="/" className="brand-mark" aria-label="Fernanda Santoro — início">
        <span className="brand-square" aria-hidden="true" />
        Fernanda Santoro
      </Link>
      <nav className="main-nav" aria-label="Navegação principal">
        <Link to="/" hash="sobre">Sobre</Link>
        <Link to="/" hash="projetos">Projetos</Link>
        <Link to="/experiencia" className="nav-page">Experiência</Link>
        <Link to="/" hash="contato" className="nav-contact">Contato</Link>
      </nav>
    </header>
  );
}
