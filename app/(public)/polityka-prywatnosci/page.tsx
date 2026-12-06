import type { Metadata } from "next";

import PageIntro from "@/app/components/ui/PageIntro";
import Section from "@/app/components/ui/Section";

import styles from "./privacy-policy.module.css";

export const metadata: Metadata = {
    title: "Polityka prywatności | Kocia Oaza",
    description:
        "Informacje dotyczące przetwarzania danych osobowych, formularzy adopcyjnych oraz polityki prywatności serwisu Kocia Oaza.",
    alternates: {
        canonical: "https://kocia-oaza.pl/polityka-prywatnosci",
    },
    robots: {
        index: true,
        follow: true,
    },
};

const privacySections = [
    {
        id: "informacje-ogolne",
        title: "Informacje ogólne",
        content: (
            <>
                <p>
                    Strona „Kocia Oaza” służy prezentacji kotów do adopcji
                    oraz umożliwia kontakt i przesyłanie zgłoszeń adopcyjnych.
                </p>
            </>
        ),
    },
    {
        id: "administrator-danych",
        title: "Administrator danych",
        content: (
            <>
                <p>
                    Administratorem danych osobowych jest:
                </p>

                <div className={styles.highlight}>
                    <strong>Malwina Gryczan</strong>
                    <span>
                        (inicjatywa „Stowarzyszenie Kocia Oaza Koci Raj”)
                    </span>

                    <a className="control-focus" href="mailto:kocia.oaza@gmail.com">
                        kocia.oaza@gmail.com
                    </a>
                </div>
            </>
        ),
    },
    {
        id: "zakres-danych",
        title: "Zakres zbieranych danych",
        content: (
            <>
                <p>
                    W ramach formularza adopcyjnego mogą być zbierane:
                </p>

                <ul>
                    <li>imię i nazwisko</li>
                    <li>adres e-mail</li>
                    <li>numer telefonu</li>
                    <li>informacje o warunkach mieszkaniowych</li>
                    <li>informacje dotyczące doświadczenia z kotami</li>
                </ul>

                <p>
                    Podanie danych jest dobrowolne, ale niezbędne
                    do przeprowadzenia procesu adopcji.
                </p>
            </>
        ),
    },
    {
        id: "cel-przetwarzania",
        title: "Cel przetwarzania danych",
        content: (
            <>
                <ul>
                    <li>przeprowadzenie procesu adopcji kota</li>
                    <li>kontakt z osobą zainteresowaną adopcją</li>
                </ul>
            </>
        ),
    },
    {
        id: "podstawa-przetwarzania",
        title: "Podstawa przetwarzania danych",
        content: (
            <>
                <p>
                    Dane osobowe są przetwarzane zgodnie z art. 6 ust. 1 RODO,
                    w zakresie niezbędnym do obsługi zgłoszenia adopcyjnego,
                    kontaktu z osobą zainteresowaną oraz przeprowadzenia procesu adopcji.
                </p>
            </>
        ),
    },
    {
        id: "okres-przechowywania",
        title: "Okres przechowywania danych",
        content: (
            <>
                <p>
                    Dane są przechowywane przez czas niezbędny do
                    przeprowadzenia procesu adopcji, nie dłużej niż
                    12 miesięcy od momentu ich przekazania.
                </p>
            </>
        ),
    },
    {
        id: "odbiorcy-danych",
        title: "Odbiorcy danych",
        content: (
            <>
                <p>
                    Dane mogą być udostępniane osobom zaangażowanym
                    w proces adopcji.
                </p>

                <p>
                    Dane są również przechowywane w systemie informatycznym
                    wykorzystywanym do obsługi formularza i funkcjonowania strony.
                </p>
            </>
        ),
    },
    {
        id: "prawa-uzytkownika",
        title: "Prawa użytkownika",
        content: (
            <>
                <p>Użytkownik ma prawo do:</p>

                <ul>
                    <li>dostępu do swoich danych</li>
                    <li>ich poprawienia</li>
                    <li>usunięcia</li>
                    <li>ograniczenia przetwarzania</li>
                    <li>wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych</li>
                </ul>

                <p>
                    Jeżeli przetwarzanie danych odbywa się na podstawie zgody,
                    użytkownik może wycofać ją w dowolnym momencie. Wycofanie zgody
                    nie wpływa na zgodność z prawem przetwarzania dokonanego przed
                    jej wycofaniem.
                </p>

                <p>
                    W zakresie cookies analitycznych użytkownik może w dowolnym momencie
                    zmienić lub wycofać zgodę poprzez „Ustawienia cookies” dostępne
                    w stopce serwisu.
                </p>
            </>
        ),
    },
    {
        id: "pliki-cookies",
        title: "Pliki cookies i narzędzia analityczne",
        content: (
            <>
                <p>
                    Serwis wykorzystuje pliki cookies oraz inne mechanizmy
                    przechowywania informacji w przeglądarce w zakresie niezbędnym
                    do prawidłowego działania strony oraz zapamiętania wyboru
                    użytkownika dotyczącego ustawień cookies.
                </p>

                <p>
                    Za odrębną zgodą użytkownika serwis korzysta z Google Analytics 4
                    w celu tworzenia statystyk dotyczących korzystania z serwisu
                    i jego ulepszania. Google Analytics nie jest uruchamiane przed
                    wyrażeniem zgody na cookies analityczne.
                </p>

                <p>
                    Google Analytics może wykorzystywać własne pliki cookies,
                    w szczególności <code>_ga</code> oraz <code>_ga_*</code>,
                    służące między innymi do rozróżniania użytkowników i utrzymywania
                    informacji o sesji. Google wskazuje, że w ramach standardowej
                    implementacji Analytics może zbierać między innymi statystyki
                    sesji, przybliżoną lokalizację oraz informacje o przeglądarce
                    i urządzeniu.
                </p>

                <p>
                    Udzielenie zgody na cookies analityczne jest dobrowolne.
                    Brak zgody nie uniemożliwia korzystania z serwisu.
                </p>

                <p>
                    Użytkownik może w dowolnym momencie zmienić lub wycofać zgodę
                    na cookies analityczne za pomocą przycisku
                    <strong> „Ustawienia cookies”</strong> dostępnego w stopce serwisu.
                    Po wycofaniu zgody serwis przestaje wykorzystywać Google Analytics
                    do dalszego pomiaru, a dostępne po stronie serwisu cookies
                    analityczne są usuwane.
                </p>

                <p>
                    Szczegółowe informacje dotyczące sposobu działania Google Analytics
                    oraz wykorzystywanych przez tę usługę plików cookies są dostępne
                    w dokumentacji Google.
                </p>
            </>
        ),
    },
    {
        id: "zabezpieczenie-danych",
        title: "Zabezpieczenie danych",
        content: (
            <>
                <p>
                    Administrator dokłada starań, aby zapewnić odpowiednie
                    środki ochrony danych osobowych.
                </p>
            </>
        ),
    },
    {
        id: "zmiany-polityki",
        title: "Zmiany polityki",
        content: (
            <>
                <p>
                    Polityka prywatności może być aktualizowana
                    w przypadku zmian na stronie lub w sposobie
                    przetwarzania danych.
                </p>
            </>
        ),
    },
];

