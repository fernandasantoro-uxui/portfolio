import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

import { useT } from "@/lib/i18n";

/**
 * Cabeçalho de seção do estudo de caso.
 * No celular a seção começa recolhida: título e introdução aparecem, e o conteúdo
 * abre com um toque no botão. No computador tudo fica aberto (o botão some no CSS).
 */
export function CaseSectionHead({
  eyebrow,
  title,
  id,
  intro,
}: {
  eyebrow: string;
  title: string;
  id: string;
  intro?: string;
}) {
  const t = useT({
    pt: { open: "Ver seção", close: "Recolher", section: "seção", see: "Ver" },
    en: { open: "See section", close: "Collapse", section: "section", see: "See" },
  });
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const section = ref.current?.parentElement;
    if (section) section.dataset.open = String(open);
  }, [open]);

  return (
    <header className="case-section-head" ref={ref}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {intro && <p className="case-section-intro">{intro}</p>}
      <button
        type="button"
        className="section-toggle"
        aria-expanded={open}
        aria-label={`${open ? t.close : t.see} ${t.section}: ${title}`}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? t.close : t.open} <ChevronDown />
      </button>
    </header>
  );
}
