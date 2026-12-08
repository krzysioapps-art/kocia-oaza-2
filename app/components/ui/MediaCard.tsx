import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import styles from "./MediaCard.module.css";

export function MediaCardBadge({ children, tone }: {
    children: ReactNode;
    tone?: "primary" | "secondary" | "tertiary";
}) {
    return <span className={styles.badge} data-tone={tone}>{children}</span>;
}

export default function MediaCard({ href, external, image, imageAlt = "", monochrome, title,
    as: Heading = "h2", badge, action, className = "", children }: {
    href: string;
    external?: boolean;
    image?: string | null;
    imageAlt?: string;
    monochrome?: boolean;
    title: string;
    as?: "h2" | "h3";
    badge?: ReactNode;
    action: string;
    className?: string;
    children?: ReactNode;
}) {
    return (
        <Link
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={`${styles.card} ${className} control-focus`}
            data-media-card
        >
            <div className={styles.photo} data-card-photo>
                {image && <Image src={image} alt={imageAlt} fill unoptimized data-monochrome={monochrome || undefined} />}
                {badge && <div className={styles.photoBadge}>{badge}</div>}
            </div>
            <div className={styles.body} data-card-body>
                <Heading className={`${styles.title} type-card`}>{title}</Heading>
                {children}
                <div className={`${styles.action} type-caption`} data-card-action>
                    {action} <ArrowRight size={16} aria-hidden="true" />
                </div>
            </div>
        </Link>
    );
}

export function MediaCardSkeleton({ className = "" }: { className?: string }) {
    return (
        <div className={`${styles.card} ${className}`} aria-hidden="true" data-media-card data-skeleton-card>
            <div className={styles.photo} data-card-photo>
                <div className={styles.photoBadge}>
                    <span className={`${styles.placeholder} ${styles.skeletonBadge}`} />
                </div>
            </div>
            <div className={styles.body} data-card-body>
                <span className={`${styles.placeholder} ${styles.skeletonName}`} />
                <span className={`${styles.placeholder} ${styles.skeletonMeta}`} />
                <div className={styles.skeletonCopy}>
                    <span className={styles.placeholder} />
                    <span className={styles.placeholder} />
                </div>
                <div className={styles.action} data-card-action>
                    <span className={`${styles.placeholder} ${styles.skeletonAction}`} />
                </div>
            </div>
        </div>
    );
}
