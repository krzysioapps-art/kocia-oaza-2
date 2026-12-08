import Link from "next/link";
import { notFound } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

import CatMediaManager from "@/app/components/cats-admin/CatMediaManager";

import DashboardPageHeader from "../../../DashboardPageHeader";

import "@/app/(dashboard)/cats.css";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function CatMediaPage({
  params,
}: Props) {
  const { id } =
    await params;

  const supabase =
    await createClient();

  const {
    data: cat,
    error,
  } = await supabase
    .from("cats")
    .select(
      "id, name, slug"
    )
    .eq("id", id)
    .maybeSingle();

  if (error && error.code !== "22P02") throw error;
  if (!cat) notFound();

  const {
    data: media,
    error: mediaError,
  } = await supabase
    .from("cat_media")
    .select("*")
    .eq("cat_id", id)
    .order("display_order", {
      ascending: true,
    });

  if (mediaError) throw mediaError;

  return (
    <main className="container dashboard-page">
      <DashboardPageHeader
        title={`Zdjęcia: ${cat.name}`}
        back={{ href: "/panel/koty", label: "Wróć do listy kotów" }}
      >
        <Link href={`/panel/koty/${cat.id}`} className="button button--outline-primary button--large">
          Edytuj kota
        </Link>
      </DashboardPageHeader>

      <CatMediaManager catId={cat.id} catName={cat.name} initialMedia={media ?? []} />
    </main>
  );
}
