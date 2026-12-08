import Link from "next/link";
import { redirect } from "next/navigation";

import Button from "@/app/components/ui/Button";
import StatusPanel from "@/app/components/ui/StatusPanel";
import { isAdminAuthenticated } from "@/lib/auth/admin";
import { createClient } from "@/lib/supabase/server";
import DashboardPageHeader from "../DashboardPageHeader";
import ApplicationStatus from "./ApplicationStatus";

import "./zgloszenia.css";

export const dynamic = "force-dynamic";

export default async function AdoptionFormsPage() {
    if (!(await isAdminAuthenticated())) {
        redirect("/panel-login");
    }

    const supabase = await createClient();
    const { data: forms, error } = await supabase
        .from("adoption_forms")
        .select("*, cats(name)")
        .order("created_at", { ascending: false });

    return (
        <main className="container dashboard-page">
            <DashboardPageHeader
                title="Zgłoszenia"
                description="Formularze adopcyjne i zgłoszenia do domów tymczasowych."
            />

            {error ? (
                <StatusPanel title="Nie udało się wczytać zgłoszeń" error>
                    <Button href="/panel/zgloszenia" size="large">Spróbuj ponownie</Button>
                </StatusPanel>
            ) : forms.length ? (
                <ul className="application-list">
                    {forms.map((form) => (
                        <li key={form.id}>
                            <Link
                                href={`/panel/zgloszenia/${form.id}`}
                                className="card-base application-list__entry control-focus"
                            >
                                <div className="application-list__person">
                                    <h2 className="type-card">{form.data?.name || "Brak imienia"}</h2>
                                    {form.data?.email && <p className="type-caption">{form.data.email}</p>}
                                    <p className="type-body">
                                        {form.form_type === "temporary" ? "Dom tymczasowy" : "Adopcja"}
                                        {" · "}
                                        {form.cats?.name || "Ogólne zgłoszenie"}
                                    </p>
                                </div>

                                <div className="application-list__meta">
                                    <time className="type-caption" dateTime={form.created_at}>
                                        {new Date(form.created_at).toLocaleDateString("pl-PL")}
                                    </time>
                                    <ApplicationStatus status={form.status} />
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <StatusPanel title="Brak zgłoszeń" description="Nowe zgłoszenia pojawią się tutaj po wysłaniu formularza." />
            )}
        </main>
    );
}
