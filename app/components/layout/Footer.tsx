"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import { FiCheck, FiCopy } from "react-icons/fi";

import Container from "@/app/components/ui/Container";

import "./footer.css";

const accountNumber = "66 2530 0008 2090 1073 2242 0001";
const email = "kocia.oaza@gmail.com";

const footerLinks = [
    { href: "/", label: "Witaj" },
    { href: "/o-nas", label: "O nas" },
    { href: "/jak-pomagamy", label: "Jak pomagamy" },
    { href: "/koty", label: "Koty" },
    { href: "/jak-adoptowac", label: "Jak adoptować" },
    { href: "/porady", label: "Porady" },
    { href: "/polityka-prywatnosci", label: "Polityka prywatności" },
];

const socialLinks = [
    { href: "https://www.facebook.com/Kociooaza", label: "Facebook", icon: FaFacebookF },
    { href: "https://www.instagram.com/kociaoaza/", label: "Instagram", icon: FaInstagram },
    { href: "https://www.tiktok.com/@kocia.oaza", label: "TikTok", icon: FaTiktok },
];

export default function Footer() {
    const [linksOpen, setLinksOpen] = useState(false);
    const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
    const resetCopyFeedback = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (resetCopyFeedback.current) clearTimeout(resetCopyFeedback.current);
        };
    }, []);

    async function handleCopy() {
        if (resetCopyFeedback.current) clearTimeout(resetCopyFeedback.current);

        try {
            await navigator.clipboard.writeText(accountNumber);
            setCopyStatus("copied");
            resetCopyFeedback.current = setTimeout(() => setCopyStatus("idle"), 2000);
        } catch {
            setCopyStatus("error");
        }
    }

    return (
        <footer className="footer">
            <Container>
                <div className="footer__grid">
                    <div className="footer__column">
                        <h2 className="type-card">Stowarzyszenie Kocia Oaza Koci Raj</h2>
                        <p className="type-body footer__description">
                            Pomagamy kotom znaleźć kochające domy. Każdy kotek
                            zasługuje na bezpieczne i szczęśliwe miejsce.
                        </p>
                    </div>

                    <div className="footer__column footer__links-column" data-open={linksOpen}>
                        <h2 className="type-card footer__links-title">Linki</h2>
                        <button
                            type="button"
                            className="footer__links-toggle control-focus"
                            onClick={() => setLinksOpen((previous) => !previous)}
                            aria-expanded={linksOpen}
                            aria-controls="footer-links"
                        >
                            Linki
                            <ChevronDown size={20} aria-hidden="true" />
                        </button>

                        <nav id="footer-links" className="footer__links" aria-label="Linki w stopce">
                            {footerLinks.map(({ href, label }) => (
                                <Link key={href} href={href} className="control-focus">
                                    {label}
                                </Link>
                            ))}
                            <button
                                type="button"
                                className="footer__cookie-settings control-focus"
                                onClick={(event) => window.dispatchEvent(new CustomEvent("kocia-oaza-open-cookie-settings", {
                                    detail: event.currentTarget,
                                }))}
                            >
                                Ustawienia cookies
                            </button>
                        </nav>
                    </div>

                    <div className="footer__column">
                        <h2 className="type-card">Kontakt</h2>
                        <address className="footer__contact">
                            <a className="control-focus" href={`mailto:${email}`}>{email}</a>
                            <a className="control-focus" href="tel:+48515621000">515 621 000</a>
                            <span>Warszawa</span>
                        </address>

                        <div className="footer__social">
                            {socialLinks.map(({ href, label, icon: Icon }) => (
                                <a
                                    key={href}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="control-focus"
                                >
                                    <Icon size={16} aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="footer__column">
                        <h2 className="type-card">Wesprzyj nas</h2>
                        <div className="footer__donations">
                            <div>
                                <span className="type-caption">Numer konta</span>
                                <div className="footer__account">
                                    <span className="footer__account-number">{accountNumber}</span>
                                    <button
                                        type="button"
                                        className="footer__copy control-focus"
                                        aria-label="Kopiuj numer konta"
                                        onClick={handleCopy}
                                    >
                                        {copyStatus === "copied"
                                            ? <FiCheck size={18} aria-hidden="true" />
                                            : <FiCopy size={18} aria-hidden="true" />}
                                    </button>
                                </div>
                                <p className="footer__copy-status type-caption" role="status">
                                    {copyStatus === "copied" && "Skopiowano numer konta."}
                                    {copyStatus === "error" && "Nie udało się skopiować numeru. Możesz zaznaczyć go ręcznie."}
                                </p>
                            </div>

                            <div className="footer__payment">
                                <span className="type-caption">PayPal</span>
                                <a className="control-focus" href={`mailto:${email}`}>{email}</a>
                            </div>

                            <a
                                href="https://www.ratujemyzwierzaki.pl/kociaoaza"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="footer__donate-link control-focus"
                            >
                                Wesprzyj na RatujemyZwierzaki <span aria-hidden="true">→</span>
                            </a>

                            <div className="footer__tax">
                                <strong>Podaruj nam 1,5%</strong>
                                <span>KRS 0000270261</span>
                                <span>Cel szczegółowy</span>
                                <span>Kocia Oaza Koci Raj 13231</span>
                            </div>
                        </div>
                    </div>
                </div>

                <p className="footer__bottom type-caption">
                    © 2026 Stowarzyszenie Kocia Oaza Koci Raj. Każdy kotek
                    zasługuje na miłość.
                </p>
            </Container>
        </footer>
    );
}
