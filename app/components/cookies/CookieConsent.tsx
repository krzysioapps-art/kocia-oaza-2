"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import ModalDialog from "@/app/components/ui/ModalDialog";
import Button from "@/app/components/ui/Button";

import "@/app/style/ui/cookie-consent.css";

const GA_ID = "G-CE0WXQ1L85";
const CONSENT_COOKIE = "kocia-oaza-cookie-consent";
const CONSENT_CHANGE_EVENT = "kocia-oaza-cookie-consent-changed";
const CONSENT_MAX_AGE = 60 * 60 * 24 * 180; // 180 dni

type Consent = "granted" | "denied";

declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
        [key: `ga-disable-${string}`]: boolean | undefined;
    }
}

function getConsent(): Consent | null {
    const match = document.cookie
        .split("; ")
        .find((cookie) =>
            cookie.startsWith(`${CONSENT_COOKIE}=`)
        );

    if (!match) return null;

    const value = match.split("=")[1];

    if (value === "granted" || value === "denied") {
        return value;
    }

    return null;
}

function saveConsent(consent: Consent) {
    document.cookie = [
        `${CONSENT_COOKIE}=${consent}`,
        `Max-Age=${CONSENT_MAX_AGE}`,
        "Path=/",
        "SameSite=Lax",
    ].join("; ");
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
}

function subscribeToConsent(onChange: () => void) {
    window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
}

function getServerConsent() {
    return undefined;
}

function deleteGoogleAnalyticsCookies() {
    const cookies = document.cookie.split(";");

    for (const cookie of cookies) {
        const name = cookie.split("=")[0].trim();

        if (
            name === "_ga" ||
            name.startsWith("_ga_") ||
            name === "_gid" ||
            name.startsWith("_gat_")
        ) {
            document.cookie = [
                `${name}=`,
                "Max-Age=0",
                "Path=/",
                "SameSite=Lax",
            ].join("; ");

            document.cookie = [
                `${name}=`,
                "Max-Age=0",
                "Path=/",
                "Domain=" + window.location.hostname,
                "SameSite=Lax",
            ].join("; ");
        }
    }
}

