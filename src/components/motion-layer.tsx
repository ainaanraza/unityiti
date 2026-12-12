import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";

/* One lightweight motion system for the whole site: scroll reveals, count-up numbers,
   sticky-header state, scroll progress and back-to-top. Content is visible without JS. */
const REVEAL = [
  ".section-heading",
  ".page-heading",
  ".eyebrow",
  ".site h2",
  ".course-card",
  ".gallery-item",
  ".fact-strip .wrap > div",
  ".facility-grid > *",
  ".people-grid > *",
  ".amenities-grid > *",
  ".feature-notes > *",
  ".steps > *",
  ".editorial-photo",
  ".feature-photo",
  ".contact-photo",
  ".preview-photos > *",
  ".admission-band .band-content",
  ".notice",
  ".contact-block",
  ".short-course-grid > *",
  ".document-list",
  ".rules-list",
  ".fact-list",
  ".enquiry-form",
  ".footer-top > *",
  ".footer-links a",
].join(",");

function countUp(el: HTMLElement) {
  const raw = el.dataset["target"] ?? el.textContent ?? "";
  if (!/^\d+$/.test(raw)) return;
  el.dataset["target"] = raw;
  const end = Number(raw),
    pad = raw.length,
    start = end > 1000 ? end - 60 : 0,
    t0 = performance.now();
  const step = (t: number) => {
    const p = Math.min(1, (t - t0) / 1400),
      v = Math.round(start + (end - start) * (1 - Math.pow(1 - p, 3)));
    el.textContent = String(v).padStart(pad, "0");
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = raw;
  };
  requestAnimationFrame(step);
}

export function MotionLayer() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [top, setTop] = useState(false);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL)).filter(
      (e) => !e.closest(".uh-hdr, .trust, [role=dialog]"),
    );
    const counters = Array.from(document.querySelectorAll<HTMLElement>(".fact-strip strong"));
    if (reduce || !("IntersectionObserver" in window)) return;
    const vh = innerHeight;
    els.forEach((el) => {
      if (el.dataset["rv"]) return;
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.92) return; // already on screen: never hide it
      const sibs = el.parentElement
        ? Array.from(el.parentElement.children).filter((c) => c.matches(REVEAL))
        : [];
      el.style.setProperty("--rv-d", `${Math.min(sibs.indexOf(el), 6) * 90}ms`);
      el.dataset["rv"] = "out";
    });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          if (el.dataset["rv"] === "out") el.dataset["rv"] = "in";
          if (el.matches(".fact-strip strong")) countUp(el);
          io.unobserve(el);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((el) => el.dataset["rv"] === "out" && io.observe(el));
    counters.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [path]);

  useEffect(() => {
    if (!matchMedia("(hover: hover)").matches) return;
    const move = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const card = t?.closest?.<HTMLElement>(".course-photo");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--cx", `${e.clientX - r.left}px`);
        card.style.setProperty("--cy", `${e.clientY - r.top}px`);
      }
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = scrollY,
          max = document.documentElement.scrollHeight - innerHeight;
        document.documentElement.style.setProperty("--scroll-p", String(max > 0 ? y / max : 0));
        document.documentElement.dataset["scrolled"] = y > 24 ? "1" : "0";
        setTop(y > innerHeight * 1.2);
      });
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <button
        type="button"
        className="to-top"
        data-show={top}
        aria-label="Back to top"
        tabIndex={top ? 0 : -1}
        onClick={() =>
          scrollTo({
            top: 0,
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          })
        }
      >
        <ArrowUp size={20} />
      </button>
    </>
  );
}
