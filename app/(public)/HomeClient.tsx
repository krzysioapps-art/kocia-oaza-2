"use client";

import {
  useEffect,
  useState,
} from "react";
import { getImageProps } from "next/image";

import Container from "@/app/components/ui/Container";
import Heading from "@/app/components/ui/Heading";
import Button from "@/app/components/ui/Button";
import { InfoCard } from "@/app/components/ui/InfoCards";
import ProcessSteps from "@/app/components/ui/ProcessSteps";
import { adoptionSteps } from "@/app/data/adoptionSteps";
import Section from "@/app/components/ui/Section";
import Reveal from "@/app/components/ui/Reveal";
import HomeSliderSection from "./HomeSliderSection";
import CatCard, { CatCardSkeleton } from "@/app/components/koty/CatCard";
import FundraiserCard, { type FundraiserCardData } from "@/app/components/FundraiserCard";
import type { Cat } from "@/types/cat";

import { createClient } from "@/lib/supabase/client";
import { getCatPhoto } from "@/lib/utils/catMedia";


import {
  ArrowRight,
  Clock3,
  PawPrint,
  HeartHandshake,
  Pill,
  Home,
} from "lucide-react";

/* =========================================================
   HERO
========================================================= */

const heroStats = [
  { value: "120+", label: "uratowanych kotów" },
  { value: "300+", label: "kastracji" },
  { value: "40+", label: "adopcji w ostatnim czasie" },
];

const { props: heroBackground } = getImageProps({
  src: "/hero-bg12.webp",
  alt: "",
  width: 1536,
  height: 1024,
  sizes: "100vw",
  loading: "eager",
  fetchPriority: "high",
});

const { props: mobileHeroBackground } = getImageProps({
  src: "/hero-bg-mobile.webp",
  alt: "",
  width: 1024,
  height: 1536,
  sizes: "100vw",
});

function Hero() {
  return (
    <section className="hero" aria-labelledby="home-hero-title">
      <picture className="hero__background">
        <source media="(max-width: 760px)" srcSet={mobileHeroBackground.srcSet} sizes={mobileHeroBackground.sizes} />
        <img {...heroBackground} alt="" />
      </picture>
      <Container>
        <div className="hero__content">
          <h1 className="hero__title type-title" id="home-hero-title">
            Ratujemy koty.{" "}
            <span>Pomóż im znaleźć dom.</span>
          </h1>
          <p className="hero__lead type-body">
            Leczymy bezdomne koty i opiekujemy się nimi, zanim znajdą swój dom.
          </p>
          <div className="hero__actions">
            <Button size="large" href="/koty">
              Zobacz koty do adopcji
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <Button mode="outline" size="large" href="/jak-pomagamy">
              Jak pomagamy
            </Button>
          </div>
        </div>

        <div className="hero__stats-wrap">
          <ul className="hero__stats" role="list" aria-label="Kocia Oaza w liczbach">
            {heroStats.map(({ value, label }) => (
              <li className="hero__stat" key={label}>
                <strong className="hero__stat-value">{value}</strong>
                <span className="hero__stat-label type-caption">{label}</span>
              </li>
            ))}
          </ul>
        </div>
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
] as const;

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
          {careActivities.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <InfoCard {...item} centered />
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
    external: false,
  },
  {
    href: "/dom-tymczasowy",
    variant: "secondary",
    icon: Clock3,
    title: "Dom tymczasowy",
    description: "Pomóż kotu dojść do siebie, zanim znajdzie dom",
    action: "Dowiedz się więcej",
    external: false,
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
] as const;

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
          {helpOptions.map(({ href, action, external, ...item }, index) => (
            <Reveal key={href} delay={index * 70}>
              <InfoCard {...item} action={{ href, label: action, newTab: external }} centered />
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

function CatsSection() {
  const [latest, setLatest] =
    useState<(Cat & { image: string })[]>([]);

  const [loading, setLoading] =
    useState(true);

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
            .flatMap((cat: Cat) => {
              const image = getCatPhoto(cat);
              return image ? [{ ...cat, image }] : [];
            })
            .slice(0, 8);

        setLatest(filtered);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  return (
    <HomeSliderSection
      id="home-cats"
      className="cats-section"
      title="Każdy kot ma swoją historię"
      description="Trafiają do nas koty chore, porzucone i zapomniane..."
      previousLabel="Poprzednie koty"
      nextLabel="Następne koty"
      action={{ href: "/koty", label: "Zobacz wszystkie koty" }}
    >
      {loading
        ? Array.from({ length: 4 }, (_, index) => (
            <CatCardSkeleton key={index} className="home-slider-card home-cat-card" />
          ))
        : latest.map((cat) => (
            <CatCard
              key={cat.id}
              as="h3"
              className="home-slider-card home-cat-card"
              cat={{ ...cat, name: cat.name ?? "Kot" }}
            />
          ))}
    </HomeSliderSection>
  );
}

/* =========================================================
   ADOPTION FLOW
========================================================= */

function AdoptionFlow() {
  return (
    <Section variant="yell" className="home-section adoption-flow">
      <Section.Header>
        <Reveal>
          <Heading level="lg">Jak wygląda adopcja?</Heading>
        </Reveal>
      </Section.Header>

      <Section.Content>
        <ProcessSteps steps={adoptionSteps} animated />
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
              loading="lazy"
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

function FundraisersSection() {
  const [fundraisers, setFundraisers] =
    useState<FundraiserCardData[]>([]);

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

  return (
    <HomeSliderSection
      id="home-fundraisers"
      className="fundraisers-section section--alt"
      title="Pomóż nam ratować kolejne koty"
      description="Każda wpłata pomaga opłacić leczenie, karmę i bezpieczne schronienie."
      previousLabel="Poprzednie zbiórki"
      nextLabel="Następne zbiórki"
      action={{
        href: "https://www.ratujemyzwierzaki.pl/en/organizacje/kociaoaza",
        label: "Zobacz wszystkie zbiórki",
      }}
    >
      {fundraisers.map((item) => (
        <FundraiserCard key={item.slug} fundraiser={item} className="home-slider-card" />
      ))}
    </HomeSliderSection>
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
