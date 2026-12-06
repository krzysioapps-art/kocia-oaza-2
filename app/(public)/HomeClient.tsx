"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Container from "@/app/components/ui/Container";
import Heading from "@/app/components/ui/Heading";
import Button from "@/app/components/ui/Button";
import Slider from "@/app/components/ui/Slider";
import Card from "@/app/components/ui/Card";
import PostCard from "@/app/components/ui/PostCard";
import Section from "@/app/components/ui/Section";
import Reveal from "@/app/components/ui/Reveal";

import { createClient } from "@/lib/supabase/client";

import { formatAge } from "@/lib/utils/formatAge";
import { getWaitingLabel } from "@/lib/utils/getWaitingLabel";

import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  Mars,
  Venus,
  FileText,
  Handshake,
  CheckCircle,
  PawPrint,
  HeartHandshake,
  Pill,
  Home,
} from "lucide-react";

type CatStatus =
  | "available"
  | "reserved"
  | "adopted"
  | "deceased";

function useCountUp(
  target: number,
  duration = 1400,
  start = false,
) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    let animationFrame: number;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1,
      );

      const easedProgress =
        1 - Math.pow(1 - progress, 3);

      setValue(
        Math.round(target * easedProgress)
      );

      if (progress < 1) {
        animationFrame =
          requestAnimationFrame(animate);
      }
    };

    animationFrame =
      requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [target, duration, start]);

  return value;
}

/* =========================================================
   HERO
========================================================= */

