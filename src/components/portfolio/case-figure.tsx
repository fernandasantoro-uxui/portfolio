import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent, WheelEvent as ReactWheelEvent } from "react";
import { Maximize2, Minus, Plus, Scan, X } from "lucide-react";

import { useT } from "@/lib/i18n";

const copy = {
  pt: {
    enlarge: "Ampliar",
    close: "Fechar",
    zoomOut: "Afastar",
    zoomIn: "Aproximar",
    fit: "Ajustar à tela",
    hintZoomed: "Arraste para mover · clique para ver inteira",
    hint: "Clique na imagem para aproximar",
  },
  en: {
    enlarge: "Enlarge",
    close: "Close",
    zoomOut: "Zoom out",
    zoomIn: "Zoom in",
    fit: "Fit to screen",
    hintZoomed: "Drag to move · click to see it whole",
    hint: "Click the image to zoom in",
  },
};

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
  const t = useT(copy);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <figure className="case-figure" data-tall={tall || undefined}>
      <button
        type="button"
        className="case-shot"
        onClick={() => {
          dialogRef.current?.showModal();
          setOpen(true);
        }}
        aria-label={`${t.enlarge}: ${title ?? alt}`}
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
        onClose={() => setOpen(false)}
      >
        {open && (
          <ZoomViewer src={full ?? src} alt={alt} title={title} onClose={() => dialogRef.current?.close()} />
        )}
      </dialog>
    </figure>
  );
}

/* ----------------------------------------------------------
   Visualizador com zoom
   - Abre com a tela inteira visível ("ajustada à tela").
   - Clique: aproxima no ponto clicado; clique de novo: volta.
   - Arrastar move a imagem; roda do mouse rola; Ctrl/⌘ + roda aproxima.
   - No celular: pinça para aproximar, arrasta para mover, toque para alternar.
   - Teclado: + e − aproximam/afastam, 0 ajusta, setas movem, Esc fecha.
   ---------------------------------------------------------- */

/** Largura em que as telas foram desenhadas no Figma: base do "100%". */
const DESIGN_WIDTH = 1440;
const MAX_ZOOM = 6;
const STEP = 1.5;

type View = { z: number; x: number; y: number };

