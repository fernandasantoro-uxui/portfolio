import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import { useLang, useT } from "@/lib/i18n";
import { useRecruiterMode } from "@/lib/recruiter-mode";

const copy = {
  pt: {
    about: "Sobre",
    projects: "Projetos",
    experience: "Experiência",
    contact: "Contato",
    home: "Fernanda Santoro — início",
    nav: "Navegação principal",
    recruiterOn: "Voltar ao portfólio completo",
    recruiterOff: "Ver o resumo para recrutadores",
    recruiterFull: "Modo recrutador",
    recruiterShort: "Recrutador",
    menuClose: "Fechar menu",
    menuOpen: "Abrir menu",
    langGroup: "Idioma",
  },
  en: {
    about: "About",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
    home: "Fernanda Santoro — home",
    nav: "Main navigation",
    recruiterOn: "Back to the full portfolio",
    recruiterOff: "See the summary for recruiters",
    recruiterFull: "Recruiter mode",
    recruiterShort: "Recruiter",
    menuClose: "Close menu",
    menuOpen: "Open menu",
    langGroup: "Language",
  },
};

/** Troca de idioma: PT | EN */
function LangToggle({ label }: { label: string }) {
  const { lang, setLang } = useLang();
  return (
    <div className="lang-toggle" role="group" aria-label={label}>
      <button type="button" lang="pt-BR" aria-pressed={lang === "pt"} onClick={() => setLang("pt")} title="Português">
        PT
      </button>
      <button type="button" lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} title="English">
        EN
      </button>
    </div>
  );
}

export function SiteHeader() {
  const { recruiter, setRecruiter } = useRecruiterMode();
  const t = useT(copy);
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
          {t.about}
        </Link>
      )}
      <Link to="/" hash="projetos" onClick={close}>
        {t.projects}
      </Link>
      <Link to="/experiencia" className="nav-page" onClick={close}>
        {t.experience}
      </Link>
      <Link to="/" hash="contato" className="nav-contact" onClick={close}>
        {t.contact}
      </Link>
    </>
  );

  return (
    <header className="site-header">
      <Link to="/" className="brand-mark" aria-label={t.home}>
        <img className="brand-avatar" src={`${import.meta.env.BASE_URL}avatar.svg`} alt="" width="32" height="32" />
        Fernanda Santoro
      </Link>
      <div className="header-end">
        <nav className="main-nav" aria-label={t.nav}>
          {links}
        </nav>
        <LangToggle label={t.langGroup} />
        <button
          type="button"
          className="mode-toggle"
          aria-pressed={recruiter}
          onClick={() => setRecruiter(!recruiter)}
          title={recruiter ? t.recruiterOn : t.recruiterOff}
        >
          <span className="mode-switch" aria-hidden="true" />
          <span className="mode-full">{t.recruiterFull}</span>
          <span className="mode-short">{t.recruiterShort}</span>
        </button>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? t.menuClose : t.menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <>
          <div className="mobile-menu-backdrop" onClick={close} aria-hidden="true" />
          <nav id="mobile-menu" className="mobile-menu" aria-label="Menu">
            <LangToggle label={t.langGroup} />
            {links}
          </nav>
        </>
      )}
    </header>
  );
}
