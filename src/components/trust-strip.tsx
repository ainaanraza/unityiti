import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.6 14.2A8.8 8.8 0 0 1 9.8 3.4a.7.7 0 0 0-.9-.9 9.8 9.8 0 1 0 12.6 12.6.7.7 0 0 0-.9-.9Z" />
    </svg>
  );
}

export function TrustStrip() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const { lang, setLang, tr } = useLang();

  useEffect(() => {
    const stored = window.localStorage.getItem("uiti-theme");
    const t: "light" | "dark" = stored === "dark" ? "dark" : "light";
    setTheme(t);
    document.documentElement.classList.toggle("dark", t === "dark");
  }, []);

  const toggle = () => {
    const next: "light" | "dark" = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      window.localStorage.setItem("uiti-theme", next);
    } catch {
      /* storage unavailable — theme still switches for this visit */
    }
  };

  return (
    <div className="trust-floating" aria-label="Display controls">
      <button
        type="button"
        className="trust-theme"
        onClick={toggle}
        aria-label={tr(theme === "dark" ? "Switch to light mode" : "Switch to dark mode")}
        aria-pressed={theme === "dark"}
        title={tr(theme === "dark" ? "Switch to light mode" : "Switch to dark mode")}
      >
        {theme === "dark" ? <SunIcon /> : <MoonIcon />}
      </button>

      <button
        type="button"
        className="trust-theme trust-lang"
        onClick={() => setLang(lang === "hi" ? "en" : "hi")}
        aria-label={lang === "hi" ? "Switch to English" : "हिंदी में देखें"}
        title={lang === "hi" ? "Switch to English" : "हिंदी में देखें"}
        lang={lang === "hi" ? "en" : "hi"}
      >
        {lang === "hi" ? "EN" : "हि"}
      </button>
    </div>
  );
}
