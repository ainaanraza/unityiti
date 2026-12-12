import { useEffect, useState } from "react";

/* "UNITY ITI — cut through glass": a frosted sheet with the letters cut out of it, so the real
   hero shows sharp through the letters. Pure CSS timeline (it fades away even if JS fails);
   JS only skips it for returning visits / reduced motion and briefly locks scroll. */
const FONT = "'Arial Black','Archivo Black',Impact,'Helvetica Neue',Arial,sans-serif";

function holeMask(vb: string, texts: { x: number; y: number; size: number; t: string }[]) {
  const words = texts.map(w => `<text x='${w.x}' y='${w.y}' font-size='${w.size}' text-anchor='middle' font-family="${FONT}" font-weight='900' fill='black'>${w.t}</text>`).join("");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='${vb}' preserveAspectRatio='xMidYMid meet'><defs><mask id='m'><rect x='-6000' y='-6000' width='13000' height='13000' fill='white'/>${words}</mask></defs><rect x='-6000' y='-6000' width='13000' height='13000' fill='black' mask='url(#m)'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const WIDE = { vb: "0 0 1000 300", texts: [{ x: 500, y: 196, size: 178, t: "UNITY ITI" }] };
const TALL = { vb: "0 0 600 560", texts: [{ x: 300, y: 250, size: 200, t: "UNITY" }, { x: 300, y: 470, size: 200, t: "ITI" }] };
const vars = {
  "--gi-wide": holeMask(WIDE.vb, WIDE.texts),
  "--gi-tall": holeMask(TALL.vb, TALL.texts),
} as React.CSSProperties;

function Outline({ cfg, cls }: { cfg: typeof WIDE; cls: string }) {
  return (
    <svg className={`gi-outline ${cls}`} viewBox={cfg.vb} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {cfg.texts.map(w => (
        <text key={w.t} x={w.x} y={w.y} fontSize={w.size} textAnchor="middle" fontFamily={FONT} fontWeight={900}>{w.t}</text>
      ))}
    </svg>
  );
}

export function GlassIntro() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try { seen = sessionStorage.getItem("uiti-intro") === "1"; sessionStorage.setItem("uiti-intro", "1"); } catch { /* private mode */ }
    if (reduce || seen) { setGone(true); return; }
    const html = document.documentElement;
    html.classList.add("gi-lock");
    const unlock = setTimeout(() => html.classList.remove("gi-lock"), 2000);
    const end = setTimeout(() => setGone(true), 3100);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setGone(true); };
    addEventListener("keydown", onKey);
    return () => { clearTimeout(unlock); clearTimeout(end); removeEventListener("keydown", onKey); html.classList.remove("gi-lock"); };
  }, []);

  useEffect(() => { if (gone) document.documentElement.classList.remove("gi-lock"); }, [gone]);

  if (gone) return null;
  return (
    <div className="gi" style={vars} aria-hidden="true">
      <div className="gi-stage">
        <div className="gi-pane" />
        <div className="gi-sheen" />
        <Outline cfg={WIDE} cls="gi-wide" />
        <Outline cfg={TALL} cls="gi-tall" />
      </div>
      <button type="button" className="gi-skip" tabIndex={-1} onClick={() => setGone(true)}>Skip intro</button>
    </div>
  );
}
