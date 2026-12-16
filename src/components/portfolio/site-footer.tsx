import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";

import { ContactArt } from "@/components/portfolio/decorative-shapes";

import { profile } from "@/data/resume";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contato">
      <ContactArt className="footer-art" />
      <div className="footer-inner">
        <p className="eyebrow">Contato</p>
        <h2>
          Um bom projeto começa com um <span>“e se…”</span>
        </h2>

        <div className="visitor-grid">
          <div>
            <h3>E-mail</h3>
            <a href={`mailto:${profile.email}`} className="footer-link">
              {profile.email} <Mail />
            </a>
          </div>
          <div>
            <h3>Redes</h3>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="footer-link">
              LinkedIn <ArrowUpRight />
            </a>
            <a href={profile.behance} target="_blank" rel="noreferrer" className="footer-link">
              Behance <ArrowUpRight />
            </a>
          </div>
          <div>
            <h3>Disponibilidade</h3>
            <p>Aberta a novas oportunidades e boas conversas sobre produto.</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>Fernanda Santoro © 2026</span>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Voltar ao topo <ArrowUp />
        </button>
      </div>
    </footer>
  );
}
