import Container from "./Container";

type Props = {
    children: React.ReactNode;
    variant?: "default" | "alt" | "yell" | "green";
    className?: string;
};

export default function Section({ children, variant = "default", className }: Props) {
    const variantClass = variant === "default" ? "" : `section--${variant}`;

    return (
        <section className={["section", variantClass, className].filter(Boolean).join(" ")}>
            <Container>{children}</Container>
        </section>
    );
}

/* SUBCOMPONENTS */

Section.Header = function ({ children }: { children: React.ReactNode }) {
    return <div className="section__header">{children}</div>;
};

Section.Content = function ({ children }: { children: React.ReactNode }) {
    return <div className="section__content">{children}</div>;
};

Section.Footer = function ({ children }: { children: React.ReactNode }) {
    return <div className="section__footer">{children}</div>;
};
