import { ArrowRight, type LucideIcon } from "lucide-react";

import AccentIcon, { type AccentVariant } from "./AccentIcon";
import Card from "./Card";
import "@/app/style/ui/info-cards.css";

type InfoCard = {
    icon: LucideIcon;
    title: string;
    description: React.ReactNode;
    variant: AccentVariant;
    action?: { href: string; label: string; newTab?: boolean };
};

export function InfoCard({ icon: Icon, title, description, variant, action, centered = false }: InfoCard & {
    centered?: boolean;
}) {
    return (
        <Card
            href={action?.href}
            target={action?.newTab ? "_blank" : undefined}
            rel={action?.newTab ? "noopener noreferrer" : undefined}
            className={`card-base info-card variant--${variant}${centered ? " info-card--center" : ""}${action ? " control-focus" : ""}`}
        >
            <AccentIcon><Icon size={24} /></AccentIcon>
            <h3 className="type-card">{title}</h3>
            <p className="type-body">{description}</p>
            {action && (
                <span className="info-card__action">
                    {action.label}
                    <ArrowRight size={16} aria-hidden="true" />
                </span>
            )}
        </Card>
    );
}

export default function InfoCards({
    items,
    columns = 3,
}: {
    items: readonly InfoCard[];
    columns?: 2 | 3;
}) {
    const gridClass = columns === 2 ? "grid-2 grid-2--responsive" : "grid-3";

    return (
        <div className={`${gridClass} info-card-grid`}>
            {items.map((item) => <InfoCard key={item.title} {...item} />)}
        </div>
    );
}
