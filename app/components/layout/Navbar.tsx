"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";

import Container from "@/app/components/ui/Container";
import { HELP_ITEMS, NAV_ITEMS } from "@/app/data/navigation";
import TopBar from "./TopBar";

import "./navbar.css";

const MOBILE_NAV_QUERY = "(max-width: 1200px)";

type NavigationItem = {
    href: string;
    label: string;
    external?: boolean;
};

function matchesRoute(pathname: string, href: string) {
    return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export default function Navbar() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [helpOpen, setHelpOpen] = useState(false);

    const headerRef = useRef<HTMLElement>(null);
    const helpRef = useRef<HTMLDivElement>(null);
    const helpTriggerRef = useRef<HTMLButtonElement>(null);
    const mobileTriggerRef = useRef<HTMLButtonElement>(null);
    const mobileDialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const header = headerRef.current;
        if (!header) return;

        const updateHeaderHeight = () => {
            document.documentElement.style.setProperty("--header-height", `${header.offsetHeight}px`);
        };

        updateHeaderHeight();
        const observer = new ResizeObserver(updateHeaderHeight);
        observer.observe(header);

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!helpOpen) return;

        const handleOutsidePointer = (event: PointerEvent) => {
            if (event.target instanceof Node && !helpRef.current?.contains(event.target)) {
                setHelpOpen(false);
            }
        };

        document.addEventListener("pointerdown", handleOutsidePointer);
        return () => document.removeEventListener("pointerdown", handleOutsidePointer);
    }, [helpOpen]);

    useEffect(() => {
        const mobile = window.matchMedia(MOBILE_NAV_QUERY);
        const handleResize = () => {
            if (!mobile.matches) {
                mobileDialogRef.current?.close();
                setMobileOpen(false);
            } else {
                setHelpOpen(false);
            }
        };
        const handleHistory = () => {
            mobileDialogRef.current?.close();
            setMobileOpen(false);
            setHelpOpen(false);
        };

        mobile.addEventListener("change", handleResize);
        window.addEventListener("popstate", handleHistory);
        return () => {
            mobile.removeEventListener("change", handleResize);
            window.removeEventListener("popstate", handleHistory);
        };
    }, []);

    function openMobileMenu() {
        const dialog = mobileDialogRef.current;
        if (!dialog || dialog.open) return;

        dialog.showModal();
        setMobileOpen(true);
    }

    function closeMobileMenu(restoreFocus: boolean) {
        mobileDialogRef.current?.close();
        setMobileOpen(false);

        if (restoreFocus) {
            mobileTriggerRef.current?.focus({ preventScroll: true });
        }
    }

    function handleNavigate(href: string) {
        setHelpOpen(false);
        closeMobileMenu(false);

        if (href === "/koty") {
            window.scrollTo(0, 0);
        }
    }

    function renderLink(item: NavigationItem, className: string) {
        const classes = `${className} control-focus`;

        if (item.external) {
            return (
                <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classes}
                    onClick={() => handleNavigate(item.href)}
                >
                    {item.label}
                </a>
            );
        }

        return (
            <Link
                key={item.href}
                href={item.href}
                scroll={item.href !== "/koty"}
                onNavigate={() => handleNavigate(item.href)}
                aria-current={pathname === item.href ? "page" : matchesRoute(pathname, item.href) ? "location" : undefined}
                className={classes}
            >
                {item.label}
            </Link>
        );
    }

    const helpIsCurrent = HELP_ITEMS.some((item) => matchesRoute(pathname, item.href));

    return (
        <header ref={headerRef} className="navbar-wrapper">
            <TopBar />

            <div className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
                <Container>
                    <div className="navbar__inner">
                        <Link href="/" className="navbar__logo control-focus">
                            <Image
                                src="/kocia_oaza_sygnet.svg"
                                alt=""
                                width={736}
                                height={554}
                                className="navbar__logo-icon"
                            />
                            <div className="navbar__logo-text">
                                <span className="navbar__logo-main">Kocia Oaza Koci Raj</span>
                                <span className="navbar__logo-sub">Stowarzyszenie</span>
                            </div>
                        </Link>

                        <nav className="navbar__nav" aria-label="Nawigacja główna">
                            {NAV_ITEMS.map((item) => renderLink(item, "navbar__link"))}

                            <div
                                className="navbar__dropdown"
                                ref={helpRef}
                                onBlur={(event) => {
                                    if (!event.currentTarget.contains(event.relatedTarget)) setHelpOpen(false);
                                }}
                                onKeyDown={(event) => {
                                    if (event.key !== "Escape" || !helpOpen) return;

                                    event.stopPropagation();
                                    setHelpOpen(false);
                                    helpTriggerRef.current?.focus();
                                }}
                            >
                                <button
                                    ref={helpTriggerRef}
                                    type="button"
                                    className="navbar__link navbar__dropdown-trigger control-focus"
                                    aria-controls="navbar-help"
                                    aria-expanded={helpOpen}
                                    data-current={helpIsCurrent}
                                    onClick={() => setHelpOpen((previous) => !previous)}
                                >
                                    Pomagaj
                                    <ChevronDown size={16} aria-hidden="true" />
                                </button>

                                <div id="navbar-help" className="navbar__dropdown-menu popover-surface" hidden={!helpOpen}>
                                    {HELP_ITEMS.map((item) => renderLink(item, "popover-item"))}
                                </div>
                            </div>
                        </nav>

                        <button
                            ref={mobileTriggerRef}
                            type="button"
                            className="navbar__toggle control-focus"
                            aria-label="Otwórz menu"
                            aria-controls="navbar-mobile"
                            aria-expanded={mobileOpen}
                            onClick={openMobileMenu}
                        >
                            <Menu size={24} aria-hidden="true" />
                        </button>
                    </div>
                </Container>
            </div>

            <dialog
                id="navbar-mobile"
                ref={mobileDialogRef}
                className="navbar__mobile"
                aria-labelledby="navbar-mobile-title"
                onCancel={(event) => {
                    event.preventDefault();
                    closeMobileMenu(true);
                }}
                onClick={(event) => {
                    if (event.target === event.currentTarget && event.clientY < event.currentTarget.getBoundingClientRect().top) {
                        closeMobileMenu(true);
                    }
                }}
            >
                <Container>
                    <div className="navbar__mobile-header">
                        <h2 id="navbar-mobile-title" className="type-section">Menu</h2>
                        <button type="button" className="navbar__mobile-close control-focus" aria-label="Zamknij menu" onClick={() => closeMobileMenu(true)}>
                            <X size={24} aria-hidden="true" />
                        </button>
                    </div>

                    <nav className="navbar__mobile-nav" aria-label="Nawigacja mobilna">
                        {NAV_ITEMS.map((item) => renderLink(item, "navbar__link"))}
                        <div className="navbar__mobile-group">
                            <p className="type-caption">Pomagaj</p>
                            {HELP_ITEMS.map((item) => renderLink(item, "navbar__dropdown-link"))}
                        </div>
                    </nav>
                </Container>
            </dialog>
        </header>
    );
}
