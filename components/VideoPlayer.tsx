"use client";

import Image from "next/image";
import { useState } from "react";

export default function VideoPlayer({
  videoId,
  title,
  poster,
  start = 0,
  preload = false,
  label = "Watch the episode",
}: {
  videoId: string;
  title: string;
  poster?: string;
  start?: number;
  preload?: boolean;
  label?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}${start ? `&t=${start}s` : ""}`;

  if (playing) {
    return (
      <div className="video-frame" data-player-state="loaded">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1${start ? `&start=${start}` : ""}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={(event) => event.currentTarget.focus()}
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <a
      href={watchUrl}
      className="video-frame video-poster"
      aria-label={`${label}: ${title}`}
      data-player-state="poster"
      onClick={(event) => {
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        setPlaying(true);
      }}
    >
      {poster && (
        <Image
          src={poster}
          alt=""
          fill
          sizes="(min-width: 1024px) 850px, 100vw"
          className="object-cover"
          preload={preload}
        />
      )}
      <span className="video-play-label">
        <span className="play-triangle" aria-hidden="true" />
        {label}
      </span>
    </a>
  );
}
