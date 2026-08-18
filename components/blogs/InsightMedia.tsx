"use client";

import { toPublicMediaUrl } from "@/components/media/AutoplayLoopVideo";
import type { InsightPost } from "@/types/insight";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type InsightMediaProps = {
  post: InsightPost;
  alt: string;
  className?: string;
  /** Hover-to-play by default. `true` autoplays everywhere; `"mobile"` below 768px. */
  autoPlay?: boolean | "mobile";
};

export default function InsightMedia({
  post,
  alt,
  className = "caliber-insight-thumb",
  autoPlay = false,
}: InsightMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hoveredRef = useRef(false);
  const [autoPlayActive, setAutoPlayActive] = useState(autoPlay === true);

  useEffect(() => {
    if (autoPlay !== "mobile") {
      setAutoPlayActive(autoPlay === true);
      return;
    }
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setAutoPlayActive(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [autoPlay]);

  useEffect(() => {
    if (!autoPlayActive || !post.video) return;
    const video = videoRef.current;
    if (!video) return;

    const tryPlay = () => {
      if (!hoveredRef.current) void video.play().catch(() => {});
    };
    tryPlay();
    video.addEventListener("canplay", tryPlay);
    const onVis = () => {
      if (document.visibilityState === "visible") tryPlay();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      video.removeEventListener("canplay", tryPlay);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [autoPlayActive, post.video]);

  if (post.video) {
    const play = () => {
      void videoRef.current?.play().catch(() => {});
    };
    const pause = () => {
      videoRef.current?.pause();
    };

    return (
      <span
        className="caliber-insight-media"
        onMouseEnter={() => {
          hoveredRef.current = true;
          if (autoPlayActive) {
            pause();
          } else {
            play();
          }
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
          if (autoPlayActive) {
            play();
          } else {
            pause();
          }
        }}
      >
        <video
          ref={videoRef}
          className={className}
          autoPlay={autoPlayActive}
          muted
          loop
          playsInline
          preload={autoPlayActive ? "auto" : "metadata"}
          poster={post.image}
          width={post.imageWidth}
          height={post.imageHeight}
          aria-label={alt}
        >
          <source src={toPublicMediaUrl(post.video)} type="video/mp4" />
        </video>
      </span>
    );
  }

  return (
    <Image
      className={className}
      alt={alt}
      src={post.image}
      width={post.imageWidth}
      height={post.imageHeight}
    />
  );
}
