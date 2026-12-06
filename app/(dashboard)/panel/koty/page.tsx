import Link from "next/link";

import { createClient } from "@/lib/supabase/server";

import CatsDataGrid from "@/app/components/cats-admin/CatsDataGrid";

import DashboardPageHeader from "../DashboardPageHeader";

import "../../cats.css";

export default async function CatsAdminPage() {
    const supabase = await createClient();

    const {
        data: cats,
        error,
    } = await supabase
        .from("cats")
        .select(`
            *,
            media:cat_media(*)
        `)
        .is("deleted_at", null)
        .order("created_at", {
            ascending: false,
        });

    if (error) {
        return (
            <main className="cats-admin-page">
                <div className="cats-admin-shell">
                    <div className="cats-admin-error">
                        <h1>
                            Nie udało się załadować kotów
                        </h1>

                        <p>
                            {error.message}
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="cats-admin-page">
            <div className="cats-admin-shell">
                <DashboardPageHeader title="Koty" description="Edytuj dane bezpośrednio w tabeli.">
                    <Link href="/panel/koty/nowy" className="button button--primary button--large">
                        Dodaj kota
                    </Link>
                </DashboardPageHeader>

                <div className="cats-admin-grid-area">
                    <CatsDataGrid
                        initialCats={cats ?? []}
                    />
                </div>
            </div>
        </main>
    );
}