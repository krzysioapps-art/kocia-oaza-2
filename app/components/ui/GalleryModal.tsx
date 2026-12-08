"use client";

import { useState, useRef } from "react";
import ModalDialog from "@/app/components/ui/ModalDialog";
import type { Media } from "@/types/media";

export default function GalleryModal({ media, startIndex, returnFocusTo, onClose }: {
    media: Media[];
    startIndex: number;
    returnFocusTo: HTMLButtonElement;
    onClose: () => void;
}) {
    const startX = useRef(0);
    const [index, setIndex] = useState(startIndex);
    const current = media[index];
    if (!current) return null;

    const changeImage = (direction: number) => {
        setIndex((previous) => (previous + direction + media.length) % media.length);
    };

    return (
        <ModalDialog
            className="gallery-modal"
            aria-label="Galeria kota"
            onClose={onClose}
            returnFocusTo={returnFocusTo}
            closeOnBackdrop
            onKeyDown={(event) => {
                if (event.target instanceof HTMLVideoElement) return;
                if (event.key === "ArrowRight") changeImage(1);
                if (event.key === "ArrowLeft") changeImage(-1);
            }}
            onTouchStart={(event) => {
                startX.current = event.touches[0].clientX;
            }}
            onTouchEnd={(event) => {
                const offset = event.changedTouches[0].clientX - startX.current;
                if (Math.abs(offset) > 50) changeImage(offset < 0 ? 1 : -1);
            }}
        >
            {media.length > 1 && (
                <>
                    <button type="button" className="gallery-prev control-focus" onClick={() => changeImage(-1)} aria-label="Poprzedni element galerii">
                        ‹
                    </button>
                    <button type="button" className="gallery-next control-focus" onClick={() => changeImage(1)} aria-label="Następny element galerii">
                        ›
                    </button>
                </>
            )}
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
            <button type="button" className="gallery-close control-focus" onClick={onClose} aria-label="Zamknij galerię" data-dialog-focus>
                ✕
            </button>
            <div className="gallery-counter" aria-live="polite">
                {index + 1} / {media.length}
            </div>
        </ModalDialog>
    );
}
