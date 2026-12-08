"use client";

import { useEffect, useRef, useState } from "react";

import Container from "@/app/components/ui/Container";
import Button from "@/app/components/ui/Button";
import ChoiceButton from "@/app/components/ui/ChoiceButton";
import {
    adoptionFormLimits,
    type AdoptionFormType,
    adoptionReasonMinLength,
    aloneTimes,
    homeTypes,
    isAdoptionEmail,
    isAdoptionPhone,
} from "@/lib/adoption/form-validation";

import { ArrowLeft, ArrowRight, Heart, Home, CheckCircle } from "lucide-react";

/* =========================
   🧠 TYPES
========================= */

type Cat = {
    id?: string;
    name?: string;
    slug?: string;
    image_url?: string | null;
    media?: {
        url: string;
        is_primary?: boolean | null;
    }[] | null;
};

type Props = {
    cat: Cat;
    initialType?: AdoptionFormType;
};

/* =========================
   🖼 HELPERS
========================= */

const getPrimaryImage = (cat: Cat) => {
    return (
        cat.media?.find((m) => m.is_primary)?.url ||
        cat.media?.[0]?.url ||
        cat.image_url ||
        "/avatar.jpg"
    );
};

const initialForm = {
    name: "",
    email: "",
    phone: "",
    homeType: "",
    balcony: "",
    secured: "",
    people: "",
    children: "",
    childrenAge: "",
    agreement: "",
    aloneTime: "",
    experience: "",
    experienceDesc: "",
    reason: "",
    type: "",
};

type ValidatedField = "name" | "email" | "phone" | "reason";

