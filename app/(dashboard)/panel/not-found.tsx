import Button from "@/app/components/ui/Button";
import StatusPanel from "@/app/components/ui/StatusPanel";

export default function PanelNotFound() {
    return (
        <main className="container dashboard-page">
            <StatusPanel as="h1" title="Nie znaleziono rekordu" description="Mógł zostać usunięty lub przeniesiony.">
                <Button size="large" href="/panel">Wróć do panelu</Button>
            </StatusPanel>
        </main>
    );
}
