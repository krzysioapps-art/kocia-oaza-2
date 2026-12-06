import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type DashboardPageHeaderProps = {
    title: string;
    description?: string;
    back?: { href: string; label: string };
    children?: ReactNode;
};

export default function DashboardPageHeader({
    title,
    description,
    back,
    children,
}: DashboardPageHeaderProps) {
    return (
        <header className="dashboard-header">
            {back && (
                <Link href={back.href} className="dashboard-header__back control-focus">
                    <ArrowLeft size={16} aria-hidden="true" />
                    {back.label}
                </Link>
            )}
            <div className="dashboard-header__row">
                <div className="dashboard-header__intro">
                    <h1 className="type-title">{title}</h1>
                    {description && <p className="type-body">{description}</p>}
                </div>
                {children && <div className="dashboard-header__actions">{children}</div>}
            </div>
        </header>
    );
}
