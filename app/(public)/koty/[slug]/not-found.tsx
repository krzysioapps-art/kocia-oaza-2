import Button from "@/app/components/ui/Button";
import Section from "@/app/components/ui/Section";

export default function CatNotFound() {
    return (
        <main className="cat-page">
            <Section>
                <Section.Header>
                    <h1 className="type-title">Nie znaleziono kota</h1>
                    <p className="type-body">Ten profil nie jest już dostępny.</p>
                </Section.Header>

                <Section.Footer>
                    <Button size="large" href="/koty">Wróć do listy kotów</Button>
                </Section.Footer>
            </Section>
        </main>
    );
}
