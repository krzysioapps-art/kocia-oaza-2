import { MediaCardBadge } from "@/app/components/ui/MediaCard";

const statusLabels = {
    available: "Szuka domu",
    reserved: "Rezerwacja",
    adopted: "Ma dom",
    deceased: "Za tęczowym mostem",
    unknown: "Brak statusu",
};

export default function CatStatusBadge({ status }: { status?: string | null }) {
    const key = status && Object.hasOwn(statusLabels, status)
        ? status as keyof typeof statusLabels
        : "unknown";

    const tone = key === "available" ? "primary" : key === "reserved" ? "secondary" : key === "adopted" ? "tertiary" : undefined;
    return <MediaCardBadge tone={tone}>{statusLabels[key]}</MediaCardBadge>;
}
