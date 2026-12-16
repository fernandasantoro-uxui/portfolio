import { useRef } from "react";
import { Maximize2, X } from "lucide-react";

type CaseFigureProps = {
  src: string;
  /** Imagem maior aberta ao ampliar (padrão: a mesma de src) */
  full?: string;
  alt: string;
  title?: string;
  caption?: string;
  /** Telas longas: mostra só o topo e libera o resto ao ampliar */
  tall?: boolean;
};

export function CaseFigure({ src, full, alt, title, caption, tall }: CaseFigureProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <figure className="case-figure" data-tall={tall || undefined}>
      <button
        type="button"
        className="case-shot"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`Ampliar: ${title ?? alt}`}
      >
        <img src={src} alt={alt} loading="lazy" decoding="async" />
        <span className="case-zoom" aria-hidden="true">
          <Maximize2 />
        </span>
      </button>
      {(title || caption) && (
        <figcaption>
          {title && <strong>{title}</strong>}
          {caption && <span>{caption}</span>}
        </figcaption>
      )}

      <dialog
        ref={dialogRef}
        className="case-lightbox"
        aria-label={title ?? alt}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <button type="button" className="case-lightbox-close" onClick={() => dialogRef.current?.close()}>
          <X /> Fechar
        </button>
        <img src={full ?? src} alt={alt} loading="lazy" decoding="async" />
      </dialog>
    </figure>
  );
}
