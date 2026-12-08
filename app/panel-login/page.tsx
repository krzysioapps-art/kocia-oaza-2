import type { Metadata } from "next";
import Link from "next/link";

import Button from "@/app/components/ui/Button";

import styles from "./login.module.css";

export const metadata: Metadata = {
    title: "Logowanie do panelu",
    robots: { index: false, follow: false },
};

export default async function PanelLoginPage({
    searchParams,
}: {
    searchParams: Promise<{ error?: string | string[] }>;
}) {
    const { error } = await searchParams;

    return (
        <main className={styles.layout}>
            <form action="/api/panel-login" method="POST" className={`card-base ${styles.form}`}>
                <div className={styles.intro}>
                    <h1 className="type-title">Logowanie do panelu</h1>
                    <p className="type-body">Zaloguj się na konto administratora.</p>
                </div>

                {error === "login" && (
                    <p className={`type-body ${styles.alert}`} role="alert">
                        Nie udało się zalogować. Sprawdź dane logowania i uprawnienia konta.
                    </p>
                )}

                <div className={styles.field}>
                    <label htmlFor="panel-email">E-mail</label>
                    <input
                        className="control-focus"
                        id="panel-email"
                        type="email"
                        name="email"
                        autoComplete="username"
                        required
                    />
                </div>

                <div className={styles.field}>
                    <label htmlFor="panel-password">Hasło</label>
                    <input
                        className="control-focus"
                        id="panel-password"
                        type="password"
                        name="password"
                        autoComplete="current-password"
                        required
                    />
                </div>

                <Button type="submit" size="large">Zaloguj</Button>
                <Link href="/" className={`${styles.return} type-caption control-focus`}>Wróć do serwisu</Link>
            </form>
        </main>
    );
}
