
"use client";

import { useState } from "react";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { labelCatMedia, sortCatMedia } from "@/lib/utils/catMedia";
import type { CatMedia } from "@/types/cat";

type Props = {
    catId: string;
    catName: string | null;
    initialMedia: CatMedia[];
};

export default function CatMediaManager({
    catId,
    catName,
    initialMedia,
}: Props) {
    const [media, setMedia] = useState(() => sortCatMedia(initialMedia));
    const [uploading, setUploading] = useState(false);
    const [moving, setMoving] = useState(false);
    const [error, setError] = useState("");
    const labeledMedia = labelCatMedia(catName, media);

    async function uploadFiles(files: FileList | null) {
        if (!files?.length) {
            return;
        }

        setUploading(true);
        setError("");

        const filesArray = Array.from(files);

        try {
            for (let index = 0; index < filesArray.length; index++) {
                const file = filesArray[index];

                try {
                    const uploadResult = await uploadToCloudinary(
                        file,
                        catId
                    );

                    const mediaType = file.type.startsWith("video/")
                        ? "video"
                        : "image";

                    // Pierwszy plik jest głównym tylko wtedy,
                    // gdy kot nie ma jeszcze żadnego medium.
                    const shouldBePrimary =
                        media.length === 0 && index === 0;

                    const response = await fetch("/api/cat-media", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            cat_id: catId,
                            media_type: mediaType,
                            url: uploadResult.url,
                            cloudinary_public_id:
                                uploadResult.public_id,
                            is_primary: shouldBePrimary,
                        }),
                    });

                    const result = await response.json();

                    if (!response.ok) {
                        throw new Error(
                            result.error ??
                                "Nie udało się zapisać medium"
                        );
                    }

                    setMedia((current) => sortCatMedia([...current, result.media]));
                } catch (fileError) {
                    console.error(
                        `Błąd uploadu pliku ${file.name}:`,
                        fileError
                    );

                    throw fileError;
                }
            }
        } catch (error) {
            console.error(error);

            setError(
                error instanceof Error
                    ? error.message
                    : "Błąd uploadu"
            );
        } finally {
            setUploading(false);
        }
    }

    async function updateMedia(
        id: string,
        payload: Partial<CatMedia>
    ) {
        try {
            const response = await fetch(
                `/api/cat-media/${id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(payload),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error ?? "Błąd zapisu"
                );
            }

            if (payload.is_primary) {
                setMedia((current) =>
                    current.map((item) => ({
                        ...item,
                        is_primary: item.id === id,
                    }))
                );
            } else {
                setMedia((current) =>
                    current.map((item) =>
                        item.id === id
                            ? {
                                  ...item,
                                  ...result.media,
                              }
                            : item
                    )
                );
            }
        } catch (error) {
            console.error(error);

            setError(
                error instanceof Error
                    ? error.message
                    : "Nie udało się zapisać zmian."
            );
        }
    }

    async function removeMedia(item: CatMedia) {
        const confirmed = window.confirm(
            "Usunąć to zdjęcie?"
        );

        if (!confirmed) {
            return;
        }

        try {
            const response = await fetch(
                `/api/cat-media/${item.id}`,
                {
                    method: "DELETE",
                }
            );

            if (!response.ok) {
                const result = await response.json();

                throw new Error(
                    result.error ?? "Błąd usuwania"
                );
            }

            setMedia((current) =>
                current.filter(
                    (mediaItem) =>
                        mediaItem.id !== item.id
                )
            );
        } catch (error) {
            console.error(error);

            setError(
                error instanceof Error
                    ? error.message
                    : "Nie udało się usunąć zdjęcia."
            );
        }
    }

    async function move(index: number, direction: -1 | 1) {
        const target = index + direction;
        if (moving || uploading || target < 0 || target >= media.length) return;

        const next = [...media];
        [next[index], next[target]] = [next[target], next[index]];

        const normalized = next.map((item, display_order) => ({ ...item, display_order }));
        setMedia(normalized);
        setError("");
        setMoving(true);

        try {
            const results = await Promise.allSettled(
                normalized.map((item) => fetch(`/api/cat-media/${item.id}`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ display_order: item.display_order }),
                })),
            );

            if (results.some((result) => result.status === "rejected" || !result.value.ok)) {
                const response = await fetch(`/api/cat-media?cat_id=${encodeURIComponent(catId)}`, {
                    cache: "no-store",
                });
                if (!response.ok) throw new Error("Nie udało się odczytać kolejności.");

                const { media: savedMedia }: { media: CatMedia[] } = await response.json();
                setMedia(sortCatMedia(savedMedia));
                setError("Nie udało się zapisać całej kolejności. Wyświetlam kolejność zapisaną w panelu.");
            }
        } catch (error) {
            console.error(error);
            setMedia(media);
            setError("Nie udało się potwierdzić kolejności. Odśwież stronę przed kolejną zmianą.");
        } finally {
            setMoving(false);
        }
    }

    return (
        <div className="media-manager">
            <div className="media-manager__upload">
                <label className="button button--primary button--large media-upload-button">
                    {uploading
                        ? "Przesyłanie..."
                        : "+ Dodaj zdjęcia / wideo"}

                    <input
                        type="file"
                        accept="image/*,video/*"
                        multiple
                        disabled={uploading || moving}
                        onChange={(event) =>
                            uploadFiles(
                                event.target.files
                            )
                        }
                    />
                </label>

                <span>
                    Możesz wybrać kilka plików. Teksty alternatywne zdjęć są nadawane automatycznie.
                </span>
            </div>

            {error && (
                <div className="cats-admin-error">
                    {error}
                </div>
            )}

            <div className="media-manager__grid">
                {labeledMedia.map((item, index) => (
                    <article
                        key={item.id}
                        className="media-card"
                    >
                        <div className="media-card__preview">
                            {item.media_type === "video" ? (
                                <video
                                    src={item.url}
                                    controls
                                    aria-label={item.label}
                                />
                            ) : (
                                <img
                                    src={item.url}
                                    alt={item.label}
                                />
                            )}

                            {item.is_primary && (
                                <span className="media-card__primary">
                                    Główne
                                </span>
                            )}
                        </div>

                        <div className="media-card__body">
                            <p className="type-caption">{item.label}</p>

                            <div className="media-card__actions">
                                {!item.is_primary && (
                                    <button
                                        type="button"
                                        className="button button--outline-primary"
                                        disabled={moving || uploading}
                                        onClick={() =>
                                            updateMedia(
                                                item.id,
                                                {
                                                    is_primary:
                                                        true,
                                                }
                                            )
                                        }
                                    >
                                        Ustaw główne
                                    </button>
                                )}

                                <div className="media-order">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            move(
                                                index,
                                                -1
                                            )
                                        }
                                        disabled={moving || uploading || index === 0}
                                        aria-label={`Przesuń wcześniej: ${item.label}`}
                                    >
                                        ←
                                    </button>

                                    <span>
                                        {index + 1}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            move(
                                                index,
                                                1
                                            )
                                        }
                                        disabled={moving || uploading || index === media.length - 1}
                                        aria-label={`Przesuń później: ${item.label}`}
                                    >
                                        →
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    className="media-delete"
                                    disabled={moving || uploading}
                                    onClick={() =>
                                        removeMedia(
                                            item
                                        )
                                    }
                                >
                                    Usuń
                                </button>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {media.length === 0 && (
                <div className="media-manager__empty">
                    Ten kot nie ma jeszcze żadnych
                    zdjęć.
                </div>
            )}
        </div>
    );
}
