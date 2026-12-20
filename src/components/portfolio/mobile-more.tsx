import { Children, useState } from "react";
import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

import { useT } from "@/lib/i18n";

/**
 * Lista que, no celular, mostra só os primeiros itens e um botão "Ver mais".
 * No computador tudo aparece e o botão some (CSS: .mobile-more).
 * `visible` aceita 1, 2 ou 4 (ver as regras [data-visible] no CSS).
 */
export function MobileMore({
  as: Tag = "ul",
  className,
  visible = 4,
  moreLabel,
  children,
}: {
  as?: "ul" | "ol";
  className?: string;
  visible?: 1 | 2 | 4;
  moreLabel?: string;
  children: ReactNode;
}) {
  const t = useT({ pt: { more: "Ver mais", less: "Ver menos" }, en: { more: "See more", less: "See less" } });
  const [open, setOpen] = useState(false);
  const total = Children.count(children);
  const hidden = total - visible;

  return (
    <>
      <Tag className={className} data-collapsed={!open && hidden > 0 ? "" : undefined} data-visible={visible}>
        {children}
      </Tag>
      {hidden > 0 && (
        <button type="button" className="mobile-more" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? t.less : `${moreLabel ?? t.more} (+${hidden})`} <ChevronDown />
        </button>
      )}
    </>
  );
}
