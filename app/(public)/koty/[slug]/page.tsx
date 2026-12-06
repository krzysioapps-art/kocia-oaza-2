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
import CatMedia from "@/app/components/koty/CatMedia";
import { labelCatMedia, sortCatMedia } from "@/lib/utils/catMedia";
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

function getStatusLabel(status?: string) {
    const labels: Record<string, string> = {
        available: "Szuka domu",
        reserved: "Zarezerwowany",
        adopted: "Adoptowany",
        deceased: "Za tęczowym mostem",
    };

    return status ? labels[status] ?? "Brak danych" : "Brak danych";
}

function getOptionLabel(
    options: readonly { value: string; label: string }[],
    value: string | null | undefined,
) {
    return options.find((option) => option.value === value)?.label ?? "Brak danych";
}

function getBooleanLabel(value: boolean | null | undefined) {
    if (value === null || value === undefined) {
        return "Brak danych";
    }

    return value ? "Tak" : "Nie";
}

type CatImageSource = {
    image_url?: string | null;
    media?: { url: string | null; is_primary?: boolean | null }[] | null;
};

function getPrimaryImage(cat: CatImageSource, fallback = "/avatar.jpg") {
    return (
        cat.media?.find((medium) => medium.is_primary)?.url ||
        cat.media?.[0]?.url ||
        cat.image_url ||
        fallback
    );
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
            image_url,
            media:cat_media(url, is_primary)
        `)
        .eq("slug", slug)
        .is("deleted_at", null)
        .maybeSingle();

    if (!cat) {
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
    const description = available
        ? cat.description?.slice(0, 160) || `Poznaj ${cat.name} i daj mu dom.`
        : `Poznaj historię kota ${cat.name}.`;
    const image = getPrimaryImage(cat, "https://new.kocia-oaza.pl/og-default.jpg");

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

    // 🖼️ MEDIA
    const media: CatMediaItem[] = cat.media ?? [];
    const allMedia = labelCatMedia(cat.name, sortCatMedia(media))
        .map(({ id, url, media_type, label }) => ({ id, url, media_type, label }));
    const primaryImage = getPrimaryImage(cat);
    const mainPhotoLabel = allMedia.find(({ url, media_type }) => url === primaryImage && media_type !== "video")?.label
        ?? (primaryImage === "/avatar.jpg" ? "" : `${cat.name?.trim() || "Kot"} – zdjęcie 1`);

    const isAdopted = cat.status === "adopted";

    const available = isCatAvailableForAdoption(cat.status);
    const virtualAdoptionUrl = available || cat.status === "reserved" ? cat.virtual_adoption_url : null;
    const showShare = !isAdopted;
    const actionCount = Number(available) + Number(Boolean(virtualAdoptionUrl)) + Number(showShare);
    const waitingLabel = available ? getWaitingLabel(cat.arrival_date) : null;

    return (
        <main className={`cat-page ${cat.gender === "female" ? "cat--female" : "cat--male"}`}>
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
                                    <h1 className="cat-profile-banner__name type-title">{cat.name}</h1>
                                    <div className="cat-profile-banner__age">
                                        <Clock size={16} aria-hidden="true" />
                                        <span>{formatAge(cat.birth_date) || "Brak danych"}</span>
                                    </div>
                                </div>

                                <span className={`cat-profile-status cat-profile-status--${cat.status ?? "unknown"}`}>
                                    {getStatusLabel(cat.status)}
                                </span>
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
                                <div className="cat-profile-fact">
                                    <MapPin size={18} aria-hidden="true" />
                                    <div>
                                        <span>Lokalizacja</span>
                                        <strong>{getOptionLabel(CAT_LOCATIONS, cat.location)}</strong>
                                    </div>
                                </div>

                                <div className="cat-profile-fact">
                                    <CalendarDays size={18} aria-hidden="true" />
                                    <div>
                                        <span>Rok urodzenia</span>
                                        <strong>{cat.birth_date?.slice(0, 4) ?? "Brak danych"}</strong>
                                    </div>
                                </div>

                                <div className="cat-profile-fact">
                                    <Weight size={18} aria-hidden="true" />
                                    <div>
                                        <span>Waga</span>
                                        <strong>{cat.weight ?? "Brak danych"}</strong>
                                    </div>
                                </div>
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

                                <div className="cat-health__grid">
                                    <div className="cat-health__item">
                                        <span>Sterylizacja</span>
                                        <strong>{getBooleanLabel(cat.sterilized)}</strong>
                                    </div>
                                    <div className="cat-health__item">
                                        <span>Szczepienia</span>
                                        <strong>{getBooleanLabel(cat.vaccinated)}</strong>
                                    </div>
                                    <div className="cat-health__item">
                                        <span>Odrobaczenie</span>
                                        <strong>{getBooleanLabel(cat.dewormed)}</strong>
                                    </div>
                                    <div className="cat-health__item">
                                        <span>FIV</span>
                                        <strong>{getOptionLabel(CAT_FIV_OPTIONS, cat.fiv_status)}</strong>
                                    </div>
                                    <div className="cat-health__item">
                                        <span>FeLV</span>
                                        <strong>{getOptionLabel(CAT_FELV_OPTIONS, cat.felv_status)}</strong>
                                    </div>
                                </div>
                            </section>
                        )}

                        <section className="cat-story card-base" id="story">
                            <h2 className="type-section">Historia {cat.name}</h2>

                            {cat.description ? (
                                <p className="type-body">{cat.description}</p>
                            ) : (
                                <div className="cat-profile__empty">
                                    <p>Brak opisu dla tego kota</p>
                                </div>
                            )}
                        </section>

                        <section className="cat-media card-base" id="media">
                            <h2 className="type-section">Zdjęcia i filmy</h2>
                            <CatMedia media={allMedia} />
                        </section>
                    </div>
                </Container>
            </section>
        </main>
    );
}