function loadGoogleAnalytics() {
    if (document.getElementById("google-analytics-script")) {
        return;
    }

    window.dataLayer = window.dataLayer || [];

    window.gtag = function (...args: unknown[]) {
        window.dataLayer?.push(args);
    };

    window.gtag("consent", "default", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
    });

    window.gtag("js", new Date());

    window.gtag("consent", "update", {
        analytics_storage: "granted",
    });

    window.gtag("config", GA_ID);

    const script = document.createElement("script");

    script.id = "google-analytics-script";
    script.async = true;
    script.src =
        `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;

    document.head.appendChild(script);
}

function disableGoogleAnalytics() {
    window[`ga-disable-${GA_ID}`] = true;

    if (typeof window.gtag === "function") {
        window.gtag("consent", "update", {
            analytics_storage: "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied",
        });
    }

    deleteGoogleAnalyticsCookies();
}

export default function CookieConsent() {
    const consent = useSyncExternalStore(subscribeToConsent, getConsent, getServerConsent);

    const [settingsOpen, setSettingsOpen] =
        useState(false);
    const [settingsTrigger, setSettingsTrigger] = useState<HTMLElement | null>(null);

    const [analyticsEnabled, setAnalyticsEnabled] =
        useState(false);

    useEffect(() => {
        if (consent === "granted") {
            window[`ga-disable-${GA_ID}`] = false;
            loadGoogleAnalytics();
        } else if (consent === "denied") {
            disableGoogleAnalytics();
        }
    }, [consent]);

    useEffect(() => {
        const openSettings = (event: Event) => {
            const currentConsent = getConsent();
            const trigger = event instanceof CustomEvent ? event.detail : document.activeElement;
            setSettingsTrigger(trigger instanceof HTMLElement ? trigger : null);

            setAnalyticsEnabled(
                currentConsent === "granted"
            );

            setSettingsOpen(true);
        };

        window.addEventListener(
            "kocia-oaza-open-cookie-settings",
            openSettings
        );

        return () => {
            window.removeEventListener(
                "kocia-oaza-open-cookie-settings",
                openSettings
            );
        };
    }, []);

    const acceptAll = () => {
        saveConsent("granted");

        setAnalyticsEnabled(true);
        setSettingsOpen(false);
    };

    const rejectAll = () => {
        saveConsent("denied");

        setAnalyticsEnabled(false);
        setSettingsOpen(false);
    };

    const saveSettings = () => {
        if (analyticsEnabled) {
            acceptAll();
        } else {
            rejectAll();
        }
    };

    if (consent === undefined) {
        return null;
    }

    if (consent && !settingsOpen) {
        return null;
    }

    return (
        <>
            {!consent && (
                <div
                    className="cookie-consent"
                    hidden={settingsOpen}
                    role="dialog"
                    aria-modal="false"
                    aria-labelledby="cookie-consent-title"
                >
                    <div className="cookie-consent__content">
                        <div>
                            <h2 id="cookie-consent-title">
                                Pliki cookies
                            </h2>

                            <p>
                                Używamy niezbędnych mechanizmów
                                technicznych oraz — za Twoją zgodą —
                                Google Analytics do statystycznej analizy
                                korzystania z serwisu.
                            </p>

                            <p>
                                Możesz zaakceptować analitykę, odrzucić ją
                                albo wybrać ustawienia.
                            </p>
                        </div>

                        <div className="cookie-consent__actions">
                            <Button
                                mode="text"
                                className="cookie-consent__button"
                                onClick={(event) => {
                                    setSettingsTrigger(event.currentTarget);
                                    setSettingsOpen(true);
                                }}
                            >
                                Ustawienia
                            </Button>

                            <Button mode="outline"
                                className="cookie-consent__button"
                                onClick={rejectAll}
                            >
                                Odrzucam
                            </Button>

                            <Button mode="outline"
                                className="cookie-consent__button"
                                onClick={acceptAll}
                            >
                                Akceptuję
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {settingsOpen && (
                <ModalDialog
                    className="cookie-settings cookie-settings__panel"
                    aria-labelledby="cookie-settings-title"
                    onClose={() => setSettingsOpen(false)}
                    returnFocusTo={settingsTrigger}
                >
                    <div className="cookie-settings__header">
                        <div>
                            <h2 id="cookie-settings-title">
                                Ustawienia cookies
                            </h2>

                            <p>
                                Wybierz, na jakie dodatkowe
                                mechanizmy wyrażasz zgodę.
                            </p>
                        </div>

                        <button
                            type="button"
                            className="cookie-settings__close"
                            onClick={() =>
                                setSettingsOpen(false)
                            }
                            aria-label="Zamknij ustawienia cookies"
                            data-dialog-focus
                        >
                            ×
                        </button>
                    </div>

                    <div className="cookie-settings__option">
                        <div>
                            <strong>
                                Niezbędne
                            </strong>

                            <p>
                                Mechanizmy potrzebne do działania
                                strony i zapamiętania Twojego wyboru
                                dotyczącego cookies. Są zawsze aktywne.
                            </p>
                        </div>

                        <span className="cookie-settings__status">
                            Zawsze aktywne
                        </span>
                    </div>

                    <div className="cookie-settings__option">
                        <div>
                            <strong>
                                Analityczne
                            </strong>

                            <p>
                                Google Analytics pomaga nam
                                analizować korzystanie z serwisu
                                i poprawiać jego działanie.
                            </p>
                        </div>

                        <label className="cookie-settings__switch">
                            <input
                                type="checkbox"
                                aria-label="Analityczne pliki cookies"
                                checked={analyticsEnabled}
                                onChange={(event) =>
                                    setAnalyticsEnabled(
                                        event.target.checked
                                    )
                                }
                            />

                            <span />
                        </label>
                    </div>

                    <div className="cookie-settings__actions">
                        <Button mode="outline" className="cookie-consent__button"
                            onClick={rejectAll}
                        >
                            Odrzuć analityczne
                        </Button>

                        <Button mode="outline" className="cookie-consent__button"
                            onClick={saveSettings}
                        >
                            Zapisz wybór
                        </Button>
                    </div>
                </ModalDialog>
            )}
        </>
    );
}
