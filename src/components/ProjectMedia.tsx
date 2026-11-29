import { useEffect, useRef, useState } from "react";

type Props = {
  video?: string;
  poster?: string;
  image?: string;
  alt: string;
};

function ProjectMedia({ video, poster, image, alt }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduce] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  // play only while the video is on screen
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  if (video) {
    return (
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        controls={reduce} // reduced motion: no autoplay, show controls instead
        aria-label={alt}
        className="h-full w-full object-cover"
      >
        <source src={video} type="video/mp4" />
      </video>
    );
  }

  if (image) {
    return (
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center font-mono text-[11px] uppercase tracking-[0.06em] text-line-strong">
      Demo coming soon
    </div>
  );
}

export default ProjectMedia;
