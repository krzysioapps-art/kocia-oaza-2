"use client";

import { useState } from "react";
import GalleryModal from "@/app/components/ui/GalleryModal";
import type { Media } from "@/types/media";

export default function CatMedia({ media }: { media: Media[] }) {
  const [active, setActive] = useState<{ index: number; trigger: HTMLButtonElement } | null>(null);
  if (media.length === 0) return null;

  return (
    <>
      <div className="cat-media__grid">
        {media.map((item, index) => (
          <button
            type="button"
            key={item.id}
            className="cat-media__item control-focus"
            aria-label={`${item.media_type === "video" ? "Odtwórz" : "Powiększ"}: ${item.label}`}
            onClick={(event) => setActive({ index, trigger: event.currentTarget })}
          >
            {item.media_type === "video" ? (
              <>
                <video
                  src={item.url.replace("/image/upload/", "/video/upload/")}
                  muted
                  playsInline
                  preload="metadata"
                  className="cat-video"
                  aria-label={item.label}
                />
                <div className="video-overlay">
                  <span className="play-icon" />
                </div>
              </>
            ) : (
              <img src={item.url} alt={item.label} />
            )}
          </button>
        ))}
      </div>

      {active && (
        <GalleryModal
          media={media}
          startIndex={active.index}
          returnFocusTo={active.trigger}
          onClose={() => setActive(null)}
        />
      )}
    </>
  );
}