export default function PrivacyPolicyPage() {
    return (
        <main>
            <PageIntro
                title="Polityka prywatności"
                description="Ochrona Twoich danych osobowych"
            />

            <Section className="guide-section" variant="alt">
                <div className={styles.document}>
                    <nav className={`card-base ${styles.contents}`} aria-labelledby="spis-tresci">
                        <h2 className="type-section" id="spis-tresci">Spis treści</h2>
                        <ol className="type-body">
                            {privacySections.map(({ id, title }) => (
                                <li key={id}><a className="control-focus" href={`#${id}`}>{title}</a></li>
                            ))}
                        </ol>
                    </nav>

                    <article className={`card-base type-body ${styles.policy}`} aria-label="Treść polityki prywatności">
                        {privacySections.map(({ id, title, content }, index) => (
                            <section className={styles.topic} key={id} aria-labelledby={id}>
                                <h2 className="type-section" id={id} tabIndex={-1}>{index + 1}. {title}</h2>
                                {content}
                            </section>
                        ))}
                    </article>

                    <section className={`card-base type-body ${styles.contact}`}>
                        <h2 className="type-section">Masz pytania?</h2>
                        <p>W razie pytań dotyczących polityki prywatności skontaktuj się z nami:</p>
                        <a className="control-focus" href="mailto:kocia.oaza@gmail.com">kocia.oaza@gmail.com</a>
                    </section>
                </div>
            </Section>
        </main>
    );
}
