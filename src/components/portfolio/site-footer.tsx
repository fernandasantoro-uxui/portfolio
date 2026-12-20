import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";

import { ContactArt } from "@/components/portfolio/decorative-shapes";

import { contact as profile } from "@/data/resume";
import { useT } from "@/lib/i18n";

const copy = {
  pt: {
    eyebrow: "Contato",
    title: ["Vamos ", "conversar"],
    social: "Redes",
    availability: "Disponibilidade",
    availabilityText: "Aberta a novas oportunidades e boas conversas sobre produto.",
    top: "Voltar ao topo",
  },
  en: {
    eyebrow: "Contact",
    title: ["Let's ", "talk"],
    social: "Social",
    availability: "Availability",
    availabilityText: "Open to new opportunities and good conversations about product.",
    top: "Back to top",
  },
};

export function SiteFooter() {
  const t = useT(copy);
  return (
    <footer className="site-footer" id="contato">
      <ContactArt className="footer-art" />
      <div className="footer-inner">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2>
          {t.title[0]}
          <span>{t.title[1]}</span>
        </h2>

        <div className="visitor-grid">
          <div>
            <h3>E-mail</h3>
            <a href={`mailto:${profile.email}`} className="footer-link">
              {profile.email} <Mail />
            </a>
          </div>
          <div>
            <h3>{t.social}</h3>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="footer-link">
              LinkedIn <ArrowUpRight />
            </a>
          </div>
          <div>
            <h3>{t.availability}</h3>
            <p>{t.availabilityText}</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>Fernanda Santoro © 2026</span>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          {t.top} <ArrowUp />
        </button>
      </div>
    </footer>
  );
}
