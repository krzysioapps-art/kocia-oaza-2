import { ArrowRight, type LucideIcon } from "lucide-react";

import Card from "./Card";
import "@/app/style/ui/info-cards.css";

type InfoCard = {
    icon: LucideIcon;
    title: string;
    description: React.ReactNode;
    variant: "primary" | "secondary" | "tertiary";
    action?: { href: string; label: string; newTab?: boolean };
};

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
            {items.map(({ icon: Icon, title, description, variant, action }) => (
                <Card
                    key={title}
                    href={action?.href}
                    target={action?.newTab ? "_blank" : undefined}
                    rel={action?.newTab ? "noopener noreferrer" : undefined}
                    className={`card-base info-card variant--${variant}${action ? " control-focus" : ""}`}
                >
                    <span className="info-card__icon variant__icon">
                        <Icon size={24} aria-hidden="true" />
                    </span>
                    <h3 className="type-card">{title}</h3>
                    <p className="type-body">{description}</p>
                    {action && (
                        <span className="info-card__action">
                            {action.label}
                            <ArrowRight size={16} aria-hidden="true" />
                        </span>
                    )}
                </Card>
            ))}
        </div>
    );
}
