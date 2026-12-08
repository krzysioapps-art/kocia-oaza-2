import MediaCard, { MediaCardBadge } from "@/app/components/ui/MediaCard";
import styles from "./FundraiserCard.module.css";

export type FundraiserCardData = {
    slug: string;
    title: string;
    imageUrl: string | null;
    daysLeft: number | null;
    stats: {
        paymentsCount: number;
        amount: number;
        percentage: number;
        amountLeft: number;
        target: number;
    } | null;
};

const currency = new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
});

export default function FundraiserCard({ fundraiser, className = "", detailed = false }: {
    fundraiser: FundraiserCardData;
    className?: string;
    detailed?: boolean;
}) {
    const { slug, title, imageUrl, daysLeft, stats } = fundraiser;
    const progress = stats ? Math.round(Math.max(0, Math.min(stats.percentage, 100))) : 0;
    const deadline = daysLeft === null ? null : daysLeft === 1 ? "Został 1 dzień" : `Zostało ${daysLeft} dni`;

    return (
        <MediaCard
            href={`https://www.ratujemyzwierzaki.pl/en/${slug}`}
            external
            image={imageUrl}
            title={title}
            as="h3"
            badge={deadline && <MediaCardBadge>{deadline}</MediaCardBadge>}
            action={detailed ? "Wesprzyj zbiórkę" : "Zobacz zbiórkę"}
            className={className}
        >
            {stats ? (
                <>
                    <dl className={styles.amounts}>
                        <div>
                            <dt className="type-caption">Zebrano</dt>
                            <dd className="type-card">{currency.format(stats.amount)}</dd>
                        </div>
                        <div>
                            <dt className="type-caption">Cel zbiórki</dt>
                            <dd>{currency.format(stats.target)}</dd>
                        </div>
                    </dl>
                    <div className={styles.progress} role="progressbar"
                        aria-label="Realizacja celu zbiórki" aria-valuenow={progress}
                        aria-valuetext={`${Math.round(stats.percentage)}% celu`}>
                        <div className={styles.progressBar} style={{ width: `${progress}%` }} />
                    </div>
                    {detailed && (
                        <p className="type-caption">
                            Wpłaty: {stats.paymentsCount} · Pozostało: {currency.format(stats.amountLeft)}
                        </p>
                    )}
                </>
            ) : detailed && <p className="type-caption">Nie udało się pobrać aktualnych danych zbiórki.</p>}
        </MediaCard>
    );
}
