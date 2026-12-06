import type { CatMedia } from "@/types/cat";

type OrderedMedia = Pick<CatMedia, "id" | "display_order" | "created_at">;

export function sortCatMedia<T extends OrderedMedia>(media: readonly T[]): T[] {
    return [...media].sort((a, b) =>
        (a.display_order ?? 0) - (b.display_order ?? 0) ||
        (a.created_at ?? "").localeCompare(b.created_at ?? "") ||
        a.id.localeCompare(b.id)
    );
}

export function labelCatMedia<T extends Pick<CatMedia, "media_type">>(
    catName: string | null | undefined,
    media: readonly T[],
) {
    const name = catName?.trim() || "Kot";
    let photoNumber = 0;
    let videoNumber = 0;

    return media.map((item) => ({
        ...item,
        label: item.media_type === "video"
            ? `${name} – film ${++videoNumber}`
            : `${name} – zdjęcie ${++photoNumber}`,
    }));
}
