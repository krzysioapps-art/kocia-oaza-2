import AccentIcon from "@/app/components/ui/AccentIcon";
import type { Metadata } from "next";
import {
    ArrowRight,
    BrushCleaning,
    Car,
    Eye,
    HandHeart,
    Heart,
    Home,
    Mail,
    MapPin,
    Megaphone,
    PawPrint,
    ShieldCheck,
    Soup,
    Users,
} from "lucide-react";

import Button from "@/app/components/ui/Button";
import Heading from "@/app/components/ui/Heading";
import InfoCards from "@/app/components/ui/InfoCards";
import PageIntro from "@/app/components/ui/PageIntro";
import Section from "@/app/components/ui/Section";

import "./dolacz-do-nas.css";

export const metadata: Metadata = {
    title: "Dołącz do nas | Wolontariat w Kociej Oazie",
    description:
        "Pomóż bezdomnym kotom razem z Kocią Oazą. Wolontariat, dom tymczasowy, transport, social media i pomoc przy adopcjach.",
    alternates: {
        canonical: "https://kocia-oaza.pl/dolacz-do-nas",
    },
    openGraph: {
        title: "Dołącz do nas | Kocia Oaza",
        description:
            "Dołącz do wolontariuszy Kociej Oazy i pomagaj kotom znaleźć bezpieczne domy.",
        url: "https://kocia-oaza.pl/dolacz-do-nas",
        siteName: "Kocia Oaza",
        locale: "pl_PL",
        type: "website",
    },
};

const helpOptions = [
    {
        icon: Home,
        title: "Dom tymczasowy",
        description: "Zapewnij kotu bezpieczne miejsce do czasu adopcji.",
        variant: "primary",
        action: { href: "/dom-tymczasowy", label: "Jak działa dom tymczasowy" },
    },
    {
        icon: Car,
        title: "Transport",
        description: "Pomóż w przewozie kotów do weterynarza lub do nowego domu.",
        variant: "secondary",
    },
    {
        icon: Megaphone,
        title: "Social media",
        description: "Pomagaj nam docierać do nowych domów i darczyńców.",
        variant: "tertiary",
    },
    {
        icon: Heart,
        title: "Pomoc przy adopcjach",
        description: "Wspieraj kontakt z osobami zainteresowanymi adopcją.",
        variant: "secondary",
    },
    {
        icon: HandHeart,
        title: "Zbiórki i akcje",
        description: "Pomóż organizować wydarzenia i zbiórki dla kotów.",
        variant: "tertiary",
    },
    {
        icon: Users,
        title: "Wsparcie organizacyjne",
        description: "Pomagaj nam rozwijać działania Kociej Oazy.",
        variant: "primary",
    },
] as const;

const duties = [
    { icon: Soup, label: "Podawanie jedzenia i świeżej wody" },
    { icon: BrushCleaning, label: "Sprzątanie kuwet i porządki" },
    { icon: PawPrint, label: "Zabawa i socjalizacja kotów" },
    { icon: Heart, label: "Głaskanie kotów, które szukają kontaktu" },
    { icon: Eye, label: "Obserwacja samopoczucia kotów" },
];

const locations = [
    {
        icon: MapPin,
        title: "Warszawa i okolice",
        description: "Tu prowadzimy większość działań i opiekujemy się kotami na miejscu.",
        variant: "primary",
    },
    {
        icon: Users,
        title: "Pomoc zdalna",
        description: "Możesz wspierać nas w social mediach i promować adopcje z dowolnego miejsca.",
        variant: "secondary",
    },
] as const;

const contactId = "kontakt-wolontariat";

export default function JoinUsPage() {
    return (
        <main className="join-page">
            <PageIntro
                title="Dołącz do nas"
                description="Pomagaj razem z nami ratować koty i znajdować im bezpieczne domy."
                note="Możesz zacząć bez doświadczenia i pomagać w takim wymiarze, na jaki masz czas."
                action={{ href: `#${contactId}`, label: "Zgłoś się do wolontariatu" }}
            />

            <Section className="guide-section" variant="alt">
                <Section.Header>
                    <Heading level="md">Jak możesz pomóc?</Heading>
                </Section.Header>

                <Section.Content>
                    <InfoCards items={helpOptions} />
                </Section.Content>
            </Section>

            <Section className="guide-section">
                <Section.Header>
                    <Heading level="md">Jak wyglądają dyżury?</Heading>
                    <p className="type-body">
                        Podczas dyżuru opiekujesz się kotami i dbasz o ich otoczenie.
                    </p>
                </Section.Header>

                <Section.Content>
                    <div className="grid-2 grid-2--responsive join-duty">
                        <div className="card-base join-duty__panel">
                            <h3 className="type-card">Zadania na dyżurze</h3>
                            <ul className="join-duty__list">
                                {duties.map(({ icon: Icon, label }) => (
                                    <li key={label} className="type-body">
                                        <AccentIcon variant="primary">
                                            <Icon size={18} aria-hidden="true" />
                                        </AccentIcon>
                                        <span>{label}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="card-base join-duty__panel variant--alt">
                            <h3 className="type-section">Dyżur trwa 1,5–2 godziny</h3>
                            <p className="type-body">
                                Grafik dopasujemy do twojej dostępności. Możesz pomagać regularnie
                                albo od czasu do czasu.
                            </p>
                            <p className="type-body join-duty__note">
                                <ShieldCheck size={18} aria-hidden="true" />
                                <span>
                                    Podawaniem leków zajmują się osoby z odpowiednim doświadczeniem
                                    i zaleceniami.
                                </span>
                            </p>
                        </div>
                    </div>
                </Section.Content>
            </Section>

            <Section className="guide-section" variant="alt">
                <Section.Header>
                    <Heading level="md">Gdzie możesz pomagać?</Heading>
                </Section.Header>

                <Section.Content>
                    <InfoCards items={locations} columns={2} />
                </Section.Content>
            </Section>

            <Section className="guide-section join-contact" variant="green" id={contactId}>
                <Section.Header>
                    <Heading level="md">Zgłoś się do wolontariatu</Heading>
                    <p className="type-body">
                        Napisz, jak chcesz pomagać i kiedy masz czas.
                    </p>
                </Section.Header>

                <Section.Footer>
                    <Button href="mailto:kocia.oaza@gmail.com" size="large">
                        <Mail size={16} aria-hidden="true" />
                        Napisz maila
                    </Button>
                    <Button
                        href="https://www.instagram.com/kociaoaza/"
                        size="large"
                        mode="outline"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Napisz na Instagramie
                        <ArrowRight size={16} aria-hidden="true" />
                    </Button>
                </Section.Footer>
            </Section>
        </main>
    );
}
