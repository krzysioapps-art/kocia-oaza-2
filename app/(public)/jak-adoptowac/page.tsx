import type { Metadata } from "next";

import Button from "@/app/components/ui/Button";
import PageIntro from "@/app/components/ui/PageIntro";
import ProcessSteps from "@/app/components/ui/ProcessSteps";
import Section from "@/app/components/ui/Section";

import { ArrowRight, FileText, Home, LayoutGrid, Phone, ShieldCheck, User } from "lucide-react";

import "./jak-adoptowac.css";

export const metadata: Metadata = {
    title: "Jak adoptować kota? | Kocia Oaza",
    description:
        "Dowiedz się jak wygląda proces adopcji kota w Kociej Oazie. Poznaj warunki adopcji, wymagania i kolejne etapy poznania kota.",
    alternates: {
        canonical: "https://kocia-oaza.pl/jak-adoptowac",
    },
    openGraph: {
        title: "Jak adoptować kota? | Kocia Oaza",
        description:
            "Sprawdź jak przebiega adopcja kota — od zgłoszenia po przygotowanie domu i podpisanie umowy.",
        url: "https://kocia-oaza.pl/jak-adoptowac",
        siteName: "Kocia Oaza",
        locale: "pl_PL",
        type: "article",
    },
};

const adoptionAction = { href: "/koty", label: "Zobacz koty do adopcji" };

const steps = [
    {
        title: "Zgłoszenie",
        description: "Wyślij formularz, klikając „Adoptuj” przy wybranym kocie, lub zadzwoń.",
        icon: Phone,
        variant: "primary",
    },
    {
        title: "Poznanie kota",
        description: "Spotykasz kota w kociarni lub domu tymczasowym.",
        icon: User,
        variant: "secondary",
    },
    {
        title: "Decyzja i umowa",
        description: "Podpisujemy umowę i przygotowujemy Cię na przyjęcie kota.",
        icon: FileText,
        variant: "tertiary",
    },
    {
        title: "Po adopcji",
        description: "Rejestracja chipa i spokojna adaptacja kota.",
        icon: Home,
        variant: "primary",
    },
] as const;

const requirements = [
    { icon: Home, label: "Dom niewychodzący", variant: "primary" },
    { icon: ShieldCheck, label: "Zabezpieczone okna", variant: "secondary" },
    { icon: LayoutGrid, label: "Osiatkowany balkon", variant: "tertiary" },
];

const questions = [
    {
        question: "Ile kosztuje adopcja?",
        answer: "Adopcja jest bezpłatna. Kot jest zdrowy, wykastrowany/wysterylizowany, odrobaczony i zaszczepiony.",
    },
    {
        question: "Czy mogę adoptować kota, jeśli mam małe dziecko?",
        answer: "Tak! Mamy koty przyjazne dzieciom — są oznaczone jako „Idealne dla rodzin”.",
    },
    {
        question: "Czy mogę mieć więcej niż jednego kota?",
        answer: "Oczywiście! Wiele kotów dobrze czuje się w towarzystwie innych kotów.",
    },
];

export default function AdoptionPage() {
    return (
        <main className="adoption-guide">
            <PageIntro
                title="Jak wygląda adopcja?"
                description="Prosty proces, który zakończy się nową przyjaźnią."
                action={adoptionAction}
            />

            <Section className="guide-section">
                <Section.Header>
                    <h2 className="type-section">Krok po kroku</h2>
                    <p className="type-body">Od pierwszego kontaktu do bezpiecznego domu.</p>
                </Section.Header>

                <Section.Content>
                    <ProcessSteps steps={steps} />
                </Section.Content>
            </Section>

            <Section variant="alt" className="guide-section">
                <Section.Header>
                    <h2 className="type-section">Warunki adopcji</h2>
                    <p className="type-body">Chcemy, aby każdy kot trafił do bezpiecznego domu.</p>
                </Section.Header>

                <Section.Content>
                    <ul className="adoption-req" role="list">
                        {requirements.map(({ icon: Icon, label, variant }) => (
                            <li className="adoption-req__item" key={label}>
                                <span className={`adoption-req__icon variant--${variant}`}>
                                    <Icon size={24} aria-hidden="true" />
                                </span>
                                <span className="type-card">{label}</span>
                            </li>
                        ))}
                    </ul>
                </Section.Content>
            </Section>

            <Section className="guide-section">
                <Section.Header>
                    <h2 className="type-section">Często zadawane pytania</h2>
                </Section.Header>

                <Section.Content>
                    <div className="adoption-faq">
                        {questions.map(({ question, answer }) => (
                            <div className="adoption-faq__item" key={question}>
                                <h3 className="type-card">{question}</h3>
                                <p className="type-body">{answer}</p>
                            </div>
                        ))}
                    </div>
                </Section.Content>
            </Section>

            <Section variant="green" className="guide-section">
                <Section.Header>
                    <h2 className="type-section">Gotowy na adopcję?</h2>
                    <p className="type-body">Poznaj koty, które czekają na swój dom.</p>
                </Section.Header>

                <Section.Footer>
                    <Button size="large" href={adoptionAction.href}>
                        {adoptionAction.label}
                        <ArrowRight size={16} aria-hidden="true" />
                    </Button>
                </Section.Footer>
            </Section>
        </main>
    );
}
