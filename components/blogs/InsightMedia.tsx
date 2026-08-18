"use client";

import AutoplayLoopVideo from "@/components/media/AutoplayLoopVideo";
import type { InsightPost } from "@/types/insight";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type InsightMediaProps = {
  post: InsightPost;
  alt: string;
  className?: string;
  /** Hover-to-play by default. `"mobile"` autoplays below 768px. */
  autoPlay?: boolean | "mobile";
};

export default function InsightMedia({
  post,
  alt,
  className = "caliber-insight-thumb",
  autoPlay = false,
}: InsightMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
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

  if (post.video) {
    const play = () => {
      void videoRef.current?.play();
    };
    const pause = () => {
      videoRef.current?.pause();
    };

    if (autoPlayActive) {
      return (
        <span className="caliber-insight-media">
          <AutoplayLoopVideo
            className={className}
            poster={post.image}
            width={post.imageWidth}
            height={post.imageHeight}
            sources={[{ src: post.video, type: "video/mp4" }]}
            aria-label={alt}
          />
        </span>
      );
    }

    return (
      <span
        className="caliber-insight-media"
        onMouseEnter={play}
        onMouseLeave={pause}
      >
        <video
          ref={videoRef}
          className={className}
          muted
          loop
          playsInline
          preload="metadata"
          poster={post.image}
          width={post.imageWidth}
          height={post.imageHeight}
          aria-label={alt}
        >
          <source src={post.video} type="video/mp4" />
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

