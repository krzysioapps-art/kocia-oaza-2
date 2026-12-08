import Link from "next/link";
import { notFound } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

import CatEditForm from "@/app/components/cats-admin/CatEditForm";

import DashboardPageHeader from "../../DashboardPageHeader";

import "@/app/(dashboard)/cats.css";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditCatPage({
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
    .select(`
      *,
      media:cat_media(*)
    `)
    .eq("id", id)
    .maybeSingle();

  if (error && error.code !== "22P02") throw error;
  if (!cat) notFound();

  return (
    <main className="container dashboard-page">
      <DashboardPageHeader
        title={`Edytuj: ${cat.name ?? "Kot"}`}
        back={{ href: "/panel/koty", label: "Wróć do listy kotów" }}
      >
        <Link href={`/panel/koty/${cat.id}/zdjecia`} className="button button--primary button--large">
          Zarządzaj zdjęciami
        </Link>
      </DashboardPageHeader>

      <CatEditForm cat={cat} />
    </main>
  );
}
