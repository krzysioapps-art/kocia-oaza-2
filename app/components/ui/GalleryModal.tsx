"use client";

import { useCallback, useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import type { Media } from "@/types/media";

export default function GalleryModal({
    media,
    startIndex,
    onClose,
}: {
    media: Media[];
    startIndex: number;
    onClose: () => void;
}) {
    const startX = useRef(0);
    const [index, setIndex] = useState(startIndex);
    const next = useCallback(() => setIndex((i) => (i + 1) % media.length), [media.length]);
    const prev = useCallback(() =>
        setIndex((i) => (i - 1 + media.length) % media.length), [media.length]);

    const handleTouchStart = (e: React.TouchEvent) => {
        startX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        const endX = e.changedTouches[0].clientX;

        if (endX - startX.current > 50) prev();
        if (startX.current - endX > 50) next();
    };



    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowRight") next();
            if (e.key === "ArrowLeft") prev();
        };

        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [onClose, next, prev]);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, []);

    const current = media[index];
    if (typeof document === "undefined" || !current) return null;

    return createPortal(
        <div className="gallery-backdrop" onClick={onClose}>
            <div
                className="gallery-modal"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onClick={(e) => e.stopPropagation()}
            >
                <button className="gallery-close" onClick={onClose} aria-label="Zamknij galerię">
                    ✕
                </button>

                <button className="gallery-prev" onClick={prev} aria-label="Poprzedni element galerii">
                    ‹
                </button>

                <button className="gallery-next" onClick={next} aria-label="Następny element galerii">
                    ›
                </button>

                {/* MEDIA */}
                {current.media_type === "video" ? (
                    <video
                        src={current.url.replace("/image/upload/", "/video/upload/")}
                        controls
                        autoPlay
                        playsInline
                        aria-label={current.label}
                    />
                ) : (
                    <img src={current.url} alt={current.label} />
                )}
                <div className="gallery-counter">
                    {index + 1} / {media.length}
                </div>
            </div>

        </div>,
        document.body
    );
}
