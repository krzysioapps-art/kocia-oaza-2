import type { Metadata } from "next";

import AccentIcon from "@/app/components/ui/AccentIcon";
import PageIntro from "@/app/components/ui/PageIntro";
import ProcessSteps from "@/app/components/ui/ProcessSteps";
import Section from "@/app/components/ui/Section";
import Button from "@/app/components/ui/Button";

import "./dom-tymczasowy.css";

import {
    Home,
    PawPrint,
    Heart,
    ShieldCheck,
    MessageCircle,
    ArrowRight,
    Check,
    AlertCircle,
    Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
    title: "Dom tymczasowy dla kota | Kocia Oaza",
    description:
        "Dowiedz się jak zostać domem tymczasowym dla kota. Pomóż kotom dojść do siebie i przygotować się do adopcji.",
    alternates: {
        canonical: "https://kocia-oaza.pl/dom-tymczasowy",
    },
    openGraph: {
        title: "Dom tymczasowy dla kota | Kocia Oaza",
        description:
            "Zostań domem tymczasowym i pomóż kotom w drodze do nowego domu.",
        url: "https://kocia-oaza.pl/dom-tymczasowy",
        siteName: "Kocia Oaza",
        locale: "pl_PL",
        type: "article",
    },
};

const processSteps = [
    {
        icon: MessageCircle,
        title: "Zgłaszasz się do nas",
        variant: "primary",
        description: "Opowiadasz nam o sobie i swoich warunkach.",
    },
    {
        icon: ShieldCheck,
        title: "Rozmawiamy",
        variant: "secondary",
        description: "Sprawdzamy warunki i wspólnie omawiamy potrzeby kota.",
    },
    {
        icon: PawPrint,
        title: "Dobieramy kota",
        variant: "tertiary",
        description: "Szukamy kota, dla którego Twój dom będzie odpowiednim miejscem.",
    },
    {
        icon: Home,
        title: "Kot trafia do domu",
        variant: "primary",
        description: "Zapewniasz mu spokojną przestrzeń i codzienną opiekę.",
    },
] as const;

const accentSequence = ["primary", "secondary", "tertiary"] as const;

const supportItems = [
    {
        icon: Heart,
        title: "Koszty leczenia",
        text: "Pokrywamy koszty leczenia i weterynarza.",
    },
    {
        icon: PawPrint,
        title: "Karma i wsparcie",
        text: "Zapewniamy karmę oraz potrzebne wsparcie.",
    },
    {
        icon: MessageCircle,
        title: "Stały kontakt",
        text: "Jesteśmy z Tobą w kontakcie i pomagamy w razie potrzeby.",
    },
];

const roleItems = [
    {
        icon: Home,
        title: "Bezpieczne miejsce",
        text: "Zapewniasz kotu spokojną i bezpieczną przestrzeń.",
    },
    {
        icon: PawPrint,
        title: "Codzienna opieka",
        text: "Obserwujesz kota i dbasz o jego codzienne potrzeby.",
    },
    {
        icon: Heart,
        title: "Cierpliwość",
        text: "Dajesz mu czas, spokój i zaangażowanie.",
    },
];

const requirements = [
    {
        icon: Home,
        text: "Mieszkanie niewychodzące",
    },
    {
        icon: ShieldCheck,
        text: "Zabezpieczone okna i balkon",
    },
    {
        icon: PawPrint,
        text: "Zabezpieczenia okien uchylnych",
    },
    {
        icon: Heart,
        text: "Inne zwierzęta — możliwe, zależnie od kota",
    },
];

const rules = [
    "Kot pozostaje pod naszą opieką formalną",
    "Nie można przekazać kota innej osobie",
    "Adopcje prowadzimy wyłącznie przez nas",
    "Możesz polecić dom — ale kontakt przez nas",
];

const temporaryAction = {
    href: "/zgloszenie?type=temporary",
    label: "Zgłoś się jako dom tymczasowy",
};

