import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

/**
 * Modo recrutador: versão resumida do portfólio para a leitura dos primeiros 30 segundos.
 * Liga pelo botão do cabeçalho ou por link: ?modo=recrutador (ou #recrutador; em inglês ?mode=recruiter).
 * ?modo=completo (ou ?mode=full) desliga. A escolha fica salva no navegador de quem visita.
 */

const KEY = "portfolio:modo-recrutador";

function initialMode() {
  if (typeof window === "undefined") return false;
  try {
    const search = new URLSearchParams(window.location.search);
    const param = search.get("modo") ?? search.get("mode");
    if (param === "recrutador" || param === "recruiter" || window.location.hash === "#recrutador") return true;
    if (param === "completo" || param === "full") return false;
    return window.localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

type RecruiterMode = { recruiter: boolean; setRecruiter: (on: boolean) => void };

const RecruiterContext = createContext<RecruiterMode>({ recruiter: false, setRecruiter: () => {} });

export function RecruiterModeProvider({ children }: { children: ReactNode }) {
  const [recruiter, setState] = useState(initialMode);

  useEffect(() => {
    document.documentElement.dataset.mode = recruiter ? "recrutador" : "completo";
    try {
      window.localStorage.setItem(KEY, recruiter ? "1" : "0");
    } catch {
      /* sem armazenamento: o modo vale só nesta visita */
    }
  }, [recruiter]);

  const setRecruiter = useCallback((on: boolean) => {
    setState(on);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return <RecruiterContext.Provider value={{ recruiter, setRecruiter }}>{children}</RecruiterContext.Provider>;
}

export function useRecruiterMode() {
  return useContext(RecruiterContext);
}