export default function FormClient({ cat, initialType }: Props) {
    const [step, setStep] = useState(initialType ? 1 : 0);
    const previousStep = useRef(step);
    const stepHeading = useRef<HTMLHeadingElement>(null);
    const [form, setForm] = useState(() => ({ ...initialForm, type: initialType ?? "" }));
    const [submitError, setSubmitError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [touched, setTouched] = useState<Partial<Record<ValidatedField, boolean>>>({});
    const [attemptedStep, setAttemptedStep] = useState<number | null>(null);

    useEffect(() => {
        if (previousStep.current === step) return;
        previousStep.current = step;
        stepHeading.current?.focus();
    }, [step]);

    const catName = cat?.name || "kota 🐾";
    const formTitle = form.type === "temporary"
        ? "Zgłoszenie do domu tymczasowego"
        : "Zgłoszenie adopcyjne";

    const update = (field: keyof typeof initialForm, value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        setSubmitError("");
    };

    const markTouched = (field: ValidatedField) => {
        setTouched((previous) => ({ ...previous, [field]: true }));
    };

    /* =========================
       🔐 WALIDACJE
    ========================= */

    const isBalconyAnswerComplete = form.balcony === "no" || Boolean(form.secured);
    const isStep5Valid = form.reason.trim().length >= adoptionReasonMinLength;
    const showStepErrors = attemptedStep === step;

    const contactErrors = {
        name: !form.name.trim() ? "Wpisz imię i nazwisko." : "",
        email: !isAdoptionEmail(form.email) ? "Podaj poprawny adres e-mail." : "",
        phone: !isAdoptionPhone(form.phone) ? "Podaj poprawny numer telefonu." : "",
    };
    const visibleContactErrors = {
        name: (showStepErrors || touched.name) && contactErrors.name,
        email: (showStepErrors || touched.email) && contactErrors.email,
        phone: (showStepErrors || touched.phone) && contactErrors.phone,
    };
    const stepHints = [
        "",
        Object.values(contactErrors).filter(Boolean).join(" "),
        [
            !form.homeType && "Wybierz typ mieszkania.",
            !form.balcony && "Odpowiedz, czy masz balkon.",
            form.balcony === "yes" && !isBalconyAnswerComplete && "Wybierz odpowiedź o zabezpieczeniu balkonu.",
        ].filter(Boolean).join(" "),
        form.agreement !== "yes" ? "Do wysłania zgłoszenia potrzebna jest zgoda wszystkich domowników." : "",
        !form.aloneTime ? "Wybierz, ile godzin kot spędzałby sam w domu." : "",
    ];
    const stepHint = stepHints[step];
    const visibleStepHint = step === 1
        ? Object.values(visibleContactErrors).filter(Boolean).join(" ")
        : showStepErrors && stepHint;
    const showReasonError = !isStep5Valid && (showStepErrors || touched.reason);

    const [success, setSuccess] = useState(false);

    const goToStep = (nextStep: number) => {
        setAttemptedStep(null);
        setStep(nextStep);
    };

    const handleNext = () => {
        if (stepHint) {
            setAttemptedStep(step);
            return;
        }
        goToStep(step + 1);
    };

    const handleSubmit = async () => {
        if (submitting) return;
        if (!isStep5Valid) {
            setAttemptedStep(step);
            return;
        }
        setSubmitting(true);
        setSubmitError("");

        try {
            const response = await fetch("/api/adoption", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    cat_id: cat?.id ?? null,
                    form_type: form.type,
                    data: form,
                }),
            });

            if (!response.ok) {
                const result: unknown = await response.json().catch(() => null);
                if ((response.status === 400 || response.status === 429) && result && typeof result === "object"
                    && "error" in result && typeof result.error === "string") {
                    setSubmitError(result.error);
                    return;
                }
                throw new Error("Nie udało się wysłać zgłoszenia");
            }

            setSuccess(true);
        } catch {
            setSubmitError("Nie udało się wysłać zgłoszenia. Spróbuj ponownie.");
        } finally {
            setSubmitting(false);
        }
    };

    if (success) {
        return (
            <main className="adoption-page">
                <Container width="narrow">
                    <div className="adoption-form form-success">

                        <div className="form-success__icon">
                            <CheckCircle size={48} />
                        </div>

                        <h1 className="type-title">
                            Zgłoszenie wysłane!
                        </h1>

                        <p className="type-body">
                            Dziękujemy!
                        </p>

                        <p className="type-caption">
                            Skontaktujemy się z Tobą wkrótce.
                        </p>

                        <Button href={cat?.slug ? `/koty/${cat.slug}` : "/koty"}>
                            {cat?.slug ? "Wróć do profilu kota" : "Zobacz wszystkie koty"}
                        </Button>

                    </div>
                </Container>
            </main>
        );
    }

    return (
        <main className="adoption-page">
            <Container width="narrow">
                <div className="adoption-form">

                    <Button
                        href={cat?.slug ? `/koty/${cat.slug}` : "/koty"}
                        mode="outline"
                        className="button--icon"
                        ariaLabel={cat?.slug ? "Wróć do profilu kota" : "Wróć do listy kotów"}
                    >
                        <ArrowLeft size={18} />
                    </Button>

                    {step > 0 && (
                        <>
                            <div className="progress">
                                <div
                                    className="progress__bar"
                                    style={{ width: `${(step / 5) * 100}%` }}
                                />
                            </div>
                            <p className="type-caption text-center">
                                Krok {step} z 5
                            </p>
                        </>
                    )}

                    <h1
                        className="type-title"
                        ref={step === 0 ? stepHeading : undefined}
                        tabIndex={step === 0 ? -1 : undefined}
                    >
                        {step === 0 ? "Formularz zgłoszeniowy" : formTitle}
                    </h1>

                    {cat?.id ? (
                        <div className="form-cat">
                            <img
                                src={getPrimaryImage(cat)}
                                alt={cat.name}
                                className="form-cat__image"
                            />
                            <p className="form-cat__name">{cat.name}</p>
                        </div>
                    ) : (
                        <p className="text text-center">
                            Wypełnij formularz — pomożemy dobrać idealnego kota 🐾
                        </p>
                    )}

                    {/* STEP 0 */}
                    {step === 0 && (
                        <>
                            <p className="text text-center">
                                Jak chcesz pomóc {catName}? ❤️
                            </p>

                            <div className="grid-2">
                                <button
                                    type="button"
                                    className="card-base card-base--center control-focus"
                                    aria-pressed={form.type === "adoption"}
                                    onClick={() => {
                                        update("type", "adoption");
                                        goToStep(1);
                                    }}
                                >
                                    <Home aria-hidden="true" />
                                    <span className="type-card">Dom stały</span>
                                    <span>Chcę adoptować kota</span>
                                </button>

                                <button
                                    type="button"
                                    className="card-base card-base--center control-focus"
                                    aria-pressed={form.type === "temporary"}
                                    onClick={() => {
                                        update("type", "temporary");
                                        goToStep(1);
                                    }}
                                >
                                    <Heart aria-hidden="true" />
                                    <span className="type-card">Dom tymczasowy</span>
                                    <span>Chcę pomóc tymczasowo</span>
                                </button>
                            </div>
                        </>
                    )}

                    {/* STEP 1 */}
                    {step === 1 && (
                        <>
                            <h2 className="type-section" ref={stepHeading} tabIndex={-1}>Dane kontaktowe</h2>

                            <div className="floating-field">
                                <input
                                    id="adoption-name"
                                    placeholder=" "
                                    value={form.name}
                                    maxLength={adoptionFormLimits.name}
                                    className={visibleContactErrors.name ? "input-error" : ""}
                                    aria-invalid={Boolean(visibleContactErrors.name)}
                                    autoComplete="name"
                                    onBlur={() => markTouched("name")}
                                    onChange={(e) => update("name", e.target.value)}
                                />
                                <label htmlFor="adoption-name">Imię i nazwisko</label>
                            </div>

                            <div className="floating-field">
                                <input
                                    id="adoption-email"
                                    placeholder=" "
                                    value={form.email}
                                    maxLength={adoptionFormLimits.email}
                                    className={visibleContactErrors.email ? "input-error" : ""}
                                    aria-invalid={Boolean(visibleContactErrors.email)}
                                    type="email"
                                    autoComplete="email"
                                    onBlur={() => markTouched("email")}
                                    onChange={(e) => update("email", e.target.value)}
                                />
                                <label htmlFor="adoption-email">Adres e-mail</label>
                            </div>

                            <div className="floating-field">
                                <input
                                    id="adoption-phone"
                                    placeholder=" "
                                    value={form.phone}
                                    maxLength={adoptionFormLimits.phone}
                                    className={visibleContactErrors.phone ? "input-error" : ""}
                                    aria-invalid={Boolean(visibleContactErrors.phone)}
                                    type="tel"
                                    autoComplete="tel"
                                    onBlur={() => markTouched("phone")}
                                    onChange={(e) => update("phone", e.target.value)}
                                />
                                <label htmlFor="adoption-phone">Numer telefonu</label>
                            </div>
                        </>
                    )}

                    {/* STEP 2 */}
                    {step === 2 && (
                        <>
                            <h2 className="type-section" ref={stepHeading} tabIndex={-1}>Twoje mieszkanie</h2>

                            <div className="form-section">
                                <p>Typ mieszkania</p>
                                <div className="button-group">
                                    {homeTypes.map((type) => (
                                        <ChoiceButton
                                            key={type}
                                            selected={form.homeType === type}
                                            onClick={() => update("homeType", type)}
                                        >
                                            {type === "flat" ? "Mieszkanie" : "Dom"}
                                        </ChoiceButton>
                                    ))}
                                </div>
                            </div>

                            <div className="form-section">
                                <p>Czy masz balkon?</p>
                                <div className="button-group">
                                    <ChoiceButton selected={form.balcony === "yes"} onClick={() => update("balcony", "yes")}>Tak</ChoiceButton>
                                    <ChoiceButton selected={form.balcony === "no"} onClick={() => update("balcony", "no")}>Nie</ChoiceButton>
                                </div>
                            </div>

                            {form.balcony === "yes" && (
                                <div className="form-section">
                                    <p>Czy balkon jest zabezpieczony dla kota?</p>
                                    <div className="button-group">
                                        <ChoiceButton selected={form.secured === "yes"} onClick={() => update("secured", "yes")}>Tak</ChoiceButton>
                                        <ChoiceButton selected={form.secured === "no"} onClick={() => update("secured", "no")}>Zabezpieczę</ChoiceButton>
                                    </div>
                                    {form.secured === "no" && (
                                        <p className="info">
                                            Zabezpieczenie balkonu jest wymagane przed adopcją, ale możesz je zrobić później 🙂
                                        </p>
                                    )}
                                </div>
                            )}
                        </>
                    )}

                    {/* STEP 3 */}
                    {step === 3 && (
                        <>
                            <h2 className="type-section" ref={stepHeading} tabIndex={-1}>Domownicy</h2>

                            <div className="form-section floating-field">
                                <input
                                    id="adoption-people"
                                    placeholder=" "
                                    value={form.people}
                                    maxLength={adoptionFormLimits.people}
                                    onChange={(e) => update("people", e.target.value)}
                                />
                                <label htmlFor="adoption-people">Liczba domowników (opcjonalnie)</label>
                            </div>

                            <div className="form-section">
                                <p>Czy w domu mieszkają dzieci? (opcjonalnie)</p>
                                <div className="button-group">
                                    <ChoiceButton selected={form.children === "yes"} onClick={() => update("children", "yes")}>Tak</ChoiceButton>
                                    <ChoiceButton selected={form.children === "no"} onClick={() => update("children", "no")}>Nie</ChoiceButton>
                                </div>
                            </div>

                            {form.children === "yes" && (
                                <div className="form-section floating-field">
                                    <input
                                        id="adoption-children-age"
                                        placeholder=" "
                                        value={form.childrenAge}
                                        maxLength={adoptionFormLimits.childrenAge}
                                        onChange={(e) => update("childrenAge", e.target.value)}
                                    />
                                    <label htmlFor="adoption-children-age">Wiek dzieci (opcjonalnie)</label>
                                </div>
                            )}

                            <div className="form-section">
                                <p>Czy wszyscy domownicy zgadzają się na przyjęcie kota?</p>
                                <div className="button-group">
                                    <ChoiceButton selected={form.agreement === "yes"} onClick={() => update("agreement", "yes")}>Tak</ChoiceButton>
                                    <ChoiceButton selected={form.agreement === "no"} onClick={() => update("agreement", "no")}>Nie</ChoiceButton>
                                </div>
                            </div>


                        </>
                    )}

                    {/* STEP 4 */}
                    {step === 4 && (
                        <>
                            <h2 className="type-section" ref={stepHeading} tabIndex={-1}>Opieka</h2>

                            <p id="adoption-alone-time">
                                Ile godzin w ciągu typowego dnia kot spędzałby sam w domu?
                            </p>
                            <div className="button-group" role="group" aria-labelledby="adoption-alone-time">
                                {aloneTimes.map((t) => (
                                    <ChoiceButton
                                        key={t}
                                        selected={form.aloneTime === t}
                                        onClick={() => update("aloneTime", t)}
                                    >
                                        {t} h
                                    </ChoiceButton>
                                ))}
                            </div>

                            <p>Czy masz doświadczenie w opiece nad kotem? (opcjonalnie)</p>

                            <div className="button-group">
                                <ChoiceButton
                                    selected={form.experience === "yes"}
                                    onClick={() => update("experience", "yes")}
                                >
                                    Tak, mam doświadczenie
                                </ChoiceButton>

                                <ChoiceButton
                                    selected={form.experience === "no"}
                                    onClick={() => update("experience", "no")}
                                >
                                    Nie, to mój pierwszy kot
                                </ChoiceButton>
                            </div>

                            {form.experience === "yes" && (
                                <div className="floating-field">
                                    <textarea
                                        id="adoption-experience"
                                        placeholder=" "
                                        value={form.experienceDesc}
                                        maxLength={adoptionFormLimits.experienceDesc}
                                        onChange={(e) => update("experienceDesc", e.target.value)}
                                    />
                                    <label htmlFor="adoption-experience">Opis doświadczenia (opcjonalnie)</label>
                                </div>
                            )}

                            {form.experience === "no" && (
                                <p className="info">
                                    Brak doświadczenia to nie problem! Pomożemy Ci 🐾
                                </p>
                            )}
                        </>
                    )}

                    {/* STEP 5 */}
                    {step === 5 && (
                        <>
                            <h2 className="type-section" id="adoption-reason-question" ref={stepHeading} tabIndex={-1}>
                                {form.type === "temporary"
                                    ? "Dlaczego chcesz zostać domem tymczasowym dla kota?"
                                    : "Dlaczego chcesz adoptować kota?"}
                            </h2>

                            <div className="floating-field">
                                <textarea
                                    id="adoption-reason"
                                    aria-labelledby="adoption-reason-question adoption-reason-label"
                                    placeholder=" "
                                    aria-describedby="adoption-reason-minimum"
                                    aria-invalid={Boolean(showReasonError)}
                                    value={form.reason}
                                    maxLength={adoptionFormLimits.reason}
                                    onBlur={() => markTouched("reason")}
                                    onChange={(e) => update("reason", e.target.value)}
                                />
                                <label id="adoption-reason-label" htmlFor="adoption-reason">Uzasadnienie</label>
                            </div>

                            <p id="adoption-reason-minimum" className={showReasonError ? "warning" : "type-caption"}>
                                Minimum {adoptionReasonMinLength} znaków.
                            </p>
                        </>
                    )}

                    {submitError && <p className="warning" role="alert">{submitError}</p>}

                    {/* NAV */}
                    {step > 0 && (
                        <div className="form-nav">
                            <Button mode="outline" size="large" onClick={() => goToStep(step - 1)} disabled={submitting}>
                                Wstecz
                            </Button>

                            {step < 5 ? (
                                <Button size="large" onClick={handleNext}>
                                    Dalej <ArrowRight size={16} />
                                </Button>
                            ) : (
                                <Button
                                    size="large"
                                    onClick={handleSubmit}
                                    disabled={submitting}
                                >
                                    {submitting ? "Wysyłanie…" : "Wyślij zgłoszenie 🐾"}
                                </Button>
                            )}
                        </div>
                    )}

                    {visibleStepHint && (
                        <p className="warning text-center" role="status">
                            {visibleStepHint}
                        </p>
                    )}

                </div>
            </Container>
        </main>
    );
}
