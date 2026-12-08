import { notFound, redirect } from "next/navigation";

import { isAdminAuthenticated } from "@/lib/auth/admin";
import { createClient } from "@/lib/supabase/server";


import DashboardPageHeader from "../../DashboardPageHeader";
import ApplicationStatus from "../ApplicationStatus";

import "../zgloszenia.css";

type Props = {
    params: Promise<{
        id: string;
    }>;
};

const labels: Record<string, string> = {
    type: "Typ zgłoszenia",
    people: "Domownicy",
    reason: "Dlaczego chce adoptować",
    balcony: "Czy jest balkon",
    secured: "Zabezpieczenie balkonu",
    children: "Czy są dzieci",
    homeType: "Typ mieszkania",
    agreement: "Zgoda wszystkich domowników",
    aloneTime: "Czas samotności kota",
    experience: "Doświadczenie z kotami",
    childrenAge: "Wiek dzieci",
    experienceDesc: "Opis doświadczenia",
};

const values: Record<string, Record<string, string>> = {
    type: {
        adoption: "Adopcja",
        temporary: "Dom tymczasowy",
    },

    homeType: {
        flat: "Mieszkanie",
        house: "Dom",
    },

    balcony: {
        yes: "Tak",
        no: "Nie",
    },

    secured: {
        yes: "Tak, zabezpieczony",
        no: "Nie, ale zabezpieczę",
    },

    children: {
        yes: "Tak",
        no: "Nie",
    },

    agreement: {
        yes: "Tak",
        no: "Nie",
    },

    experience: {
        yes: "Tak",
        no: "Nie",
    },
};

export default async function AdoptionFormDetailsPage({
    params,
}: Props) {
    if (!(await isAdminAuthenticated())) {
        redirect("/panel-login");
    }

    const { id } = await params;

    const supabase = await createClient();

    const { data: form, error } = await supabase
        .from("adoption_forms")
        .select(`
            *,
            cats (
                id,
                name,
                slug
            )
        `)
        .eq("id", id)
        .maybeSingle();

    if (error && error.code !== "22P02") throw error;
    if (!form) notFound();

    const data = form.data || {};

    return (
        <main className="container dashboard-page application-details">
            <DashboardPageHeader
                title={data.name || "Zgłoszenie"}
                description={form.form_type === "temporary" ? "Dom tymczasowy" : "Adopcja"}
                back={{ href: "/panel/zgloszenia", label: "Wróć do zgłoszeń" }}
            />

            <div className="application-details__summary">
                <div className="dashboard-section">
                    <h2>Dane kontaktowe</h2>

                    <p>
                        <strong>Imię:</strong> {data.name || "—"}
                    </p>

                    <p>
                        <strong>Email:</strong> {data.email || "—"}
                    </p>

                    <p>
                        <strong>Telefon:</strong> {data.phone || "—"}
                    </p>
                </div>

                <div className="dashboard-section">
                    <h2>Informacje systemowe</h2>

                    <p>
                        <strong>Status:</strong> <ApplicationStatus status={form.status} />
                    </p>

                    <p>
                        <strong>Typ:</strong>{" "}
                        {form.form_type === "temporary"
                            ? "Dom tymczasowy"
                            : "Adopcja"}
                    </p>

                    <p>
                        <strong>Kot:</strong>{" "}
                        {form.cats?.name || "Ogólne zgłoszenie"}
                    </p>

                    <p>
                        <strong>Data:</strong>{" "}
                        {new Date(form.created_at).toLocaleString("pl-PL")}
                    </p>

                    <p>
                        <strong>ID:</strong> {form.id}
                    </p>
                </div>
            </div>

            <div className="application-details__answers">
                {Object.entries(data)
                    .filter(
                        ([key]) =>
                            ![
                                "name",
                                "email",
                                "phone",
                            ].includes(key)
                    )
                    .map(([key, value]) => {
                        const prettyValue =
                            values[key]?.[String(value)] ||
                            String(value || "—");

                        return (
                            <div
                                key={key}
                                className="dashboard-section"
                            >
                                <h2 className="type-card">
                                    {labels[key] || key}
                                </h2>

                                <p className="application-details__answer type-body">
                                    {prettyValue}
                                </p>
                            </div>
                        );
                    })}
            </div>
        </main>
    );
}