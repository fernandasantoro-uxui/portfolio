import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

/**
 * Idioma do portfólio: português (pt) ou inglês (en).
 * Troca pelo botão PT/EN do cabeçalho ou por link: ?lang=en (ou ?lang=pt).
 * Sem escolha salva, segue o idioma do navegador de quem visita.
 *
 * Textos: cada página guarda os dois idiomas lado a lado, em objetos { pt, en }.
 */

export type Lang = "pt" | "en";

const KEY = "portfolio:idioma";

function initialLang(): Lang {
  if (typeof window === "undefined") return "pt";
  try {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param === "en" || param === "pt") return param;
    const saved = window.localStorage.getItem(KEY);
    if (saved === "en" || saved === "pt") return saved;
    return navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
  } catch {
    return "pt";
  }
}

type LangState = { lang: Lang; setLang: (lang: Lang) => void };

const LangContext = createContext<LangState>({ lang: "pt", setLang: () => {} });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    try {
      window.localStorage.setItem(KEY, lang);
    } catch {
      /* sem armazenamento: o idioma vale só nesta visita */
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => setState(next), []);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Escolhe o texto do idioma atual: const t = useT({ pt: {...}, en: {...} }) */
export function useT<T>(dict: Record<Lang, T>): T {
  return dict[useLang().lang];
}

/** Título da aba do navegador no idioma atual */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
