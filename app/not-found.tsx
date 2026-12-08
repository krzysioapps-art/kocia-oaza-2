import Footer from "@/app/components/layout/Footer";
import Navbar from "@/app/components/layout/Navbar";
import Button from "@/app/components/ui/Button";
import { PublicStatusPage } from "@/app/components/ui/StatusPanel";

export default function NotFound() {
    return (
        <>
            <Navbar />
            <PublicStatusPage
                title="Nie znaleziono strony"
                description="Sprawdź adres lub przejdź do strony głównej."
            >
                <Button href="/" size="large">Wróć na stronę główną</Button>
            </PublicStatusPage>
            <Footer />
        </>
    );
}
