import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { hindi } from "@/content/hindi";
import type { Bi } from "@/content/institute";

export type Lang = "en" | "hi";
type Ctx = { lang: Lang; setLang: (l: Lang) => void; tr: (s: string) => string; bi: (x: Bi | undefined) => string };

const fallback: Ctx = { lang: "en", setLang: () => {}, tr: (s) => s, bi: (x) => x?.en ?? "" };
const LangContext = createContext<Ctx>(fallback);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem("uiti-lang");
    if (stored === "hi") setLangState("hi");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { window.localStorage.setItem("uiti-lang", l); } catch { /* storage unavailable */ }
  }, []);

  const tr = useCallback((s: string) => {
    if (lang === "en") return s;
    const key = s.trim();
    const hit = hindi[key];
    if (!hit) return s;
    return s.replace(key, hit);
  }, [lang]);

  const bi = useCallback((x: Bi | undefined) => (x ? x[lang] || x.en : ""), [lang]);

  return <LangContext.Provider value={{ lang, setLang, tr, bi }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
