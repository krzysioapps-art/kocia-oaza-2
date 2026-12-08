"use client";

import Button from "@/app/components/ui/Button";
import { PublicStatusPage } from "@/app/components/ui/StatusPanel";

export default function PublicError({ unstable_retry }: { unstable_retry: () => void }) {
    return (
        <PublicStatusPage
            title="Nie udało się wczytać strony"
            description="Spróbuj ponownie lub wróć na stronę główną."
            error
        >
            <Button size="large" onClick={unstable_retry}>Spróbuj ponownie</Button>
            <Button size="large" mode="text" href="/">Strona główna</Button>
        </PublicStatusPage>
    );
}
