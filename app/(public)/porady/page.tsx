import type { Metadata } from "next";

import InfoCards from "@/app/components/ui/InfoCards";
import PageIntro from "@/app/components/ui/PageIntro";
import Section from "@/app/components/ui/Section";
import Heading from "@/app/components/ui/Heading";
import Button from "@/app/components/ui/Button";

import "./porady.css";

import {
    Clock,
    Home,
    Hand,
    Eye,
    Repeat,
    ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
    title: "Jak zdobyć zaufanie kota? | Kocia Oaza",
    description:
        "Sprawdź jak budować relację z kotem po adopcji. Poznaj sposoby na zdobycie zaufania kota i najczęstsze błędy opiekunów.",
    alternates: {
        canonical: "https://kocia-oaza.pl/porady",
    },
    openGraph: {
        title: "Jak zdobyć zaufanie kota? | Kocia Oaza",
        description:
            "Dowiedz się jak oswoić kota, budować zaufanie i uniknąć najczęstszych błędów po adopcji.",
        url: "https://kocia-oaza.pl/porady",
        siteName: "Kocia Oaza",
        locale: "pl_PL",
        type: "article",
    },
};

const adviceItems = [
    {
        icon: Clock,
        variant: "primary",
        title: "Zaufanie ≠ natychmiastowa miłość",
        description: "Dla kota jesteś obcą osobą. Zaufanie buduje się dniami, a czasem tygodniami.",
    },
    {
        icon: Home,
        variant: "secondary",
        title: "Daj kotu przestrzeń",
        description: "Nie wyciągaj go z kryjówki. Pozwól mu obserwować i samemu zdecydować, kiedy jesteś bezpieczny.",
    },
    {
        icon: Hand,
        variant: "tertiary",
        title: "Pozwól kotu zrobić pierwszy krok",
        description: "Usiądź spokojnie, nie patrz intensywnie i daj mu czas. Inicjatywa powinna należeć do kota.",
    },
    {
        icon: Eye,
        variant: "primary",
        title: "Mów „kocim językiem”",
        description: "Powolne mruganie to znak zaufania. To lepsze niż próba głaskania na siłę.",
    },
    {
        icon: Repeat,
        variant: "secondary",
        title: "Rutyna daje bezpieczeństwo",
        description: "Stałe pory karmienia i spokojne rytuały pomagają kotu poczuć kontrolę nad otoczeniem.",
    },
] as const;

const thingsToAvoid = [
    "Branie na ręce bez zgody",
    "Gonienie kota",
    "Hałas i chaos",
    "„Bo musi się przyzwyczaić”",
];

const successSignals = [
    "Podejście bliżej",
    "Spanie obok",
    "Mruczenie",
];

const practicalTipsId = "porady-praktyczne";

export default function AdvicePage() {
    return (
        <main>
            <PageIntro
                title="Jak zdobyć zaufanie kota?"
                description="Nowy dom to dla kota duża zmiana. Najważniejsze jest spokojne tempo i pozwolenie mu na samodzielne poznawanie nowego otoczenia."
                action={{ href: `#${practicalTipsId}`, label: "Zobacz praktyczne porady" }}
            />

            <Section className="guide-section" variant="alt" id={practicalTipsId}>
                <Section.Header>
                    <Heading as="h2" level="md">Co pomaga zdobyć zaufanie?</Heading>
                    <p className="type-body">Daj mu czas. Zaufanie przychodzi małymi krokami.</p>
                </Section.Header>

                <Section.Content>
                    <InfoCards items={adviceItems} />
                </Section.Content>
            </Section>

            <Section className="guide-section">
                <div className="advice-checklists">
                    <div className="card-base advice-checklist">
                        <Heading as="h2" level="md">Czego unikać?</Heading>
                        <p className="type-body">
                            Niektóre zachowania mogą sprawić, że kot zacznie się wycofywać.
                        </p>
                        <ul className="type-body">
                            {thingsToAvoid.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    </div>

                    <div className="card-base advice-checklist">
                        <Heading as="h2" level="md">Po czym poznać, że kot ci ufa?</Heading>
                        <p className="type-body">
                            Czasem wystarczy drobna zmiana zachowania.
                        </p>
                        <ul className="type-body">
                            {successSignals.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    </div>
                </div>
            </Section>

            <Section className="guide-section" variant="green">
                <Section.Header>
                    <Heading as="h2" level="md">Gotowy na adopcję?</Heading>
                    <p className="type-body">Poznaj koty, które czekają na swój dom.</p>
                </Section.Header>
                <Section.Footer>
                    <Button href="/koty" size="large">
                        Zobacz koty
                        <ArrowRight size={16} aria-hidden="true" />
                    </Button>
                </Section.Footer>
            </Section>
        </main>
    );
}
