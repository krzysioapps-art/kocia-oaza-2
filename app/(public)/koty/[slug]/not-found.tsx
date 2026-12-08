import Button from "@/app/components/ui/Button";
import { PublicStatusPage } from "@/app/components/ui/StatusPanel";

export default function CatNotFound() {
    return (
        <PublicStatusPage title="Nie znaleziono kota" description="Ten profil nie jest już dostępny.">
            <Button size="large" href="/koty">Wróć do listy kotów</Button>
        </PublicStatusPage>
    );
}
