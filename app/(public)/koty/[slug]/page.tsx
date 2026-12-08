import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Container from "@/app/components/ui/Container";
import Button from "@/app/components/ui/Button";
import {
    CalendarDays,
    Clock,
    HeartPulse,
    MapPin,
    Weight,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import CatStatusBadge from "@/app/components/koty/CatStatusBadge";
import CatMedia from "@/app/components/koty/CatMedia";
import { getCatPhoto, labelCatMedia, sortCatMedia } from "@/lib/utils/catMedia";
import type { CatMedia as CatMediaItem } from "@/types/cat";
import {
    CAT_FELV_OPTIONS,
    CAT_FIV_OPTIONS,
    CAT_LOCATIONS,
} from "@/types/cat";
import ShareBar from "@/app/components/ui/ShareButton";
import { formatAge } from "@/lib/utils/formatAge";
import { getWaitingLabel } from "@/lib/utils/getWaitingLabel";
import { isCatAvailableForAdoption } from "@/lib/adoption/cat-availability";

type PageProps = {
    params: Promise<{ slug: string }>;
};

/* =========================
   🧠 HELPERS
   ========================= */

function getOptionLabel(
    options: readonly { value: string; label: string }[],
    value: string | null | undefined,
) {
    return options.find((option) => option.value === value)?.label ?? null;
}

function getBooleanLabel(value: boolean | null | undefined) {
    if (typeof value !== "boolean") return null;
    return value ? "Tak" : "Nie";
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;

    const supabase = await createClient();

    const { data: cat } = await supabase
        .from("cats")
        .select(`
            name,
            status,
            description,
            slug,
            media:cat_media(url, media_type, is_primary)
        `)
        .eq("slug", slug)
        .is("deleted_at", null)
        .maybeSingle();

    const image = cat && getCatPhoto(cat);
    if (!cat || !image) {
        return {
            title: "Nie znaleziono kota",
            robots: { index: false, follow: false },
        };
    }

    const available = isCatAvailableForAdoption(cat.status);
    const statusSuffix: Record<string, string> = {
        reserved: "rezerwacja",
        adopted: "ma już dom",
        deceased: "za tęczowym mostem",
    };
    const suffix = cat.status ? statusSuffix[cat.status] : undefined;
    const title = available ? `${cat.name} szuka domu` : [cat.name, suffix].filter(Boolean).join(" — ");
    const description = cat.description?.trim().slice(0, 160) || (
        available ? `Poznaj ${cat.name} i daj mu dom.` : `Poznaj kota ${cat.name} z Kociej Oazy.`
    );

    return {
        title,
        description,

        alternates: {
            canonical: `https://new.kocia-oaza.pl/koty/${cat.slug}`,
        },

        robots: {
            index: true,
            follow: true,
        },

        openGraph: {
            title,
            description,
            url: `https://new.kocia-oaza.pl/koty/${cat.slug}`,
            siteName: "Kocia Oaza",
            images: [
                {
                    url: image,
                    width: 1200,
                    height: 630,
                },
            ],
            type: "article",
        },
    };
}

/* =========================
   🐱 PAGE
   ========================= */

export default async function CatPage({ params }: PageProps) {

    const { slug } = await params;
    const supabase = await createClient();

    // 🐱 CAT + MEDIA
    const { data: cat, error } = await supabase
        .from("cats")
        .select(`
      *,
      media:cat_media(*)
    `)
        .eq("slug", slug)
        .is("deleted_at", null)
        .maybeSingle();

    if (error) throw error;
    if (!cat) notFound();
    const primaryImage = getCatPhoto(cat);
    if (!primaryImage) notFound();

    // 🖼️ MEDIA
    const media: CatMediaItem[] = cat.media ?? [];
    const gallery = sortCatMedia(media.filter(({ url }) => url?.trim()));
    const allMedia = labelCatMedia(cat.name, gallery)
        .map(({ id, url, media_type, label }) => ({ id, url: url.trim(), media_type, label }));
    const mainPhotoLabel = allMedia.find(({ url, media_type }) => url === primaryImage && media_type !== "video")?.label
        ?? `${cat.name?.trim() || "Kot"} – zdjęcie 1`;

    const isAdopted = cat.status === "adopted";

    const available = isCatAvailableForAdoption(cat.status);
    const virtualAdoptionUrl = available || cat.status === "reserved" ? cat.virtual_adoption_url : null;
    const showShare = !isAdopted;
    const actionCount = Number(available) + Number(Boolean(virtualAdoptionUrl)) + Number(showShare);
    const waitingLabel = available ? getWaitingLabel(cat.arrival_date) : null;
    const story = cat.description?.trim();
    const age = formatAge(cat.birth_date);
    const birthYear = cat.birth_date && Number.isFinite(Date.parse(cat.birth_date))
        ? cat.birth_date.slice(0, 4)
        : null;

    const facts = [
        { label: "Lokalizacja", value: getOptionLabel(CAT_LOCATIONS, cat.location), icon: MapPin },
        { label: "Rok urodzenia", value: birthYear, icon: CalendarDays },
        { label: "Waga", value: String(cat.weight ?? "").trim(), icon: Weight },
    ];

    const health = [
        { label: "Sterylizacja", value: getBooleanLabel(cat.sterilized) },
        { label: "Szczepienia", value: getBooleanLabel(cat.vaccinated) },
        { label: "Odrobaczenie", value: getBooleanLabel(cat.dewormed) },
        { label: "FIV", value: cat.fiv_status === "unknown" ? null : getOptionLabel(CAT_FIV_OPTIONS, cat.fiv_status), fallback: "Brak wyniku" },
        { label: "FeLV", value: cat.felv_status === "unknown" ? null : getOptionLabel(CAT_FELV_OPTIONS, cat.felv_status), fallback: "Brak wyniku" },
    ];

    const hasHealthDetails = health.some(({ value }) => value !== null);

    return (
        <main className="cat-page">
            <section className="cat-profile-section">
                <Container>
                    <div className="cat-profile-banner">
                        <div className="cat-profile-banner__image-wrap">
                            <img
                                src={primaryImage}
                                alt={mainPhotoLabel}
                                className="cat-profile-banner__image"
                            />
                        </div>

                        <div className="cat-profile-banner__content">
                            <div className="cat-profile-banner__heading">
                                <div>
                                    <h1 className="cat-profile-banner__name type-title">{cat.name?.trim() || "Kot"}</h1>
                                    <div className="cat-profile-banner__age">
                                        <Clock size={16} aria-hidden="true" />
                                        <span>{age || "Wiek nieznany"}</span>
                                    </div>
                                </div>

                                <CatStatusBadge status={cat.status} />
                            </div>

                            {actionCount > 0 && (
                                <div className={`cat-actions cat-actions--${actionCount} cat-profile-banner__actions`}>
                                    {available && (
                                        <Button
                                            href={`/zgloszenie/${cat.slug}`}
                                            size="large"
                                            className="cat-cta"
                                        >
                                            Adoptuj
                                        </Button>
                                    )}

                                    {virtualAdoptionUrl && (
                                        <Button
                                            href={virtualAdoptionUrl}
                                            mode="outline"
                                            size="large"
                                            className="cat-cta"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Adoptuj wirtualnie
                                        </Button>
                                    )}

                                    {showShare && (
                                        <div className="cat-share">
                                            <ShareBar title="Sprawdź tego kota!" />
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="cat-profile-banner__facts">
                                {facts.map(({ label, value, icon: Icon }) => (
                                    <div className="cat-profile-fact" key={label}>
                                        <Icon size={18} aria-hidden="true" />
                                        <div>
                                            <span>{label}</span>
                                            {value ? (
                                                <strong>{value}</strong>
                                            ) : (
                                                <span className="cat-profile-missing-value">Nie podano</span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {waitingLabel && (
                                <div className="cat-urgency">
                                    <Clock size={16} aria-hidden="true" />
                                    <span>{waitingLabel}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </Container>
            </section>

            <section className="section section--alt cat-section">
                <Container>
                    <div className="cat-main">
                        {!isAdopted && (
                            <section className="cat-health card-base" id="health">
                                <div className="cat-section-heading">
                                    <HeartPulse size={20} aria-hidden="true" />
                                    <h2 className="type-section">Stan zdrowia</h2>
                                </div>

                                {hasHealthDetails ? (
                                    <div className="cat-health__grid">
                                        {health.map(({ label, value, fallback = "Nie podano" }) => (
                                            <div className="cat-health__item" key={label}>
                                                <span>{label}</span>
                                                {value ? (
                                                    <strong>{value}</strong>
                                                ) : (
                                                    <span className="cat-profile-missing-value">{fallback}</span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="cat-profile-empty type-body">Informacje o zdrowiu nie zostały jeszcze uzupełnione.</p>
                                )}
                            </section>
                        )}

                        <section className="cat-story card-base" id="story">
                            <h2 className="type-section">Historia</h2>
                            {story ? (
                                <p className="type-body">{story}</p>
                            ) : (
                                <p className="cat-profile-empty type-body">Historia tego kota nie została jeszcze opisana.</p>
                            )}
                        </section>

                        <section className="cat-media card-base" id="media">
                            <h2 className="type-section">Zdjęcia i filmy</h2>
                            {allMedia.length > 0 ? (
                                <CatMedia media={allMedia} />
                            ) : (
                                <p className="cat-profile-empty type-body">Nie dodano jeszcze zdjęć ani filmów do galerii.</p>
                            )}
                        </section>
                    </div>
                </Container>
            </section>
        </main>
    );
}
