import type { Metadata } from "next";

import Image from "next/image";
import { ArrowRight, Heart, Home, PawPrint, Scissors, Sparkles, Stethoscope } from "lucide-react";

import Button from "@/app/components/ui/Button";
import InfoCards from "@/app/components/ui/InfoCards";
import PageIntro from "@/app/components/ui/PageIntro";
import ProcessSteps from "@/app/components/ui/ProcessSteps";
import Section from "@/app/components/ui/Section";

import "./how-we-help.css";

export const metadata: Metadata = {
    title: "Jak pomagamy kotom | Kocia Oaza",
    description:
        "Zobacz jak pomagamy bezdomnym kotom. Leczenie, kastracje, adopcje i opieka nad kotami wolno żyjącymi w Warszawie.",
    alternates: {
        canonical: "https://kocia-oaza.pl/jak-pomagamy",
    },
    openGraph: {
        title: "Jak pomagamy kotom | Kocia Oaza",
        description:
            "Poznaj działania Kociej Oazy — ratowanie kotów, leczenie, adopcje i pomoc kotom wolno żyjącym.",
        url: "https://kocia-oaza.pl/jak-pomagamy",
        siteName: "Kocia Oaza",
        locale: "pl_PL",
        type: "website",
    },
};

const supportUrl = "https://www.ratujemyzwierzaki.pl/en/kociaoaza";
const helpOptionsId = "jak-mozesz-pomoc";

const careSteps = [
    {
        title: "Trafia do nas",
        description: (
            <>
                Przyjmujemy koty <strong>chore, po wypadkach i porzucone</strong> lub zabezpieczone
                z interwencji. Często wymagają natychmiastowej pomocy.
            </>
        ),
        icon: PawPrint,
        variant: "primary",
    },
    {
        title: "Leczenie",
        description: "Diagnostyka, wizyty u weterynarza i pełna opieka. Każdy kot dostaje tyle czasu, ile potrzebuje.",
        icon: Stethoscope,
        variant: "secondary",
    },
    {
        title: "Regeneracja",
        description: "Kot dochodzi do siebie fizycznie i psychicznie. Uczy się zaufania i poczucia bezpieczeństwa.",
        icon: Sparkles,
        variant: "tertiary",
    },
    {
        title: "Nowy dom",
        description: "Szukamy odpowiedniego opiekuna. Proces adopcji nie jest przypadkowy.",
        icon: Home,
        variant: "primary",
    },
] as const;

const processPhotos = [
    { src: "/proces1.jpg", alt: "Leczenie kota u weterynarza" },
    { src: "/proces2.jpg", alt: "Opieka nad kotem" },
    { src: "/proces3.jpg", alt: "Kot w trakcie regeneracji" },
];

const outdoorPhotos = [
    { src: "/jak-pomagamy1.jpg", alt: "Kot wolno żyjący" },
    { src: "/jak-pomagamy2.jpg", alt: "Koty wolno żyjące zimą" },
    { src: "/jak-pomagamy3.jpg", alt: "Dokarmianie kotów" },
];

const outdoorCare = [
    {
        title: "Codzienna opieka",
        description: "Zapewniamy karmę i świeżą wodę każdego dnia.",
        icon: PawPrint,
        variant: "primary",
    },
    {
        title: "Schronienie",
        description: "Budujemy ocieplane domki i regularnie wymieniamy w nich słomę.",
        icon: Home,
        variant: "secondary",
    },
    {
        title: "Kontrola populacji",
        description: "Prowadzimy kastracje, aby zapobiegać bezdomności.",
        icon: Scissors,
        variant: "tertiary",
    },
] as const;

const results = [
    { value: "120+", label: "uratowanych kotów", icon: Heart, variant: "primary" },
    { value: "300+", label: "kastracji", icon: Scissors, variant: "secondary" },
    { value: "40+", label: "adopcji", icon: Home, variant: "tertiary" },
];

const helpOptions = [
    {
        title: "Adoptuj",
        description: "Daj kotu bezpieczny, stały dom.",
        icon: Home,
        variant: "primary",
        action: { href: "/koty", label: "Zobacz koty" },
    },
    {
        title: "Dom tymczasowy",
        description: "Pomóż kotu dojść do siebie.",
        icon: PawPrint,
        variant: "secondary",
        action: { href: "/dom-tymczasowy", label: "Dowiedz się więcej" },
    },
    {
        title: "Wesprzyj",
        description: "Pomóż finansować leczenie.",
        icon: Heart,
        variant: "tertiary",
        action: { href: supportUrl, label: "Wesprzyj nas", newTab: true },
    },
] as const;

