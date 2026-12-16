import { useRef, useState } from "react";
import { Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";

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
  // false: a tela inteira cabe na janela; true: tamanho real, com rolagem
  const [actualSize, setActualSize] = useState(false);

  const toggleSize = () => {
    setActualSize((v) => !v);
    dialogRef.current?.scrollTo({ top: 0 });
  };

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
        data-actual={actualSize || undefined}
        aria-label={title ?? alt}
        onClose={() => setActualSize(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="case-lightbox-bar">
          <button type="button" onClick={toggleSize}>
            {actualSize ? <ZoomOut /> : <ZoomIn />}
            {actualSize ? "Ajustar à tela" : "Tamanho real"}
          </button>
          <button type="button" onClick={() => dialogRef.current?.close()}>
            <X /> Fechar
          </button>
        </div>
        <button
          type="button"
          className="case-lightbox-img"
          onClick={toggleSize}
          aria-label={actualSize ? "Ajustar à tela" : "Ver em tamanho real"}
        >
          <img src={full ?? src} alt={alt} loading="lazy" decoding="async" />
        </button>
      </dialog>
    </figure>
  );
}
