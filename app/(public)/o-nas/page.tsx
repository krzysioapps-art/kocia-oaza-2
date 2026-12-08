import AccentIcon from "@/app/components/ui/AccentIcon";
import type { Metadata } from "next";

import {
    AlertTriangle,
    ArrowRight,
    Heart,
    Leaf,
    Mail,
    MapPin,
    Phone,
    ShieldCheck,
    Stethoscope,
    Target,
    TrendingUp,
    Users,
} from "lucide-react";

import Button from "@/app/components/ui/Button";
import Card from "@/app/components/ui/Card";
import InfoCards from "@/app/components/ui/InfoCards";
import PageIntro from "@/app/components/ui/PageIntro";
import Section from "@/app/components/ui/Section";

import "./o-nas.css";

export const metadata: Metadata = {
    title: "O nas | Kocia Oaza",
    description:
        "Poznaj misję Kociej Oazy. Pomagamy bezdomnym kotom, organizujemy adopcje i wspieramy odpowiedzialną opiekę nad zwierzętami w Warszawie.",
    alternates: {
        canonical: "https://kocia-oaza.pl/o-nas",
    },
    openGraph: {
        title: "O nas | Kocia Oaza",
        description:
            "Dowiedz się kim jesteśmy, jak pomagamy kotom i jakie wartości stoją za Kocią Oazą.",
        url: "https://kocia-oaza.pl/o-nas",
        siteName: "Kocia Oaza",
        locale: "pl_PL",
        type: "website",
    },
};

const helpAction = { href: "/jak-pomagamy", label: "Jak pomagamy" };

const mission = [
    { icon: Target, text: "Ograniczanie bezdomności kotów i poprawa ich dobrobytu", variant: "primary" },
    { icon: Stethoscope, text: "Kastracja jako najskuteczniejsza forma pomocy", variant: "secondary" },
    { icon: AlertTriangle, text: "Ratowanie kotów chorych i porzuconych", variant: "tertiary" },
    { icon: Leaf, text: "Opieka nad kotami wolno żyjącymi", variant: "primary" },
    { icon: Users, text: "Niewielkie stowarzyszenie z rosnącym zasięgiem", variant: "secondary" },
    { icon: Heart, text: "Budowanie relacji między ludźmi a zwierzętami", variant: "tertiary" },
] as const;

const values = [
    {
        title: "Odpowiedzialna pomoc",
        description: "Każdemu kotu poświęcamy tyle czasu, ile potrzebuje.",
        icon: Heart,
        variant: "primary",
    },
    {
        title: "Realna zmiana",
        description: "Skupiamy się na działaniach, które naprawdę działają.",
        icon: TrendingUp,
        variant: "secondary",
    },
    {
        title: "Dopasowane adopcje",
        description: "Każdy kot trafia do odpowiedniego domu.",
        icon: ShieldCheck,
        variant: "tertiary",
    },
] as const;

const contacts = [
    { icon: Mail, text: "kocia.oaza@gmail.com", href: "mailto:kocia.oaza@gmail.com" },
    { icon: Phone, text: "515 621 000", href: "tel:+48515621000" },
    { icon: MapPin, text: "Warszawa" },
];

export default function AboutPage() {
    return (
        <main className="about-page">
            <PageIntro title="O nas" description="Poznaj naszą misję i wartości." action={helpAction} />

            <Section className="guide-section">
                <Section.Header>
                    <h2 className="type-section">Kim jesteśmy?</h2>
                </Section.Header>

                <Section.Content>
                    <div className="about-intro__content type-body">
                        <p>
                            Kocia Oaza to inicjatywa tworzona z miłości do zwierząt. Ratujemy koty
                            przed bezdomnością i pomagamy im znaleźć <strong>bezpieczne, kochające domy</strong>.
                        </p>
                        <p>
                            Łączymy koty potrzebujące pomocy z ludźmi, którzy są gotowi dać im opiekę
                            i stabilność. Każde zwierzę zasługuje na szansę na spokojne życie.
                        </p>
                    </div>
                </Section.Content>
            </Section>

            <Section variant="alt" className="guide-section">
                <Section.Header>
                    <h2 className="type-section">Nasza misja</h2>
                    <p className="type-body">Działamy tam, gdzie koty najbardziej potrzebują pomocy.</p>
                </Section.Header>

                <Section.Content>
                    <ul className="about-mission" role="list">
                        {mission.map(({ icon: Icon, text, variant }) => (
                            <li className="about-mission__item" key={text}>
                                <AccentIcon variant={variant} tinted>
                                    <Icon size={20} aria-hidden="true" />
                                </AccentIcon>
                                <span className="type-body">{text}</span>
                            </li>
                        ))}
                    </ul>
                </Section.Content>
            </Section>

            <Section className="guide-section">
                <Section.Header>
                    <h2 className="type-section">Co jest dla nas najważniejsze</h2>
                    <p className="type-body">
                        Pomagamy odpowiedzialnie, z myślą o długofalowym dobrostanie każdego kota.
                    </p>
                </Section.Header>

                <Section.Content>
                    <InfoCards items={values} />
                </Section.Content>
            </Section>

            <Section variant="green" className="guide-section">
                <Section.Header>
                    <h2 className="type-section">Zobacz, jak pomagamy w praktyce</h2>
                    <p className="type-body">Poznaj dokładnie, jak wygląda nasza codzienna pomoc kotom.</p>
                </Section.Header>

                <Section.Footer>
                    <Button size="large" href={helpAction.href}>
                        {helpAction.label}
                        <ArrowRight size={16} aria-hidden="true" />
                    </Button>
                </Section.Footer>
            </Section>

            <Section className="guide-section">
                <Section.Header>
                    <h2 className="type-section">Skontaktuj się z nami</h2>
                </Section.Header>

                <Section.Content>
                    <address className="grid-3 about-contact">
                        {contacts.map(({ icon: Icon, text, href }) => (
                            <Card
                                key={text}
                                href={href}
                                className={`card-base about-contact__item${href ? " control-focus" : ""}`}
                            >
                                <AccentIcon variant="primary">
                                    <Icon size={20} aria-hidden="true" />
                                </AccentIcon>
                                <span className="type-body">{text}</span>
                            </Card>
                        ))}
                    </address>

                    <p className="type-caption about-disclaimer">
                        Strona ma charakter informacyjny i wspiera działania na rzecz zwierząt.
                    </p>
                </Section.Content>
            </Section>
        </main>
    );
}