function PhotoGrid({ photos }: { photos: readonly { src: string; alt: string }[] }) {
    return (
        <div className="grid-3 how-photo-grid">
            {photos.map(({ src, alt }) => (
                <div className="how-photo-grid__item" key={src}>
                    <Image
                        src={src}
                        alt={alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 368px"
                    />
                </div>
            ))}
        </div>
    );
}

export default function HowWeHelpPage() {
    return (
        <main className="how-help-page">
            <PageIntro
                title="Co robimy każdego dnia"
                description="Ratujemy, leczymy i pomagamy kotom wrócić do normalnego życia."
                note={(
                    <>
                        Trafiają do nas koty chore, porzucone, często w bardzo złym stanie.
                        {" "}<strong>Każdy przypadek to czas, koszty i ogromne zaangażowanie</strong>
                        {" "}— ale przede wszystkim szansa na nowe życie.
                    </>
                )}
                action={{ href: `#${helpOptionsId}`, label: "Zobacz, jak możesz pomóc" }}
            />

            <Section className="guide-section">
                <Section.Header>
                    <h2 className="type-section">Jak pomagamy kotom pod naszą opieką</h2>
                    <p className="type-body">
                        Od momentu przyjęcia kota aż do znalezienia domu — <strong>każdy etap ma znaczenie.</strong>
                    </p>
                </Section.Header>

                <Section.Content>
                    <ProcessSteps steps={careSteps} />
                    <PhotoGrid photos={processPhotos} />
                </Section.Content>
            </Section>

            <Section variant="alt" className="guide-section">
                <Section.Header>
                    <h2 className="type-section">Opieka nad kotami wolno żyjącymi</h2>
                    <p className="type-body">
                        Opiekujemy się także stadami kotów wolno żyjących. To ważne:
                        {" "}<strong>tych kotów nie zabieramy i nie szukamy im domów</strong>.
                        Ich miejscem jest środowisko, w którym żyją — <strong>to tam czują się bezpiecznie</strong>.
                    </p>
                </Section.Header>

                <Section.Content>
                    <InfoCards items={outdoorCare} />
                    <PhotoGrid photos={outdoorPhotos} />
                    <p className="how-help-page__note type-body">
                        Jeśli któryś z tych kotów zachoruje, ulegnie wypadkowi lub wymaga pomocy
                        — wtedy trafia pod naszą opiekę i przechodzi leczenie.
                    </p>
                </Section.Content>
            </Section>

            <Section className="guide-section">
                <Section.Header>
                    <h2 className="type-section">Efekty naszej pracy</h2>
                </Section.Header>

                <Section.Content>
                    <ul className="grid-3 how-results" role="list">
                        {results.map(({ value, label, icon: Icon, variant }) => (
                            <li className={`card-base how-result variant--${variant}`} key={label}>
                                <Icon size={24} aria-hidden="true" />
                                <strong className="type-title">{value}</strong>
                                <span className="type-caption">{label}</span>
                            </li>
                        ))}
                    </ul>
                </Section.Content>
            </Section>

            <Section variant="alt" className="guide-section">
                <Section.Header>
                    <h2 className="type-section">To nie zawsze jest łatwe</h2>
                    <p className="type-body">
                        Leczenie bywa długie, a nie każdy kot od razu ufa człowiekowi.
                        Niektóre historie są trudne — <strong>ale każdy kot zasługuje na szansę.</strong>
                    </p>
                </Section.Header>
            </Section>

            <Section id={helpOptionsId} className="guide-section">
                <Section.Header>
                    <h2 className="type-section">Jak możesz pomóc</h2>
                </Section.Header>

                <Section.Content>
                    <InfoCards items={helpOptions} />
                </Section.Content>
            </Section>

            <Section variant="green" className="guide-section">
                <Section.Header>
                    <h2 className="type-section">Każdy kot zasługuje na szansę</h2>
                    <p className="type-body">Dzięki ludziom takim jak Ty możemy pomagać dalej.</p>
                </Section.Header>

                <Section.Footer>
                    <Button size="large" href="/koty">Poznaj koty</Button>
                    <Button size="large" mode="outline" href={supportUrl} target="_blank" rel="noopener noreferrer">
                        Wesprzyj nas
                        <ArrowRight size={16} aria-hidden="true" />
                    </Button>
                </Section.Footer>
            </Section>
        </main>
    );
}
