import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const VIDEO_SRC =
  "/media/videos/ITI%20Students%20Deserve%20the%20Same%20Respect%20as%20IIT%20Students,%20PM%20Modi%20Calls%20to%20End%20Stigma%20in%20Lucknow%20-%20Republic%20World%20(1080p,%20h264).mp4";

export function PmVideoPopup() {
  const { tr } = useLang();
  const [open, setOpen] = useState(false);
  const videoEl = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 6000);

    return () => window.clearTimeout(timer);
  }, []);

  const attemptPlay = useCallback((video: HTMLVideoElement | null) => {
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = false;
    void video.play().catch(() => {
      // Browser blocked unmuted autoplay before user gesture; fall back to muted autoplay.
      video.muted = true;
      void video.play().catch(() => {
        /* user can press play in controls */
      });
    });
  }, []);

  const setVideoRef = useCallback(
    (video: HTMLVideoElement | null) => {
      videoEl.current = video;
      attemptPlay(video);
    },
    [attemptPlay],
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="pm-video-dialog">
        <div className="pm-video-head">
          <span className="pm-video-pill">{tr("Skill India · Lucknow")}</span>
          <DialogTitle className="pm-video-title">
            {tr("ITI Students Deserve the Same Respect as IIT Students")}
          </DialogTitle>
          <DialogDescription className="pm-video-desc">
            {tr("PM Modi calls to end stigma around ITI education in Lucknow.")}
          </DialogDescription>
        </div>

        <div className="pm-video-frame">
          <video
            ref={setVideoRef}
            src={VIDEO_SRC}
            controls
            autoPlay
            playsInline
            preload="metadata"
            onLoadedData={() => {
              if (videoEl.current?.paused) attemptPlay(videoEl.current);
            }}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
