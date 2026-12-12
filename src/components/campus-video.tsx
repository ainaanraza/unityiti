import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
const fullVideo = { url: "/media/files/unity-campus-1080.mp4" };
const smallVideo = { url: "/media/files/unity-campus-720.mp4" };
const fullWebm = { url: "/media/files/unity-campus-1080.webm" };
const smallWebm = { url: "/media/files/unity-campus-720.webm" };
const poster = { url: "/media/files/unity-campus-poster.webp" };

export function CampusVideo({ variant = "band" }: { variant?: "band" | "inline" }) {
  const { tr } = useLang();
  const [source, setSource] = useState<string>();
  const state = useRef({
    video: null as HTMLVideoElement | null,
    visible: false,
    prepared: false,
    tries: 0,
    timer: undefined as ReturnType<typeof setTimeout> | undefined,
    observers: [] as IntersectionObserver[],
  });

  const stop = () => {
    if (state.current.timer) clearTimeout(state.current.timer);
    state.current.timer = undefined;
  };

  const tryPlay = () => {
    const video = state.current.video;
    if (!video || !state.current.visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true;
    void video.play().catch(() => {
      // A play() can be cancelled by a competing pause()/load. Retry while still on screen.
      if (state.current.tries++ < 10 && state.current.visible && !state.current.timer) {
        state.current.timer = setTimeout(() => { state.current.timer = undefined; tryPlay(); }, 200);
      }
    });
  };

  const prepareSource = (video: HTMLVideoElement) => {
    if (state.current.prepared) return;
    state.current.prepared = true;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const lighter = window.matchMedia("(max-width: 760px)").matches || connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? "");
    const supportsWebm = video.canPlayType('video/webm; codecs="vp9, opus"') !== "";
    setSource(supportsWebm ? (lighter ? smallWebm.url : fullWebm.url) : (lighter ? smallVideo.url : fullVideo.url));
  };

  const setVideo = useCallback((video: HTMLVideoElement | null) => {
    const s = state.current;
    if (s.video === video) return;
    s.observers.forEach((o) => o.disconnect());
    s.observers = [];
    s.video = video;
    if (!video) return;
    video.muted = true;

    const prepare = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      prepareSource(video);
      prepare.disconnect();
    }, { rootMargin: "700px 0px" });

    const playback = new IntersectionObserver(([entry]) => {
      s.visible = !!entry?.isIntersecting;
      if (s.visible) {
        s.tries = 0;
        prepareSource(video);
        tryPlay();
      } else {
        stop();
        video.pause();
      }
    }, { threshold: 0.15 });

    prepare.observe(video);
    playback.observe(video);
    s.observers = [prepare, playback];
  }, []);

  useEffect(() => {
    const video = state.current.video;
    if (video) state.current.visible = video.getBoundingClientRect().bottom > 0;
    tryPlay();
    return () => {
      stop();
      state.current.observers.forEach((o) => o.disconnect());
      state.current.observers = [];
      state.current.video?.pause();
    };
  }, []);

  return <section className={`campus-video-band ${variant === "inline" ? "is-inline" : "is-band"}`} aria-label={tr("Unity ITI campus video")}>
    <video ref={setVideo} src={source} poster={poster.url} autoPlay muted loop playsInline preload="metadata"
      onCanPlay={tryPlay} onLoadedData={tryPlay} aria-label={tr("Unity ITI campus video")} />
  </section>;
}
