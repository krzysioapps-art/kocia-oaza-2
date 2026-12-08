import type { Metadata } from "next";
import { Suspense } from "react";

import { createClient } from "@/lib/supabase/server";
import { getCatPhoto } from "@/lib/utils/catMedia";

import Button from "@/app/components/ui/Button";
import StatusPanel from "@/app/components/ui/StatusPanel";
import Container from "@/app/components/ui/Container";
import Heading from "@/app/components/ui/Heading";

import PublicCatsGrid from "@/app/components/koty/PublicCatsGrid";
import CatsListSkeleton from "./CatsListSkeleton";

import "./cats-page.css";

type Cat = {
  id: string;
  name: string;
  description: string | null;
  slug: string;

  status?:
    | "available"
    | "reserved"
    | "adopted"
    | "deceased"
    | null;

  gender?:
    | "male"
    | "female"
    | null;

  birth_date?: string | null;

  tags?: string[] | null;

  arrival_date?: string | null;

  media?: {
    url: string;
    type?: string | null;
    media_type?: string | null;
    is_primary?: boolean | null;
  }[];
};

function mapCat(cat: Cat, image: string) {
  return {
    id: cat.id,
    name: cat.name,
    description:
      cat.description,
    slug: cat.slug,
    status:
      cat.status,
    gender:
      cat.gender,
    birth_date:
      cat.birth_date,
    tags:
      cat.tags ?? [],
    arrival_date:
      cat.arrival_date,
    image,
  };
}

export const metadata: Metadata = {
  title:
    "Koty do adopcji | Kocia Oaza",

  description:
    "Poznaj koty szukające domu w Kociej Oazie. Sprawdź profile kotów do adopcji, ich charakter, wiek i potrzeby.",

  alternates: {
    canonical:
      "https://kocia-oaza.pl/koty",
  },

  openGraph: {
    title:
      "Koty do adopcji | Kocia Oaza",

    description:
      "Zobacz koty dostępne do adopcji i znajdź swojego przyszłego przyjaciela.",

    url:
      "https://kocia-oaza.pl/koty",

    siteName:
      "Kocia Oaza",

    locale:
      "pl_PL",

    type:
      "website",
  },
};

async function CatsResults() {
  const supabase =
    await createClient();

  const {
    data,
    error,
  } =
    await supabase
      .from("cats")
      .select(`
        *,
        media:cat_media(*)
      `)
      .is(
        "deleted_at",
        null
      )
      .order(
        "created_at",
        {
          ascending: false,
        }
      );

  if (error) {
    return (
      <StatusPanel title="Nie udało się wczytać listy kotów" error>
        <Button href="/koty" size="large">Spróbuj ponownie</Button>
      </StatusPanel>
    );
  }

  const cats =
    ((data ?? []) as Cat[])
      .flatMap((cat) => {
        const image = getCatPhoto(cat);
        return image ? [mapCat(cat, image)] : [];
      });

  return <PublicCatsGrid cats={cats} />;
}

export default function CatsPage() {
  return (
    <main className="cats-page">
      <section className="cats-page__hero">
        <Container>
          <div className="cats-page__hero-inner">
            <div>
              <Heading as="h1" level="lg">Poznaj nasze koty</Heading>
              <p className="cats-page__intro type-body">
                Każdy z nich ma swoją historię. Być może właśnie tutaj czeka Twój przyszły przyjaciel.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="cats-page__content">
        <Container>
          <Suspense fallback={<CatsListSkeleton />}>
            <CatsResults />
          </Suspense>
        </Container>
      </section>
    </main>
  );
}
