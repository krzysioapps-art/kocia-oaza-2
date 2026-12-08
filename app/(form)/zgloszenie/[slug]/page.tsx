// app/zgloszenie/[slug]/page.tsx

import { notFound } from "next/navigation";

import Button from "@/app/components/ui/Button";
import Container from "@/app/components/ui/Container";
import { isCatAvailableForAdoption } from "@/lib/adoption/cat-availability";
import { createClient } from "@/lib/supabase/server";
import { getCatPhoto } from "@/lib/utils/catMedia";
import FormClient from "./FormClient";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  const supabase = await createClient();

  const { data: cat, error } = await supabase
    .from("cats")
    .select(`
  id,
  name,
  slug,
  status,
  media:cat_media(url, media_type, is_primary)
`)
    .eq("slug", slug)
    .is("deleted_at", null)
    .maybeSingle();

  if (error) throw error;
  if (!cat) notFound();
  const photo = getCatPhoto(cat);
  if (!photo) notFound();

  if (!isCatAvailableForAdoption(cat.status)) {
    return (
      <main className="adoption-page">
        <Container width="narrow">
          <div className="adoption-form form-success">
            <h1 className="type-title">Ten kot jest obecnie niedostępny do adopcji</h1>
            <Button size="large" href="/koty">Zobacz koty do adopcji</Button>
          </div>
        </Container>
      </main>
    );
  }

  return <FormClient cat={{ id: cat.id, name: cat.name, slug: cat.slug, photo }} />;
}