function ZoomViewer({
  src,
  alt,
  title,
  onClose,
}: {
  src: string;
  alt: string;
  title?: string;
  onClose: () => void;
}) {
  const t = useT(copy);
  const stageRef = useRef<HTMLDivElement>(null);
  const [natural, setNatural] = useState<{ w: number; h: number } | null>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [view, setView] = useState<View>({ z: 1, x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{ moved: boolean; pinchDist: number; last: { x: number; y: number } | null }>({
    moved: false,
    pinchDist: 0,
    last: null,
  });

  // Tamanho da imagem quando "ajustada à tela"
  const fit = (() => {
    if (!natural || !box.w) return { w: 0, h: 0 };
    const ratio = natural.w / natural.h;
    let w = Math.min(box.w, DESIGN_WIDTH);
    let h = w / ratio;
    if (h > box.h) {
      h = box.h;
      w = h * ratio;
    }
    return { w, h };
  })();

  /** Zoom em que a tela fica na largura original do Figma (ao menos 2× o ajuste). */
  const detailZoom = fit.w ? Math.min(MAX_ZOOM, Math.max(2, DESIGN_WIDTH / fit.w)) : 2;
  const percent = fit.w ? Math.round(((fit.w * view.z) / DESIGN_WIDTH) * 100) : 100;

  const clamp = useCallback(
    (v: View): View => {
      const z = Math.min(MAX_ZOOM, Math.max(1, v.z));
      const maxX = Math.max(0, (fit.w * z - box.w) / 2);
      const maxY = Math.max(0, (fit.h * z - box.h) / 2);
      return {
        z,
        x: Math.min(maxX, Math.max(-maxX, v.x)),
        y: Math.min(maxY, Math.max(-maxY, v.y)),
      };
    },
    [fit.w, fit.h, box.w, box.h],
  );

  /** Aproxima mantendo parado o ponto (px, py), medido a partir do centro da área. */
  const zoomAt = useCallback(
    (nextZ: number, px = 0, py = 0) => {
      setView((v) => {
        const z = Math.min(MAX_ZOOM, Math.max(1, nextZ));
        const k = z / v.z;
        return clamp({ z, x: px - (px - v.x) * k, y: py - (py - v.y) * k });
      });
    },
    [clamp],
  );

  /** Multiplica o zoom atual (para pinça e roda, que chegam em vários eventos seguidos). */
  const zoomBy = useCallback(
    (factor: number, px = 0, py = 0) => {
      setView((v) => {
        const z = Math.min(MAX_ZOOM, Math.max(1, v.z * factor));
        const k = z / v.z;
        return clamp({ z, x: px - (px - v.x) * k, y: py - (py - v.y) * k });
      });
    },
    [clamp],
  );

  const reset = useCallback(() => setView({ z: 1, x: 0, y: 0 }), []);

  // Mede a área disponível
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Reajusta a posição se a área mudar de tamanho
  useEffect(() => setView((v) => clamp(v)), [clamp]);

  // Teclado
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        zoomBy(STEP);
      } else if (e.key === "-" || e.key === "_") {
        e.preventDefault();
        zoomBy(1 / STEP);
      } else if (e.key === "0") {
        e.preventDefault();
        reset();
      } else if (view.z > 1 && e.key.startsWith("Arrow")) {
        e.preventDefault();
        const d = 80;
        setView((v) =>
          clamp({
            ...v,
            x: v.x + (e.key === "ArrowLeft" ? d : e.key === "ArrowRight" ? -d : 0),
            y: v.y + (e.key === "ArrowUp" ? d : e.key === "ArrowDown" ? -d : 0),
          }),
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view.z, zoomBy, reset, clamp]);

  // Ctrl + roda sem dar zoom na página inteira
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const stop = (e: WheelEvent) => e.preventDefault();
    el.addEventListener("wheel", stop, { passive: false });
    return () => el.removeEventListener("wheel", stop);
  }, []);

  const toLocal = (clientX: number, clientY: number) => {
    const r = stageRef.current!.getBoundingClientRect();
    return { x: clientX - r.left - r.width / 2, y: clientY - r.top - r.height / 2 };
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 1) {
      gesture.current = { moved: false, pinchDist: 0, last: { x: e.clientX, y: e.clientY } };
    } else if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      gesture.current.pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
      gesture.current.moved = true;
    }
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;

    if (pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (g.pinchDist) {
        const mid = toLocal((a.x + b.x) / 2, (a.y + b.y) / 2);
        zoomBy(dist / g.pinchDist, mid.x, mid.y);
      }
      g.pinchDist = dist;
      return;
    }

    if (!g.last) return;
    const dx = e.clientX - g.last.x;
    const dy = e.clientY - g.last.y;
    if (!g.moved && Math.hypot(dx, dy) < 5) return;
    g.moved = true;
    g.last = { x: e.clientX, y: e.clientY };
    if (view.z > 1) {
      setDragging(true);
      setView((v) => clamp({ ...v, x: v.x + dx, y: v.y + dy }));
    }
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.delete(e.pointerId);
    const g = gesture.current;
    if (pointers.current.size > 0) {
      g.pinchDist = 0;
      const [p] = [...pointers.current.values()];
      g.last = { x: p.x, y: p.y };
      return;
    }
    setDragging(false);
    if (!g.moved && e.type === "pointerup") {
      // Toque ou clique simples
      // (com o ponteiro capturado, o alvo é a área toda: medimos pela posição)
      const img = e.currentTarget.querySelector("img")!.getBoundingClientRect();
      const onImage =
        e.clientX >= img.left && e.clientX <= img.right && e.clientY >= img.top && e.clientY <= img.bottom;
      if (view.z > 1.01) reset();
      else if (onImage) {
        const p = toLocal(e.clientX, e.clientY);
        zoomAt(detailZoom, p.x, p.y);
      } else onClose();
    }
    g.last = null;
  };

  const onWheel = (e: ReactWheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      const p = toLocal(e.clientX, e.clientY);
      zoomBy(Math.exp(-e.deltaY * 0.01), p.x, p.y);
    } else if (view.z > 1) {
      setView((v) => clamp({ ...v, x: v.x - e.deltaX, y: v.y - e.deltaY }));
    }
  };

  const zoomed = view.z > 1.01;

  return (
    <div className="zv">
      <header className="zv-top">
        <p className="zv-title">{title ?? alt}</p>
        <button type="button" className="zv-btn" onClick={onClose}>
          <X /> {t.close}
        </button>
      </header>

      <div
        ref={stageRef}
        className="zv-stage"
        data-zoomed={zoomed || undefined}
        data-dragging={dragging || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
      >
        <img
          src={src}
          alt={alt}
          draggable={false}
          onLoad={(e) => setNatural({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
          style={{
            // Desenha a imagem no tamanho final (sem scale) para o texto ficar nítido
            width: fit.w ? fit.w * view.z : undefined,
            height: fit.h ? fit.h * view.z : undefined,
            transform: `translate(${view.x}px, ${view.y}px)`,
            opacity: natural ? 1 : 0,
          }}
        />
      </div>

      <footer className="zv-bottom">
        <div className="zv-controls" role="group" aria-label="Zoom">
          <button
            type="button"
            className="zv-icon"
            onClick={() => zoomBy(1 / STEP)}
            disabled={!zoomed}
            aria-label={t.zoomOut}
          >
            <Minus />
          </button>
          <span className="zv-level" aria-live="polite">
            {percent}%
          </span>
          <button
            type="button"
            className="zv-icon"
            onClick={() => zoomBy(STEP)}
            disabled={view.z >= MAX_ZOOM}
            aria-label={t.zoomIn}
          >
            <Plus />
          </button>
          <button type="button" className="zv-fit" onClick={reset} disabled={!zoomed}>
            <Scan /> {t.fit}
          </button>
        </div>
        <p className="zv-hint">
          {zoomed ? t.hintZoomed : t.hint}
        </p>
      </footer>
    </div>
  );
}
