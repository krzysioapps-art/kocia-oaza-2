import type { ReactNode } from "react";

import styles from "./StatusPanel.module.css";

type StatusPanelProps = {
    title: string;
    description?: string;
    as?: "h1" | "h2";
    error?: boolean;
    children?: ReactNode;
};

export default function StatusPanel({
    title,
    description,
    as: Heading = "h2",
    error,
    children,
}: StatusPanelProps) {
    return (
        <div className={`card-base ${styles.panel}`}>
            <div className={styles.copy} role={error ? "alert" : undefined}>
                <Heading className={Heading === "h1" ? "type-title" : "type-section"}>{title}</Heading>
                {description && <p className="type-body">{description}</p>}
            </div>
            {children && <div className={styles.actions}>{children}</div>}
        </div>
    );
}

export function PublicStatusPage(props: Omit<StatusPanelProps, "as">) {
    return (
        <main className={styles.publicPage}>
            <StatusPanel {...props} as="h1" />
        </main>
    );
}
