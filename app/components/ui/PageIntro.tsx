import { ArrowRight } from "lucide-react";

import Button from "./Button";
import Container from "./Container";
import Heading from "./Heading";
import "@/app/style/ui/guide.css";

type PageIntroProps = {
    title: string;
    description: string;
    note?: React.ReactNode;
    action?: { href: string; label: string };
};

export default function PageIntro({ title, description, note, action }: PageIntroProps) {
    return (
        <section className="page-header-neutral guide-intro">
            <Container>
                <div className="section__header">
                    <Heading as="h1" level="xl">{title}</Heading>
                    <p className="type-body guide-intro__description">{description}</p>
                    {note && <p className="type-caption">{note}</p>}
                    {action && (
                        <Button size="large" className="guide-intro__action" href={action.href}>
                            {action.label}
                            <ArrowRight size={16} aria-hidden="true" />
                        </Button>
                    )}
                </div>
            </Container>
        </section>
    );
}