function Hero() {

  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const element = statsRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.3,
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const catsCount = useCountUp(
    120,
    1400,
    statsVisible
  );

  const sterilizationsCount = useCountUp(
    300,
    1400,
    statsVisible
  );

  const adoptionsCount = useCountUp(
    40,
    1400,
    statsVisible
  );

  return (
    <section className="hero hero--bg hero--overlay hero--with-stats">
      <Container>
        <div className="hero__inner">
          <Reveal className="hero__headline">
            <Heading as="h1" level="xl">
              <span>Ratujemy koty.</span>{" "}
              <span>Pomóż im znaleźć dom.</span>
            </Heading>
          </Reveal>

          <Reveal delay={120}>
            <p className="hero__lead type-body">
              Każdy z nich ma swoją historię. Teraz szuka bezpiecznego domu.
            </p>
          </Reveal>

          <Reveal className="hero__action-wrap" delay={180}>
            <div className="hero__actions">
              <Button
                variant="primary"
                size="large"
                href="/koty"
              >
                Zobacz koty do adopcji
              </Button>

              <Button
                variant="primary"
                mode="outline"
                size="large"
                href="/jak-pomagamy"
              >
                Jak pomagamy
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal
          className="hero__stats"
          delay={240}
        >
          <div
            ref={statsRef}
            className="grid-3--responsive stats--light"
          >
            <div className="stats__item stats__item--primary">
              <div className="stats__value">
                {catsCount}+
              </div>

              <p className="type-caption">
                uratowanych kotów
              </p>
            </div>

            <div className="stats__item stats__item--secondary">
              <div className="stats__value">
                {sterilizationsCount}+
              </div>

              <p className="type-caption">
                kastracji
              </p>
            </div>

            <div className="stats__item stats__item--tertiary">
              <div className="stats__value">
                {adoptionsCount}+
              </div>

              <p className="type-caption">
                adopcji w ostatnim czasie
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* =========================================================
   HOW WE HELP
========================================================= */

const careActivities = [
  {
    title: "Ratowanie",
    description: "Przyjmujemy koty chore, porzucone i wymagające pilnej pomocy.",
    variant: "primary",
    icon: PawPrint,
  },
  {
    title: "Leczenie",
    description: "Diagnostyka, leczenie i pełna opieka weterynaryjna.",
    variant: "secondary",
    icon: Pill,
  },
  {
    title: "Adopcje",
    description: "Szukamy odpowiednich domów dopasowanych do potrzeb kota.",
    variant: "tertiary",
    icon: Home,
  },
];

function HowWeHelp() {
  return (
    <Section className="home-section">
      <Section.Header>
        <Reveal>
          <Heading level="lg">Co robimy każdego dnia</Heading>
        </Reveal>

        <Reveal delay={80}>
          <p className="type-body home-section__intro">
            Ratujemy, leczymy i pomagamy kotom wrócić do normalnego życia.
          </p>
        </Reveal>
      </Section.Header>

      <Section.Content>
        <div className="grid-3 home-card-grid">
          {careActivities.map(({ title, description, variant, icon: Icon }, index) => (
            <Reveal key={title} delay={index * 70}>
              <Card className={`card-base variant--${variant}`}>
                <div className="home-card__icon variant__icon">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <h3 className="type-card">{title}</h3>
                <p className="type-body">{description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section.Content>

      <Reveal className="section__footer home-section__actions" delay={210}>
        <Button size="large" href="/jak-pomagamy">
          Jak pomagamy
        </Button>
        <Button size="large" mode="outline" href="/o-nas">
          O nas
        </Button>
      </Reveal>
    </Section>
  );
}

/* =========================================================
   HELP SECTION
========================================================= */

const helpOptions = [
  {
    href: "/koty",
    variant: "primary",
    icon: Home,
    title: "Adoptuj",
    description: "Daj kotu dom na stałe",
    action: "Zobacz koty",
  },
  {
    href: "/dom-tymczasowy",
    variant: "secondary",
    icon: Clock3,
    title: "Dom tymczasowy",
    description: "Pomóż kotu dojść do siebie, zanim znajdzie dom",
    action: "Dowiedz się więcej",
  },
  {
    href: "https://www.ratujemyzwierzaki.pl/en/kociaoaza",
    variant: "tertiary",
    icon: HeartHandshake,
    title: "Wesprzyj",
    description: "Pomóż nam ratować kolejne koty",
    action: "Wesprzyj nas",
    external: true,
  },
];

function HelpSection() {
  return (
    <Section className="home-section">
      <Section.Header>
        <Reveal>
          <Heading level="lg">
            Możesz pomóc na kilka sposobów
          </Heading>
        </Reveal>

        <Reveal delay={80}>
          <p className="type-body home-section__intro">
            Każdy gest ma znaczenie – wybierz sposób, który najlepiej do Ciebie pasuje.
          </p>
        </Reveal>
      </Section.Header>

      <Section.Content>
        <div className="grid-3 home-card-grid">
          {helpOptions.map(({ href, variant, icon: Icon, title, description, action, external }, index) => (
            <Reveal key={href} delay={index * 70}>
              <Card
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className={`card-base help__card control-focus variant--${variant}`}
              >
                <div className="home-card__icon">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <h3 className="type-card">{title}</h3>
                <p className="type-body">{description}</p>
                <span className="help__link">
                  {action} <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section.Content>
    </Section>
  );
}

/* =========================================================
   CATS SECTION
========================================================= */

function getPrimaryImage(cat: any) {
  return (
    cat.media?.find(
      (media: any) => media.is_primary
    )?.url ||
    cat.media?.[0]?.url ||
    cat.image_url ||
    "/placeholder-cat.jpg"
  );
}

function getStatusLabel(
  status?: CatStatus | null,
  gender?: "male" | "female" | null
) {
  switch (status) {
    case "reserved":
      return "Zarezerwowany";

    case "adopted":
      return "Mam już dom";

    case "deceased":
      if (gender === "female") {
        return "Odeszła";
      }

      if (gender === "male") {
        return "Odszedł";
      }

      return "Odszedł / odeszła";

    case "available":
    default:
      return "Szukam domu";
  }
}

function CatsSection() {
  const [latest, setLatest] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const trackRef =
    useRef<HTMLDivElement>(null);

  const [canLeft, setCanLeft] =
    useState(false);

  const [canRight, setCanRight] =
    useState(false);

  useEffect(() => {
    async function load() {
      const supabase = createClient();

      try {
        const { data } = await supabase
          .from("cats")
          .select(`
          *,
          media:cat_media(*)
        `)
          .is("deleted_at", null)
          .order("created_at", {
            ascending: false,
          });

        const filtered =
          (data ?? [])
            .filter(
              (cat) =>
                (cat.media &&
                  cat.media.length > 0) ||
                cat.image_url
            )
            .slice(0, 8);

        setLatest(filtered);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const scroll = (dir: number) => {
    const el = trackRef.current;

    if (!el) return;

    const firstCard =
      el.children[0] as HTMLElement;

    if (!firstCard) return;

    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const cardWidth =
      firstCard.offsetWidth;

    el.scrollBy({
      left: dir * (cardWidth + gap),
      behavior: "smooth",
    });
  };

  const update = () => {
    const el = trackRef.current;

    if (!el) return;

    const {
      scrollLeft,
      scrollWidth,
      clientWidth,
    } = el;

    setCanLeft(
      scrollLeft > 0
    );

    setCanRight(
      scrollLeft + clientWidth <
      scrollWidth - 2
    );
  };

  useEffect(() => {
    const el = trackRef.current;

    if (!el) return;

    update();

    const observer =
      new ResizeObserver(update);

    observer.observe(el);

    el.addEventListener(
      "scroll",
      update
    );

    window.addEventListener(
      "resize",
      update
    );

    return () => {
      observer.disconnect();

      el.removeEventListener(
        "scroll",
        update
      );

      window.removeEventListener(
        "resize",
        update
      );
    };
  }, [latest]);

  return (
    <section className="home-section cats-section">
        <Container>
          <div className="section__header">
            <Reveal>
              <Heading level="lg">
                Każdy kot ma swoją historię
              </Heading>
            </Reveal>

            <Reveal delay={80}>
              <p className="type-body home-section__intro">
                Trafiają do nas koty chore,
                porzucone i zapomniane...
              </p>
            </Reveal>
          </div>
        </Container>

        <Reveal delay={120}>
          <Slider ref={trackRef}>
            {loading
              ? Array.from({ length: 4 }).map((_, index) => (
                <div
                  className="cats-section__card cats-section__card--skeleton"
                  key={`cat-skeleton-${index}`}
                  aria-hidden="true"
                >
                  <div className="cats-section__skeleton-image" />

                  <div className="cats-section__body">
                    <div className="cats-section__skeleton-title" />

                    <div className="cats-section__skeleton-meta">
                      <span />
                      <span />
                    </div>

                    <div className="cats-section__skeleton-text">
                      <span />
                      <span />
                    </div>

                    <div className="cats-section__skeleton-link" />
                  </div>
                </div>
              ))
              : latest.map((cat) => {
                const status =
                  (cat.status ??
                    "available") as CatStatus;

                const age =
                  formatAge(
                    cat.birth_date
                  );

                const waitingLabel =
                  getWaitingLabel(
                    cat.arrival_date
                  );

                const isDeceased =
                  status === "deceased";

                return (
                  <Card
                    key={cat.id}
                    href={`/koty/${cat.slug}`}
                    className={`card-base cats-section__card control-focus ${isDeceased
                      ? "cats-section__card--deceased"
                      : ""
                      }`}
                  >
                    <div className="cats-section__image-wrap">
                      <img
                        className="cats-section__image"
                        src={getPrimaryImage(cat)}
                        alt={`Kot ${cat.name}`}
                      />

                      {isDeceased && (
                        <div
                          className="cats-section__rainbow"
                          aria-label="Za tęczowym mostem"
                          title="Za tęczowym mostem"
                        >
                          🌈
                        </div>
                      )}

                      <div
                        className={`cats-section__status cats-section__status--${status}`}
                      >
                        {isDeceased ? (
                          <>
                            <span>
                              {getStatusLabel(
                                status,
                                cat.gender
                              )}
                            </span>

                            <small>
                              za tęczowy most
                            </small>
                          </>
                        ) : (
                          getStatusLabel(
                            status,
                            cat.gender
                          )
                        )}
                      </div>
                    </div>

                    <div className="cats-section__body">
                      <div className="cats-section__heading">
                        <h3 className="type-card">
                          {cat.name}
                        </h3>

                        <span className="cats-section__arrow" aria-hidden="true">
                          →
                        </span>
                      </div>

                      <div className="cats-section__meta type-caption">
                        {cat.gender ===
                          "female" && (
                            <span>
                              <Venus size={15} />
                              Kotka
                            </span>
                          )}

                        {cat.gender ===
                          "male" && (
                            <span>
                              <Mars size={15} />
                              Kocurek
                            </span>
                          )}

                        {age && (
                          <span>
                            {age}
                          </span>
                        )}
                      </div>

                      {status ===
                        "available" &&
                        waitingLabel && (
                          <div className="cats-section__waiting">
                            <Clock3 size={14} />
                            {waitingLabel}
                          </div>
                        )}

                      {cat.tags &&
                        cat.tags.length >
                        0 && (
                          <div className="cats-section__tags">
                            {cat.tags
                              .slice(0, 3)
                              .map(
                                (
                                  tag: string
                                ) => (
                                  <span
                                    key={tag}
                                  >
                                    {tag}
                                  </span>
                                )
                              )}
                          </div>
                        )}

                      {cat.description && (
                        <p className="cats-section__description">
                          {cat.description}
                        </p>
                      )}

                      <span className="cats-section__link">
                        Zobacz profil
                        <span>
                          →
                        </span>
                      </span>
                    </div>
                  </Card>
                );
              })}
          </Slider>
        </Reveal>

        <Container>
          <Reveal
            className="cats-section__footer"
            delay={180}
          >
            <button
              type="button"
              className="cats-section__nav control-focus"
              onClick={() =>
                scroll(-1)
              }
              disabled={!canLeft}
              aria-label="Poprzednie koty"
            >
              <ArrowLeft size={20} />
            </button>

            <Button
              variant="primary"
              size="large"
              href="/koty"
            >
              Zobacz wszystkie koty
            </Button>

            <button
              type="button"
              className="cats-section__nav control-focus"
              onClick={() =>
                scroll(1)
              }
              disabled={!canRight}
              aria-label="Następne koty"
            >
              <ArrowRight size={20} />
            </button>
          </Reveal>
        </Container>
    </section>
  );
}

/* =========================================================
   ADOPTION FLOW
========================================================= */

const adoptionSteps = [
  {
    title: "Formularz",
    description: "Wypełniasz zgłoszenie",
    hint: "Około 3 minut",
    variant: "tertiary",
    icon: FileText,
  },
  {
    title: "Poznanie",
    description: "Spotykasz kota",
    hint: "Spokojne spotkanie",
    variant: "secondary",
    icon: Handshake,
  },
  {
    title: "Adopcja",
    description: "Podpisujemy umowę",
    hint: "Odbiór kota",
    variant: "primary",
    icon: CheckCircle,
  },
];

function AdoptionFlow() {
  return (
    <Section variant="yell" className="home-section adoption-flow">
      <Section.Header>
        <Reveal>
          <Heading level="lg">Jak wygląda adopcja?</Heading>
        </Reveal>
      </Section.Header>

      <Section.Content>
        <ol className="flow" role="list">
          {adoptionSteps.map(({ title, description, hint, variant, icon: Icon }, index) => (
            <li key={title}>
              <Reveal className={`flow__step flow__step--${variant}`} delay={index * 70}>
                <span className="flow__step-number" aria-hidden="true">{index + 1}</span>

                <div className="flow__step-body">
                  <div className="flow__step-title">
                    <Icon size={20} aria-hidden="true" />
                    <h3 className="type-card">{title}</h3>
                  </div>
                  <p className="type-body">{description}</p>
                  <p className="type-caption">{hint}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section.Content>

      <Reveal className="section__footer home-section__actions" delay={210}>
        <Button size="large" mode="outline" href="/jak-adoptowac">
          Zobacz szczegóły
          <ArrowRight size={16} aria-hidden="true" />
        </Button>
      </Reveal>
    </Section>
  );
}

/* =========================================================
   TIPS
========================================================= */

function TipsSection() {
  return (
    <Section className="home-section">
      <Reveal>
        <div className="tips-banner">
          <div className="tips-banner__content">
            <Heading level="lg">Jak zdobyć zaufanie kota?</Heading>

            <p className="type-body">
              Daj mu przestrzeń, nie przyspieszaj.
              Pozwól obserwować i samemu zdecydować, kiedy podejść.
            </p>

            <Button size="large" href="/porady">
              Zobacz wszystkie porady
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>

          <picture>
            <source
              media="(max-width: 768px)"
              srcSet="/tips-banner-yell-mobile.webp"
            />
            <img
              src="/tips-banner-yell.webp"
              alt=""
              className="tips-banner__image"
            />
          </picture>
        </div>
      </Reveal>
    </Section>
  );
}

/* =========================================================
   FINAL CTA
========================================================= */

function FinalCTA() {
  return (
    <Section variant="green" className="home-section">
      <Section.Header>
        <Reveal>
          <Heading level="lg">Każdy kot zasługuje na dom</Heading>

          <p className="type-body home-section__intro">
            Możesz pomóc — na swój sposób.
          </p>
        </Reveal>
      </Section.Header>

      <Reveal className="section__footer home-section__actions" delay={100}>
        <Button size="large" href="/koty">
          <PawPrint size={16} aria-hidden="true" />
          Poznaj koty
        </Button>

        <Button size="large" mode="outline" href="/jak-pomagamy">
          <HeartHandshake size={16} aria-hidden="true" />
          Zobacz jak pomagamy
        </Button>
      </Reveal>
    </Section>
  );
}

/* =========================================================
   NEWS SECTION
========================================================= */

function NewsSection() {
  const [posts, setPosts] =
    useState<any[]>([]);

  const trackRef =
    useRef<HTMLDivElement>(null);

  const [canLeft, setCanLeft] =
    useState(false);

  const [canRight, setCanRight] =
    useState(false);

  useEffect(() => {
    async function loadPosts() {
      const supabase =
        createClient();

      const { data } =
        await supabase
          .from("posts")
          .select(`
            id,
            message,
            created_time,
            author_name,
            author_avatar,

            post_media (
              url,
              type
            ),

            post_cats (
              cats (
                id,
                name,
                slug
              )
            )
          `)
          .eq(
            "is_published",
            true
          )
          .order(
            "created_time",
            {
              ascending: false,
            }
          )
          .limit(12);

      const mapped =
        (data ?? []).map(
          (p: any) => ({
            post_id: p.id,
            message:
              p.message ?? "",
            created_time:
              p.created_time,

            author: {
              name:
                p.author_name,
              profile_picture:
                p.author_avatar,
            },

            reactions: {
              total_count: 0,
            },

            comments: {
              total_count: 0,
            },

            media:
              p.post_media ?? [],

            cats:
              p.post_cats
                ?.map(
                  (c: any) =>
                    c.cats
                )
                .filter(Boolean) ??
              [],
          })
        );

      setPosts(mapped);
    }

    loadPosts();
  }, []);

  const scroll = (
    dir: number
  ) => {
    const el =
      trackRef.current;

    if (!el) return;

    const firstCard =
      el.children[0] as HTMLElement;

    if (!firstCard) return;

    const gap = 16;

    const cardWidth =
      firstCard.offsetWidth;

    el.scrollBy({
      left:
        dir *
        (cardWidth + gap),
      behavior: "smooth",
    });
  };

  const update = () => {
    const el =
      trackRef.current;

    if (!el) return;

    const {
      scrollLeft,
      scrollWidth,
      clientWidth,
    } = el;

    setCanLeft(
      scrollLeft > 0
    );

    setCanRight(
      scrollLeft +
      clientWidth <
      scrollWidth - 2
    );
  };

  useEffect(() => {
    const el =
      trackRef.current;

    if (!el) return;

    update();

    el.addEventListener(
      "scroll",
      update
    );

    window.addEventListener(
      "resize",
      update
    );

    return () => {
      el.removeEventListener(
        "scroll",
        update
      );

      window.removeEventListener(
        "resize",
        update
      );
    };
  }, []);

  return (
    <section className="section section--alt">
      <div className="cats-section">
        <Container>
          <div className="section__header">
            <Reveal>
              <Heading level="lg">
                Aktualności
              </Heading>
            </Reveal>

            <Reveal delay={80}>
              <p className="text">
                Co nowego u naszych kotów i w fundacji
              </p>
            </Reveal>
          </div>
        </Container>

        <Reveal delay={120}>
          <Slider ref={trackRef}>
            {posts.map(
              (post) => (
                <PostCard
                  key={
                    post.post_id
                  }
                  post={post}
                />
              )
            )}
          </Slider>
        </Reveal>

        <Container>
          <Reveal
            className="cats-section__footer"
            delay={180}
          >
            <button
              type="button"
              className="cats-section__nav"
              onClick={() =>
                scroll(-1)
              }
              disabled={
                !canLeft
              }
              aria-label="Poprzednie aktualności"
            >
              <ArrowLeft
                size={20}
              />
            </button>

            <Button
              href="/aktualnosci"
              mode="outline"
            >
              Zobacz wszystkie aktualności
            </Button>

            <button
              type="button"
              className="cats-section__nav"
              onClick={() =>
                scroll(1)
              }
              disabled={
                !canRight
              }
              aria-label="Następne aktualności"
            >
              <ArrowRight
                size={20}
              />
            </button>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}





type Fundraiser = {
  slug: string;
  title: string;
  imageUrl: string | null;
  daysLeft: number | null;
  stats: {
    paymentsCount: number;
    amount: number;
    percentage: number;
    amountLeft: number;
    target: number;
  } | null;
};

const fundraiserCurrency = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

function FundraisersSection() {
  const [fundraisers, setFundraisers] =
    useState<Fundraiser[]>([]);

  const trackRef =
    useRef<HTMLDivElement>(null);

  const [canLeft, setCanLeft] =
    useState(false);

  const [canRight, setCanRight] =
    useState(false);

  useEffect(() => {
    async function loadFundraisers() {
      try {
        const response = await fetch(
          "/api/fundraisers/live"
        );

        if (!response.ok) {
          throw new Error(
            "Nie udało się pobrać zbiórek"
          );
        }

        const data =
          await response.json();

        setFundraisers(data);
      } catch (error) {
        console.error(
          "Błąd pobierania zbiórek:",
          error
        );
      }
    }

    loadFundraisers();
  }, []);

  const scroll = (dir: number) => {
    const el = trackRef.current;

    if (!el) return;

    const firstCard =
      el.children[0] as HTMLElement;

    if (!firstCard) return;

    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const cardWidth =
      firstCard.offsetWidth;

    el.scrollBy({
      left: dir * (cardWidth + gap),
      behavior: "smooth",
    });
  };

  const update = () => {
    const el = trackRef.current;

    if (!el) return;

    const {
      scrollLeft,
      scrollWidth,
      clientWidth,
    } = el;

    setCanLeft(scrollLeft > 0);

    setCanRight(
      scrollLeft + clientWidth <
      scrollWidth - 2
    );
  };

  useEffect(() => {
    const el = trackRef.current;

    if (!el) return;

    update();

    const observer =
      new ResizeObserver(update);

    observer.observe(el);

    el.addEventListener(
      "scroll",
      update
    );

    window.addEventListener(
      "resize",
      update
    );

    return () => {
      observer.disconnect();

      el.removeEventListener(
        "scroll",
        update
      );

      window.removeEventListener(
        "resize",
        update
      );
    };
  }, [fundraisers]);

  return (
    <section className="home-section fundraisers-section section--alt">
        <Container>
          <div className="section__header">
            <Reveal>
              <Heading level="lg">
                Pomóż nam ratować kolejne koty
              </Heading>
            </Reveal>

            <Reveal delay={80}>
              <p className="type-body home-section__intro">
                Każda wpłata pomaga opłacić
                leczenie, karmę i bezpieczne
                schronienie.
              </p>
            </Reveal>
          </div>
        </Container>

        <Reveal delay={120}>
          <Slider ref={trackRef}>
            {fundraisers.map((item) => {
              const stats = item.stats;
              const progress = stats ? Math.max(0, Math.min(stats.percentage, 100)) : 0;

              return (
                <article
                  className="fundraisers-section__card"
                  key={item.slug}
                >
                  <a
                    href={`https://www.ratujemyzwierzaki.pl/en/${item.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fundraisers-section__link control-focus"
                  >
                    {item.imageUrl && (
                      <img
                        className="fundraisers-section__image"
                        src={item.imageUrl}
                        alt=""
                      />
                    )}

                    <div className="fundraisers-section__body">
                      <h3 className="type-card">{item.title}</h3>

                      {stats && (
                        <>
                          <dl className="fundraisers-section__amounts">
                            <div>
                              <dt className="type-caption">Zebrano</dt>
                              <dd className="type-card">{fundraiserCurrency.format(stats.amount)}</dd>
                            </div>
                            <div>
                              <dt className="type-caption">Cel zbiórki</dt>
                              <dd>{fundraiserCurrency.format(stats.target)}</dd>
                            </div>
                          </dl>

                          <div
                            className="fundraisers-section__progress"
                            role="progressbar"
                            aria-label="Realizacja celu zbiórki"
                            aria-valuenow={Math.round(progress)}
                            aria-valuetext={`${Math.round(stats.percentage)}% celu`}
                          >
                            <div
                              className="fundraisers-section__progress-bar"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </>
                      )}

                      {item.daysLeft !== null && (
                        <div className="fundraisers-section__days type-caption">
                          {item.daysLeft === 1
                            ? "Został 1 dzień"
                            : `Zostało ${item.daysLeft} dni`}
                        </div>
                      )}

                      <span className="fundraisers-section__cta">
                        Zobacz zbiórkę
                        <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </a>
                </article>
              );
            })}
          </Slider>
        </Reveal>

        <Container>
          <Reveal
            className="cats-section__footer"
            delay={180}
          >
            <button
              type="button"
              className="cats-section__nav control-focus"
              onClick={() => scroll(-1)}
              disabled={!canLeft}
              aria-label="Poprzednie zbiórki"
            >
              <ArrowLeft size={20} />
            </button>

            <Button
              variant="primary"
              size="large"
              href="https://www.ratujemyzwierzaki.pl/en/organizacje/kociaoaza"
            >
              Zobacz wszystkie zbiórki
            </Button>

            <button
              type="button"
              className="cats-section__nav control-focus"
              onClick={() => scroll(1)}
              disabled={!canRight}
              aria-label="Następne zbiórki"
            >
              <ArrowRight size={20} />
            </button>
          </Reveal>
        </Container>
    </section>
  );
}

/* =========================================================
   HOME CLIENT
========================================================= */

export default function HomeClient() {
  return (
    <>
      <Hero />
      <CatsSection />
      <FundraisersSection />
      <HelpSection />
      <AdoptionFlow />
      <HowWeHelp />
      <TipsSection />
      <FinalCTA />
    </>
  );
}
