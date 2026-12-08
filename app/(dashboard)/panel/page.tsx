import AccentIcon from "@/app/components/ui/AccentIcon";
import Link from "next/link";
import { ArrowRight, Cat, ClipboardList } from "lucide-react";

import DashboardPageHeader from "./DashboardPageHeader";

const dashboardCards = [
    {
        href: "/panel/koty",
        title: "Koty",
        description: "Dodawaj i edytuj profile kotów oraz ich zdjęcia.",
        icon: Cat,
        variant: "primary",
    },
    {
        href: "/panel/zgloszenia",
        title: "Zgłoszenia",
        description: "Przeglądaj formularze adopcyjne i zgłoszenia do domów tymczasowych.",
        icon: ClipboardList,
        variant: "secondary",
    },
];

export default function DashboardHomePage() {
    return (
        <main className="container dashboard-page">
            <DashboardPageHeader title="Panel administracyjny" />

            <div className="grid-2 grid-2--responsive dashboard-home__grid">
                {dashboardCards.map(({ href, title, description, variant, icon: Icon }) => (
                    <Link
                        key={href}
                        href={href}
                        className={`card card-base variant--${variant} dashboard-home-card control-focus`}
                    >
                        <AccentIcon large>
                            <Icon size={22} aria-hidden="true" />
                        </AccentIcon>
                        <div className="dashboard-home-card__text">
                            <h2 className="type-card">{title}</h2>
                            <p className="type-body">{description}</p>
                        </div>
                        <ArrowRight size={18} className="dashboard-home-card__arrow" aria-hidden="true" />
                    </Link>
                ))}
            </div>
        </main>
    );
}