export default function TemporaryHomePage() {
    return (
        <main className="temporary-home-page">
            <PageIntro
                title="Zostań domem tymczasowym"
                description="Pomóż kotu dojść do siebie i przygotować się do adopcji."
                note="Nie musisz mieć doświadczenia. Najważniejsze są zaangażowanie i odpowiedzialność."
                action={temporaryAction}
            />

            {/* INTRO */}
            <Section className="guide-section temporary-intro">
                <div className="temporary-intro__inner">
                    <h2 className="type-section">
                        Jak działa dom tymczasowy?
                    </h2>

                    <div className="temporary-intro__text">
                        <p className="type-body">
                            Kot trafia do domu tymczasowego po leczeniu,
                            kastracji/sterylizacji i wstępnej obserwacji.
                            Wiemy już wtedy, jaki ma charakter i czego
                            potrzebuje.
                        </p>

                        <p className="type-body">
                            W domu tymczasowym kot uczy się życia
                            w warunkach domowych, odpoczywa i przygotowuje
                            do adopcji.
                        </p>

                        <p className="type-body">
                            Niektóre koty, ze względu na zdrowie lub
                            zachowanie, zostają pod naszą stałą opieką —
                            wtedy możliwa jest adopcja wirtualna.
                        </p>
                    </div>
                </div>
            </Section>

            <Section variant="alt" className="guide-section">
                <Section.Header>
                    <h2 className="type-section">Jak wygląda przyjęcie kota?</h2>
                </Section.Header>

                <Section.Content>
                    <ProcessSteps steps={processSteps} />
                </Section.Content>
            </Section>

            {/* SUPPORT */}
            <Section className="guide-section temporary-support">
                <div className="section__header">
                    <h2 className="type-section">
                        Zapewniamy Ci wsparcie
                    </h2>
                </div>

                <div className="temporary-support__grid section__content">
                    {supportItems.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                className="temporary-feature"
                                key={item.title}
                            >
                                <AccentIcon variant={accentSequence[index % accentSequence.length]} tinted large>
                                    <Icon size={21} strokeWidth={1.8} />
                                </AccentIcon>

                                <h3 className="type-card">{item.title}</h3>
                                <p className="type-body">{item.text}</p>
                            </div>
                        );
                    })}
                </div>

                <p className="temporary-note type-caption">
                    Jeśli chcesz dodatkowo wspierać kota finansowo —
                    możesz to robić, ale nie jest to wymagane.
                </p>
            </Section>

            {/* ROLE */}
            <Section variant="alt" className="guide-section temporary-role">
                <div className="temporary-split">
                    <div className="temporary-split__intro">
                        <h2 className="type-section">
                            Ty dajesz kotu dom. My pomagamy Ci go zapewnić.
                        </h2>

                        <p className="type-body">
                            Najważniejsze jest stworzenie kotu spokojnego
                            miejsca, w którym będzie mógł bezpiecznie
                            dojść do siebie.
                        </p>
                    </div>

                    <div className="temporary-list">
                        {roleItems.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    className="temporary-list__item"
                                    key={item.title}
                                >
                                    <AccentIcon variant={accentSequence[index % accentSequence.length]} tinted>
                                        <Icon size={19} strokeWidth={1.8} />
                                    </AccentIcon>

                                    <div>
                                        <h3 className="type-card">{item.title}</h3>
                                        <p className="type-body">{item.text}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </Section>

            {/* REQUIREMENTS */}
            <Section className="guide-section temporary-requirements">
                <div className="temporary-split">
                    <div className="temporary-split__intro">
                        <h2 className="type-section">
                            Wymagania wobec domu tymczasowego
                        </h2>

                        <p className="type-body">
                            Zależy nam na warunkach, w których kot będzie
                            mógł spokojnie i bezpiecznie funkcjonować.
                        </p>
                    </div>

                    <div className="temporary-checklist">
                        {requirements.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    className="temporary-check"
                                    key={item.text}
                                >
                                    <AccentIcon variant={accentSequence[index % accentSequence.length]} tinted>
                                        <Icon
                                            size={18}
                                            strokeWidth={1.8}
                                        />
                                    </AccentIcon>

                                    <span>{item.text}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </Section>

            {/* RULES */}
            <Section variant="alt" className="guide-section temporary-rules">
                <div className="temporary-split">
                    <div className="temporary-split__intro">
                        <h2 className="type-section">
                            Zasady opieki tymczasowej
                        </h2>
                    </div>

                    <div className="temporary-checklist temporary-checklist--rules">
                        {rules.map((rule, index) => (
                            <div
                                className="temporary-check"
                                key={rule}
                            >
                                <AccentIcon variant={accentSequence[index % accentSequence.length]} tinted>
                                    <Check
                                        size={18}
                                        strokeWidth={2}
                                    />
                                </AccentIcon>

                                <span>{rule}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </Section>

            {/* REAL TALK */}
            <Section className="guide-section temporary-reality">
                <div className="temporary-reality__inner">
                    <AccentIcon variant="secondary" tinted large>
                        <AlertCircle size={24} strokeWidth={1.7} />
                    </AccentIcon>

                    <h2 className="type-section">
                        Każdy kot potrzebuje czegoś innego.
                    </h2>

                    <div className="temporary-reality__text">
                        <p className="type-body">
                            Koty mają różne charaktery — niektóre są
                            nieśmiałe, inne wymagające i potrzebują
                            więcej czasu.
                        </p>

                        <p className="type-body">
                            Czasem potrzeba cierpliwości, spokoju
                            i zrozumienia, zanim kot poczuje się
                            bezpiecznie.
                        </p>
                    </div>

                    <p className="temporary-reality__strong type-body">
                        Dom tymczasowy to odpowiedzialność —
                        ale też ogromna satysfakcja.
                    </p>
                </div>
            </Section>

            {/* WHY */}
            <Section variant="alt" className="guide-section temporary-impact">
                <div className="section__header">
                    <h2 className="type-section">
                        Twój dom może być czyimś początkiem.
                    </h2>
                </div>

                <div className="temporary-impact__grid section__content">
                    <div className="temporary-impact__item temporary-impact__item--primary">
                        <Sparkles size={22} />
                        <p>
                            Każdy dom tymczasowy to szansa na uratowanie
                            kolejnego kota.
                        </p>
                    </div>

                    <div className="temporary-impact__item temporary-impact__item--secondary">
                        <PawPrint size={22} />
                        <p>
                            Bez domów tymczasowych nie jesteśmy w stanie
                            pomagać na taką skalę.
                        </p>
                    </div>

                    <div className="temporary-impact__item temporary-impact__item--tertiary">
                        <Heart size={22} />
                        <p>
                            <strong>
                                To dzięki Tobie koty dostają drugą szansę.
                            </strong>
                        </p>
                    </div>
                </div>
            </Section>

            <Section variant="green" className="guide-section">
                <Section.Header>
                    <h2 className="type-section">Chcesz pomóc?</h2>
                    <p className="type-body">Odezwij się do nas — wspólnie znajdziemy rozwiązanie.</p>
                </Section.Header>

                <Section.Footer>
                    <Button size="large" href={temporaryAction.href}>
                        {temporaryAction.label}
                        <ArrowRight size={16} aria-hidden="true" />
                    </Button>
                </Section.Footer>
            </Section>
        </main>
    );
}
