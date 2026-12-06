import Link from "next/link";

import Container from "@/app/components/ui/Container";

import "./topbar.css";

export default function TopBar() {
    return (
        <div className="topbar">
            <Container>
                <Link href="/dolacz-do-nas" className="topbar__content control-focus">
                    <span className="topbar__icon" aria-hidden="true">🐾</span>
                    <span>Szukamy wolontariuszy i domów tymczasowych</span>
                    <span className="topbar__cta">Dowiedz się <span aria-hidden="true">→</span></span>
                </Link>
            </Container>
        </div>
    );
}
