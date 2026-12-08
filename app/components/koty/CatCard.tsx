import { Clock3, Mars, Venus } from "lucide-react";
import MediaCard from "@/app/components/ui/MediaCard";

import { formatAge } from "@/lib/utils/formatAge";
import { getWaitingLabel } from "@/lib/utils/getWaitingLabel";

import CatStatusBadge from "./CatStatusBadge";
import styles from "./CatCard.module.css";

export type CatCardData = {
    name: string;
    slug: string;
    image: string;
    status?: string | null;
    gender?: string | null;
    birth_date?: string | null;
    arrival_date?: string | null;
    tags?: string[] | null;
    description?: string | null;
};

export default function CatCard({ cat, as = "h2", className = "" }: {
    cat: CatCardData;
    as?: "h2" | "h3";
    className?: string;
}) {
    const age = formatAge(cat.birth_date);
    const waiting = cat.status === "available" ? getWaitingLabel(cat.arrival_date) : null;

    return (
        <MediaCard
            href={`/koty/${cat.slug}`}
            image={cat.image}
            imageAlt={cat.name}
            monochrome={cat.status === "deceased"}
            title={cat.name}
            as={as}
            badge={<CatStatusBadge status={cat.status} />}
            action="Zobacz profil"
            className={className}
        >
            {(cat.gender || age) && (
                <div className={`${styles.meta} type-caption`}>
                    {cat.gender === "male" && <span><Mars size={14} aria-hidden="true" /> Kocurek</span>}
                    {cat.gender === "female" && <span><Venus size={14} aria-hidden="true" /> Kotka</span>}
                    {age && <span>{age}</span>}
                </div>
            )}

            {waiting && (
                <span className={`${styles.waiting} type-caption`}>
                    <Clock3 size={14} aria-hidden="true" />
                    {waiting}
                </span>
            )}

            {Boolean(cat.tags?.length) && (
                <div className={styles.tags}>
                    {cat.tags?.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}
                </div>
            )}

            {cat.description && <p className={`${styles.description} type-caption`}>{cat.description}</p>}
        </MediaCard>
    );
}

export { MediaCardSkeleton as CatCardSkeleton } from "@/app/components/ui/MediaCard";
