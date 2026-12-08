"use client";

import Button from "@/app/components/ui/Button";
import StatusPanel from "@/app/components/ui/StatusPanel";

export default function PanelError({ unstable_retry }: { unstable_retry: () => void }) {
    return (
        <main className="container dashboard-page">
            <StatusPanel as="h1" title="Nie udało się wczytać danych" error>
                <Button size="large" onClick={unstable_retry}>Spróbuj ponownie</Button>
                <Button size="large" mode="outline" href="/panel">Wróć do panelu</Button>
            </StatusPanel>
        </main>
    );
}
