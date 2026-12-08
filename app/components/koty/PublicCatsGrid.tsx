"use client";

import {
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

import {
    Search,
    SlidersHorizontal,
    X,
} from "lucide-react";

import Button from "@/app/components/ui/Button";
import { CheckboxField } from "@/app/components/ui/FormControls";
import CatCard from "./CatCard";
import StatusPanel from "@/app/components/ui/StatusPanel";

type CatStatus =
    | "available"
    | "reserved"
    | "adopted"
    | "deceased";

type Cat = {
    id: string;
    name: string;
    description: string | null;
    image: string;
    slug: string;

    status?: CatStatus | null;
    gender?: "male" | "female" | null;
    birth_date?: string | null;

    tags?: string[];

    arrival_date?: string | null;
};

type Props = {
    cats: Cat[];
};

type AgeFilter =
    | "kitten"
    | "young"
    | "adult"
    | "senior";

const STATUS_FILTERS: {
    value: CatStatus;
    label: string;
}[] = [
        {
            value: "available",
            label: "Szukają domu",
        },
        {
            value: "reserved",
            label: "Zarezerwowane",
        },
        {
            value: "adopted",
            label: "Adoptowane",
        },
        {
            value: "deceased",
            label: "Za tęczowym mostem",
        },
    ];

const GENDER_FILTERS = [
    {
        value: "female",
        label: "Kotki",
    },
    {
        value: "male",
        label: "Kocurki",
    },
] as const;

const AGE_FILTERS: {
    value: AgeFilter;
    label: string;
}[] = [
        {
            value: "kitten",
            label: "Kocięta — do 1 roku",
        },
        {
            value: "young",
            label: "Młode — 1–3 lata",
        },
        {
            value: "adult",
            label: "Dorosłe — 4–7 lat",
        },
        {
            value: "senior",
            label: "Seniorzy — 8+ lat",
        },
    ];

const DEFAULT_STATUSES: CatStatus[] = [
    "available",
    "reserved",
    "deceased",
];

function getCatAgeInYears(
    birthDate?: string | null
) {
    if (!birthDate) {
        return null;
    }

    const birth = new Date(
        `${birthDate}T00:00:00`
    );

    if (
        Number.isNaN(
            birth.getTime()
        )
    ) {
        return null;
    }

    const today = new Date();

    let age =
        today.getFullYear() -
        birth.getFullYear();

    const monthDifference =
        today.getMonth() -
        birth.getMonth();

    if (
        monthDifference < 0 ||
        (monthDifference === 0 &&
            today.getDate() <
            birth.getDate())
    ) {
        age -= 1;
    }

    return Math.max(0, age);
}

function matchesAgeFilter(
    birthDate: string | null | undefined,
    filter: AgeFilter
) {
    const age =
        getCatAgeInYears(
            birthDate
        );

    if (age === null) {
        return false;
    }

    switch (filter) {
        case "kitten":
            return age < 1;

        case "young":
            return age >= 1 && age <= 3;

        case "adult":
            return age >= 4 && age <= 7;

        case "senior":
            return age >= 8;

        default:
            return true;
    }
}

function normalizeTag(
    value: string
) {
    return value
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(
            /[\u0300-\u036f]/g,
            ""
        );
}

function FilterGroup<T extends string>({ title, options, isChecked, onToggle }: {
    title: string;
    options: readonly { value: T; label: string }[];
    isChecked: (value: T) => boolean;
    onToggle: (value: T) => void;
}) {
    return (
        <fieldset className="public-cats__filter-group">
            <legend>{title}</legend>
            <div className="public-cats__filters">
                {options.map(({ value, label }) => (
                    <CheckboxField key={value} checked={isChecked(value)} onChange={() => onToggle(value)}>
                        {label}
                    </CheckboxField>
                ))}
            </div>
        </fieldset>
    );
}

function FilterGroups({ statuses, genders, ages, tags, availableTags, onStatus, onGender, onAge, onTag }: {
    statuses: readonly CatStatus[];
    genders: readonly ("male" | "female")[];
    ages: readonly AgeFilter[];
    tags: readonly string[];
    availableTags: readonly string[];
    onStatus: (value: CatStatus) => void;
    onGender: (value: "male" | "female") => void;
    onAge: (value: AgeFilter) => void;
    onTag: (value: string) => void;
}) {
    return (
        <div className="public-cats__filter-groups">
            <FilterGroup title="Status" options={STATUS_FILTERS} isChecked={(value) => statuses.includes(value)} onToggle={onStatus} />
            <FilterGroup title="Płeć" options={GENDER_FILTERS} isChecked={(value) => genders.includes(value)} onToggle={onGender} />
            <FilterGroup title="Wiek" options={AGE_FILTERS} isChecked={(value) => ages.includes(value)} onToggle={onAge} />
            {availableTags.length > 0 && (
                <FilterGroup
                    title="Cechy"
                    options={availableTags.map((tag) => ({ value: tag, label: tag }))}
                    isChecked={(value) => tags.some((tag) => normalizeTag(tag) === normalizeTag(value))}
                    onToggle={onTag}
                />
            )}
        </div>
    );
}

export default function PublicCatsGrid({
    cats,
}: Props) {
    const [
        search,
        setSearch,
    ] = useState("");

    const [
        selectedStatuses,
        setSelectedStatuses,
    ] = useState<CatStatus[]>(
        DEFAULT_STATUSES
    );

    const [
        selectedGenders,
        setSelectedGenders,
    ] = useState<
        ("male" | "female")[]
    >([]);

    const [
        selectedAges,
        setSelectedAges,
    ] = useState<AgeFilter[]>(
        []
    );

    const [
        selectedTags,
        setSelectedTags,
    ] = useState<
        string[]
    >([]);

    const [
        isFilterModalOpen,
        setIsFilterModalOpen,
    ] = useState(false);

    const filterDialogRef = useRef<HTMLDialogElement>(null);
    const filterTriggerRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const dialog = filterDialogRef.current;
        if (!isFilterModalOpen || !dialog) return;

        const trigger = filterTriggerRef.current;
        const mobile = window.matchMedia("(max-width: 900px)");
        if (!dialog.open) dialog.showModal();

        const closeOnDesktop = (event: MediaQueryListEvent) => {
            if (!event.matches) setIsFilterModalOpen(false);
        };
        mobile.addEventListener("change", closeOnDesktop);

        return () => {
            mobile.removeEventListener("change", closeOnDesktop);
            dialog.close();
            if (trigger?.getClientRects().length) {
                trigger.focus({ preventScroll: true });
            }
        };
    }, [isFilterModalOpen]);

    const [
        draftStatuses,
        setDraftStatuses,
    ] = useState<CatStatus[]>(
        DEFAULT_STATUSES
    );

    const [
        draftGenders,
        setDraftGenders,
    ] = useState<
        ("male" | "female")[]
    >([]);

    const [
        draftAges,
        setDraftAges,
    ] = useState<AgeFilter[]>(
        []
    );

    const [
        draftTags,
        setDraftTags,
    ] = useState<
        string[]
    >([]);

    /*
     * Wszystkie tagi dostępne w kotach.
     * Pokazujemy je jako filtry.
     */
    const availableTags =
        useMemo(() => {
            const tags =
                cats.flatMap(
                    (cat) =>
                        cat.tags ?? []
                );

            const unique =
                new Map<
                    string,
                    string
                >();

            tags.forEach(
                (tag) => {
                    const normalized =
                        normalizeTag(
                            tag
                        );

                    if (
                        normalized &&
                        !unique.has(
                            normalized
                        )
                    ) {
                        unique.set(
                            normalized,
                            tag.trim()
                        );
                    }
                }
            );

            return Array.from(
                unique.values()
            ).sort(
                (a, b) =>
                    a.localeCompare(
                        b,
                        "pl"
                    )
            );
        }, [cats]);

    const filteredCats =
        useMemo(() => {
            const query =
                search
                    .trim()
                    .toLowerCase();

            return cats.filter(
                (cat) => {
                    const status =
                        cat.status ??
                        "available";

                    /*
                     * STATUS
                     */
                    if (
                        !selectedStatuses.includes(
                            status
                        )
                    ) {
                        return false;
                    }

                    /*
                     * PŁEĆ
                     */
                    if (
                        selectedGenders.length >
                        0
                    ) {
                        if (
                            !cat.gender ||
                            !selectedGenders.includes(
                                cat.gender
                            )
                        ) {
                            return false;
                        }
                    }

                    /*
                     * WIEK
                     */
                    if (
                        selectedAges.length >
                        0
                    ) {
                        const matchesAnyAge =
                            selectedAges.some(
                                (age) =>
                                    matchesAgeFilter(
                                        cat.birth_date,
                                        age
                                    )
                            );

                        if (
                            !matchesAnyAge
                        ) {
                            return false;
                        }
                    }

                    /*
                     * TAGI
                     *
                     * Kot musi mieć wszystkie
                     * wybrane cechy.
                     */
                    if (
                        selectedTags.length >
                        0
                    ) {
                        const catTags =
                            (cat.tags ?? []).map(
                                normalizeTag
                            );

                        const matchesAllTags =
                            selectedTags.every(
                                (selectedTag) =>
                                    catTags.includes(
                                        normalizeTag(
                                            selectedTag
                                        )
                                    )
                            );

                        if (
                            !matchesAllTags
                        ) {
                            return false;
                        }
                    }

                    /*
                     * WYSZUKIWANIE
                     */
                    if (!query) {
                        return true;
                    }

                    const searchableText = [
                        cat.name,
                        cat.description ?? "",
                        ...(cat.tags ?? []),
                    ]
                        .join(" ")
                        .toLowerCase();

                    return searchableText.includes(
                        query
                    );
                }
            );
        }, [
            cats,
            search,
            selectedStatuses,
            selectedGenders,
            selectedAges,
            selectedTags,
        ]);

    function toggleStatus(
        status: CatStatus
    ) {
        setSelectedStatuses(
            (current) => {
                if (
                    current.includes(
                        status
                    )
                ) {
                    return current.filter(
                        (item) =>
                            item !== status
                    );
                }

                return [
                    ...current,
                    status,
                ];
            }
        );
    }

    function toggleGender(
        gender:
            | "male"
            | "female"
    ) {
        setSelectedGenders(
            (current) => {
                if (
                    current.includes(
                        gender
                    )
                ) {
                    return current.filter(
                        (item) =>
                            item !== gender
                    );
                }

                return [
                    ...current,
                    gender,
                ];
            }
        );
    }

    function toggleAge(
        age: AgeFilter
    ) {
        setSelectedAges(
            (current) => {
                if (
                    current.includes(age)
                ) {
                    return current.filter(
                        (item) =>
                            item !== age
                    );
                }

                return [
                    ...current,
                    age,
                ];
            }
        );
    }

    function toggleTag(
        tag: string
    ) {
        setSelectedTags(
            (current) => {
                const exists =
                    current.some(
                        (item) =>
                            normalizeTag(
                                item
                            ) ===
                            normalizeTag(
                                tag
                            )
                    );

                if (exists) {
                    return current.filter(
                        (item) =>
                            normalizeTag(
                                item
                            ) !==
                            normalizeTag(
                                tag
                            )
                    );
                }

                return [
                    ...current,
                    tag,
                ];
            }
        );
    }

    function toggleDraftStatus(
        status: CatStatus
    ) {
        setDraftStatuses(
            (current) => {
                if (
                    current.includes(
                        status
                    )
                ) {
                    return current.filter(
                        (item) =>
                            item !== status
                    );
                }

                return [
                    ...current,
                    status,
                ];
            }
        );
    }

    function toggleDraftGender(
        gender:
            | "male"
            | "female"
    ) {
        setDraftGenders(
            (current) => {
                if (
                    current.includes(
                        gender
                    )
                ) {
                    return current.filter(
                        (item) =>
                            item !== gender
                    );
                }

                return [
                    ...current,
                    gender,
                ];
            }
        );
    }

    function toggleDraftAge(
        age: AgeFilter
    ) {
        setDraftAges(
            (current) => {
                if (
                    current.includes(age)
                ) {
                    return current.filter(
                        (item) =>
                            item !== age
                    );
                }

                return [
                    ...current,
                    age,
                ];
            }
        );
    }

    function toggleDraftTag(
        tag: string
    ) {
        setDraftTags(
            (current) => {
                const exists =
                    current.some(
                        (item) =>
                            normalizeTag(
                                item
                            ) ===
                            normalizeTag(
                                tag
                            )
                    );

                if (exists) {
                    return current.filter(
                        (item) =>
                            normalizeTag(
                                item
                            ) !==
                            normalizeTag(
                                tag
                            )
                    );
                }

                return [
                    ...current,
                    tag,
                ];
            }
        );
    }

    function openFilterModal() {
        setDraftStatuses(
            selectedStatuses
        );

        setDraftGenders(
            selectedGenders
        );

        setDraftAges(
            selectedAges
        );

        setDraftTags(
            selectedTags
        );

        setIsFilterModalOpen(
            true
        );
    }

    function closeFilterModal() {
        setIsFilterModalOpen(
            false
        );
    }

    function applyMobileFilters() {
        setSelectedStatuses(
            draftStatuses
        );

        setSelectedGenders(
            draftGenders
        );

        setSelectedAges(
            draftAges
        );

        setSelectedTags(
            draftTags
        );

        setIsFilterModalOpen(
            false
        );
    }

    function clearFilters() {
        setSearch("");

        setSelectedStatuses(
            DEFAULT_STATUSES
        );

        setSelectedGenders([]);

        setSelectedAges([]);

        setSelectedTags([]);

        setDraftStatuses(
            DEFAULT_STATUSES
        );

        setDraftGenders([]);

        setDraftAges([]);

        setDraftTags([]);
    }

    const changedStatusCount = STATUS_FILTERS.filter(({ value }) =>
        selectedStatuses.includes(value) !== DEFAULT_STATUSES.includes(value)
    ).length;

    const activeFilterCount =
        changedStatusCount + selectedGenders.length + selectedAges.length + selectedTags.length;
    const hasFilters = search.trim() !== "" || activeFilterCount > 0;

    return (
        <div className="public-cats">
            <div className="public-cats__toolbar">
                <div className="public-cats__search search-field">
                    <Search
                        size={18}
                        aria-hidden="true"
                    />

                    <input
                        type="search"
                        value={search}
                        onChange={(event) =>
                            setSearch(
                                event.target.value
                            )
                        }
                        placeholder="Szukaj kota po imieniu..."
                        aria-label="Szukaj kota"
                    />

                    {search && (
                        <button
                            type="button"
                            className="public-cats__search-clear control-focus"
                            onClick={() =>
                                setSearch("")
                            }
                            aria-label="Wyczyść wyszukiwanie"
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>

                {/* =================================================
            DESKTOP FILTERS
            ================================================= */}

                <div className="public-cats__desktop-filters">
                    <div className="public-cats__filters-heading">
                        <h2>Filtry</h2>

                        {hasFilters && (
                            <Button mode="text" onClick={clearFilters}>Wyczyść</Button>
                        )}
                    </div>

                    <FilterGroups
                        statuses={selectedStatuses}
                        genders={selectedGenders}
                        ages={selectedAges}
                        tags={selectedTags}
                        availableTags={availableTags}
                        onStatus={toggleStatus}
                        onGender={toggleGender}
                        onAge={toggleAge}
                        onTag={toggleTag}
                    />
                </div>

                {/* =================================================
            MOBILE FILTER BUTTON
            ================================================= */}

                <button
                    type="button"
                    ref={filterTriggerRef}
                    className="button button--outline-primary button--large public-cats__mobile-filter-button"
                    aria-expanded={isFilterModalOpen}
                    onClick={
                        openFilterModal
                    }
                >
                    <SlidersHorizontal
                        size={18}
                    />

                    <span>
                        Filtry
                    </span>

                    {activeFilterCount >
                        0 && (
                            <span className="public-cats__mobile-filter-count">
                                {activeFilterCount}
                            </span>
                        )}
                </button>

                {hasFilters && (
                    <Button mode="text" className="public-cats__clear--mobile" onClick={clearFilters}>
                        Wyczyść filtry
                    </Button>
                )}
            </div>

            <div className="public-cats__results">
            {/* =================================================
          MOBILE FILTER MODAL
          ================================================= */}

            {isFilterModalOpen && (
                <dialog
                    ref={filterDialogRef}
                    className="public-cats__modal"
                    aria-modal="true"
                    aria-labelledby="public-cats-filter-title"
                    onCancel={(event) => {
                        event.preventDefault();
                        closeFilterModal();
                    }}
                    onClick={(event) => {
                        if (event.target !== event.currentTarget) return;
                        const rect = event.currentTarget.getBoundingClientRect();
                        if (event.clientX < rect.left || event.clientX > rect.right
                            || event.clientY < rect.top || event.clientY > rect.bottom) {
                            closeFilterModal();
                        }
                    }}
                >
                        <div className="public-cats__modal-header">
                            <div>
                                <h2 id="public-cats-filter-title">
                                    Filtry
                                </h2>

                                <p>
                                    Dopasuj koty do swoich
                                    preferencji.
                                </p>
                            </div>

                            <button
                                type="button"
                                className="public-cats__modal-close control-focus"
                                onClick={
                                    closeFilterModal
                                }
                                aria-label="Zamknij filtry"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <FilterGroups
                            statuses={draftStatuses}
                            genders={draftGenders}
                            ages={draftAges}
                            tags={draftTags}
                            availableTags={availableTags}
                            onStatus={toggleDraftStatus}
                            onGender={toggleDraftGender}
                            onAge={toggleDraftAge}
                            onTag={toggleDraftTag}
                        />

                        <div className="public-cats__modal-footer">
                            <Button mode="text" onClick={() => {
                                setDraftStatuses(DEFAULT_STATUSES);
                                setDraftGenders([]);
                                setDraftAges([]);
                                setDraftTags([]);
                            }}>
                                Przywróć domyślne
                            </Button>
                            <Button size="large" onClick={applyMobileFilters}>
                                Zastosuj filtry
                            </Button>
                        </div>
                </dialog>
            )}

            {/* =================================================
          SUMMARY
          ================================================= */}

            <div className="public-cats__summary" aria-live="polite">
                <strong>
                    {filteredCats.length}
                </strong>

                <span>
                    {filteredCats.length ===
                        1
                        ? "kot"
                        : filteredCats.length >=
                            2 &&
                            filteredCats.length <=
                            4
                            ? "koty"
                            : "kotów"}
                </span>
            </div>

            {filteredCats.length === 0 ? (
                <StatusPanel
                    title={cats.length === 0 ? "Brak kotów do wyświetlenia" : "Brak wyników"}
                    description={cats.length > 0 ? "Zmień wyszukiwanie lub przywróć filtry." : undefined}
                >
                    {cats.length > 0 && (
                        <Button size="large" mode="outline" onClick={clearFilters}>
                            Przywróć filtry
                        </Button>
                    )}
                </StatusPanel>
            ) : (
                <div className="public-cats__grid">
                    {filteredCats.map((cat) => <CatCard key={cat.id} cat={cat} />)}
                </div>
            )}
            </div>
        </div>
    );
}
