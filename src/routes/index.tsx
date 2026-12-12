import { useLang } from "@/lib/i18n";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { HomeSections } from "@/components/institute-sections";
import "../components/hero.css";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Unity ITI Lucknow — Learn Skills. Build Your Future." },
      {
        name: "description",
        content:
          "Since 1995, Unity ITI in Lucknow has helped young people learn skills for good jobs with real tools and experienced teachers. Admissions open.",
      },
      { property: "og:title", content: "Unity ITI Lucknow — Learn Skills. Build Your Future." },
      {
        property: "og:description",
        content:
          "Since 1995, Unity ITI in Lucknow has helped young people learn skills for good jobs. Admissions open.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const HERO_VIDEO_SRC = "/media/videos/WhatsApp%20Video%202026-12-12%20at%206.28.24%20PM.mp4";
const HERO_FALLBACK_SRC = "/media/hero-front-1920.webp";

type FloatingCard = {
  img: string;
  tag: string;
  badge: string;
  accent: "orange" | "green" | "blue";
  to: "/courses" | "/gallery";
};

const FLOATING_CARDS: FloatingCard[] = [
  {
    img: "/media/course-electrician-1600.webp",
    tag: "Electrician",
    badge: "2 Years · NCVT",
    accent: "orange",
    to: "/courses",
  },
  {
    img: "/media/course-copa-1600.webp",
    tag: "COPA",
    badge: "1 Year · NCVT",
    accent: "blue",
    to: "/courses",
  },
  {
    img: "/media/hero-front-1920.webp",
    tag: "Our Campus",
    badge: "Est. 1995",
    accent: "green",
    to: "/gallery",
  },
  {
    img: "/media/course-sewing-technology-1600.webp",
    tag: "Sewing Tech",
    badge: "1 Year · NCVT",
    accent: "orange",
    to: "/courses",
  },
  {
    img: "/media/course-basic-cosmetology-1600.webp",
    tag: "Cosmetology",
    badge: "1 Year · NCVT",
    accent: "green",
    to: "/courses",
  },
  {
    img: "/media/course-draughtsman-civil-1600.webp",
    tag: "Draughtsman",
    badge: "2 Years · NCVT",
    accent: "blue",
    to: "/courses",
  },
];

const HERO_CORNERS = [
  {
    pos: "tl",
    src: "/media/logos/dgt.png",
    name: "Directorate General of Training",
    label: "NCVT affiliation",
    url: "https://dgt.gov.in",
  },
  {
    pos: "tr",
    src: "/media/logos/skill-india.png",
    name: "Skill India",
    label: "Ministry of Skill Development",
    url: "https://www.msde.gov.in",
  },
  {
    pos: "bl",
    src: "/media/logos/iti.png",
    name: "Industrial Training Institute",
    label: "Craftsmen Training Scheme",
    url: "https://dgt.gov.in/en/cts-details",
  },
  {
    pos: "br",
    src: "/media/logos/nielit.png",
    name: "NIELIT",
    label: "Accredited centre",
    url: "https://www.nielit.gov.in",
  },
] as const;

const HERO_PILLARS = [
  "NCVT Affiliated",
  "Government Recognized",
  "Placement Assistance",
  "Holistic Skill Development",
];

function Index() {
  const { tr } = useLang();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      video.pause();
      return;
    }
    video.muted = true;
    void video.play().catch(() => {
      // Autoplay may be deferred by browser power-saving; poster stays visible.
    });
  }, []);

  return (
    <>
      <section className="uh">
        <div className="uh-video-wrap" aria-hidden="true">
          {!videoFailed ? (
            <video
              ref={videoRef}
              className="uh-video"
              src={HERO_VIDEO_SRC}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onError={() => setVideoFailed(true)}
            />
          ) : (
            <img className="uh-video" src={HERO_FALLBACK_SRC} alt="" />
          )}
          <div className="uh-video-overlay" />
        </div>

        <div className="uh-corners">
          {HERO_CORNERS.map((m) => (
            <a
              key={m.pos}
              className={`uh-corner ${m.pos}`}
              href={m.url}
              target="_blank"
              rel="noreferrer"
              title={m.name}
              aria-label={tr(m.label)}
            >
              <img src={m.src} alt={m.name} />
            </a>
          ))}
        </div>

        <div className="uh-hero-wrap">
          <section className="uh-hero">
            <p className="uh-open">{tr("Admissions Open")}</p>
            <h1>
              <span className="m">{tr("Kaushal Se Rozgaar.")}</span>
              <span className="m accent">{tr("Rozgaar Se Ujjwal Bhavishya.")}</span>
            </h1>
            <p className="uh-quote">{tr("“Skilling Youth for a Brighter Tomorrow.”")}</p>
            <p className="uh-desc">
              {tr(
                "NCVT affiliated & Government recognized ITI in Lucknow since 1995 — jahan real workshops, modern tools aur experienced teachers ke saath aap apna career aur rozgaar build karte hain.",
              )}
            </p>
            <div className="uh-pillars" aria-label={tr("Why choose Unity ITI")}>
              {HERO_PILLARS.map((item) => (
                <span key={item} className="uh-pillar-chip">
                  {tr(item)}
                </span>
              ))}
            </div>
          </section>
        </div>
      </section>

      <section
        className="uh-marquee-section"
        aria-label={tr("Featured trades and campus highlights")}
      >
        <div className="uh-marquee-viewport">
          <div className="uh-marquee-track">
            {[0, 1].map((dup) => (
              <Fragment key={dup}>
                {FLOATING_CARDS.map((card, i) => (
                  <Link
                    key={`${dup}-${i}`}
                    to={card.to}
                    className={`uh-float-card accent-${card.accent}`}
                    aria-hidden={dup === 1 ? true : undefined}
                    tabIndex={dup === 1 ? -1 : undefined}
                  >
                    <img
                      src={card.img}
                      alt={dup === 0 ? tr(card.tag) : ""}
                      loading={dup === 0 ? "eager" : "lazy"}
                      decoding="async"
                    />
                    <div className="uh-float-shade" />
                    <span className="uh-float-badge">{tr(card.badge)}</span>
                    <div className="uh-float-foot">
                      <span className="uh-float-tag">{tr(card.tag)}</span>
                      <span className="uh-float-arrow" aria-hidden="true">
                        <ArrowUpRight size={15} />
                      </span>
                    </div>
                  </Link>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      <HomeSections />
    </>
  );
}
