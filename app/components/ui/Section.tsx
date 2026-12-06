import Container from "./Container";

type Props = {
    children: React.ReactNode;
    variant?: "default" | "alt" | "yell" | "green";
    className?: string;
    id?: string;
};

export default function Section({ children, variant = "default", className, id }: Props) {
    const variantClass = variant === "default" ? "" : `section--${variant}`;

    return (
        <section id={id} className={["section", variantClass, className].filter(Boolean).join(" ")}>
            <Container>{children}</Container>
        </section>
    );
}

/* SUBCOMPONENTS */

Section.Header = function SectionHeader({ children }: { children: React.ReactNode }) {
    return <div className="section__header">{children}</div>;
};

Section.Content = function SectionContent({ children }: { children: React.ReactNode }) {
    return <div className="section__content">{children}</div>;
};

Section.Footer = function SectionFooter({ children }: { children: React.ReactNode }) {
    return <div className="section__footer">{children}</div>;
};
