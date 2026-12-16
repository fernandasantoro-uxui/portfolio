import { ArrowUp, Linkedin, Mail } from "lucide-react";

import { ContactArt } from "@/components/portfolio/decorative-shapes";
import { Button } from "@/components/ui/button";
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
        <p className="footer-lead">Estou aberta a novas oportunidades e boas conversas sobre produto.</p>
        <div className="footer-actions">
          <Button asChild variant="light" size="xl">
            <a href={`mailto:${profile.email}`}>
              Enviar um e-mail <Mail />
            </a>
          </Button>
          <Button asChild variant="outline" size="xl" className="btn-on-dark">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              Conectar no LinkedIn <Linkedin />
            </a>
          </Button>
        </div>
        <p className="footer-email">{profile.email}</p>
      </div>
      <div className="footer-bottom">
        <span>Fernanda Santoro © 2026</span>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Voltar ao topo <ArrowUp className="footer-up-arrow" />
        </button>
      </div>
    </footer>
  );
}
