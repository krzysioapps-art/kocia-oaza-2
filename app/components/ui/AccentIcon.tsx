import type { ReactNode } from "react";

export type AccentVariant = "primary" | "secondary" | "tertiary";

export default function AccentIcon({ children, variant, tinted = false, large = false }: {
    children: ReactNode;
    variant?: AccentVariant;
    tinted?: boolean;
    large?: boolean;
}) {
    return (
        <span className="accent-icon" data-accent={variant} data-tinted={tinted || undefined}
            data-large={large || undefined} aria-hidden="true">
            {children}
        </span>
    );
}
