"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Cat, ClipboardList, LayoutDashboard, LogOut } from "lucide-react";

const navItems = [
    { href: "/panel", label: "Panel", icon: LayoutDashboard },
    { href: "/panel/koty", label: "Koty", icon: Cat },
    { href: "/panel/zgloszenia", label: "Zgłoszenia", icon: ClipboardList },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="dashboard-root">
            <header className="dashboard-topbar">
                <div className="container dashboard-topbar__inner">
                    <Link href="/panel" className="dashboard-brand control-focus">Kocia Oaza</Link>

                    <nav className="dashboard-nav" aria-label="Nawigacja panelu administracyjnego">
                        {navItems.map(({ href, label, icon: Icon }) => {
                            const currentPage = pathname === href;
                            const currentSection = href !== "/panel" && pathname.startsWith(`${href}/`);

                            return (
                                <Link
                                    key={href}
                                    href={href}
                                    className="dashboard-nav__item control-focus"
                                    aria-current={currentPage ? "page" : currentSection ? "location" : undefined}
                                >
                                    <Icon size={17} aria-hidden="true" />
                                    {label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="dashboard-topbar__actions">
                        <Link href="/" className="dashboard-nav__item control-focus">
                            <ArrowUpRight size={17} aria-hidden="true" />
                            Wróć do serwisu
                        </Link>
                        <form action="/api/panel-logout" method="POST">
                            <button type="submit" className="dashboard-nav__item dashboard-nav__logout control-focus">
                                <LogOut size={17} aria-hidden="true" />
                                Wyloguj
                            </button>
                        </form>
                    </div>
                </div>
            </header>

            <div className="dashboard-content">{children}</div>
        </div>
    );
}
