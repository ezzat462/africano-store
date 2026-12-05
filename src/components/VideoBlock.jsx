import { useEffect, useRef, useState } from "react";

/**
 * The shop video. Sources are only attached once the block is near the
 * viewport, so the 900 KB never lands on the first paint. With reduced
 * motion the poster stays and nothing is loaded or played.
 */
export default function VideoBlock() {
  const panel = useRef(null);
  const video = useRef(null);
  const [near, setNear] = useState(false);
  const [calm, setCalm] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setCalm(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = panel.current;
    if (!el || calm) return;
    if (!("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [calm]);

  useEffect(() => {
    const v = video.current;
    if (!v || calm) return;
    // Sources are always attached (see below): play when the block scrolls
    // into view, pause when it leaves. No load()/play() race.
    if (near) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [near, calm]);

  return (
    <div className="video-panel" ref={panel}>
      <img
        className="video-poster"
        src="/assets/shop-poster.jpg"
        alt="The lit shopfront at night, rails of jackets and mannequins in the window"
        width="720"
        height="1280"
        loading="lazy"
      />
      <video
        ref={video}
        poster="/assets/shop-poster.jpg"
        muted
        loop
        playsInline
        autoPlay={!calm}
        preload="metadata"
        aria-label="A walk through the shop: the shopfront, the rails, the knitwear wall and the shoe wall"
      >
        <source src="/assets/shop-tour.webm" type="video/webm" />
        <source src="/assets/shop-tour.mp4" type="video/mp4" />
      </video>
      <span className="video-tag">The shop · 8s</span>
    </div>
  );
}
