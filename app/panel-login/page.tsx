export default async function PanelLoginPage({
    searchParams,
}: {
    searchParams: Promise<{ error?: string | string[] }>;
}) {
    const { error } = await searchParams;

    return (
        <main className="form-layout">
            <form
                action="/api/panel-login"
                method="POST"
                className="form-container"
                style={{
                    maxWidth: 420,
                    background: "#fff",
                    borderRadius: 24,
                    border: "1px solid #e5e5e5",

                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                }}
            >
                <div>
                    <h1 className="heading heading--lg">
                        Panel
                    </h1>

                    <p
                        style={{
                            marginTop: 8,
                            opacity: 0.7,
                        }}
                    >
                        Zaloguj się na konto administratora.
                    </p>
                </div>

                {error === "login" && (
                    <p role="alert">Sprawdź dane logowania i uprawnienia konta.</p>
                )}

                <label htmlFor="panel-email">E-mail</label>
                <input
                    id="panel-email"
                    type="email"
                    name="email"
                    autoComplete="username"
                    required
                    style={{
                        padding: "0 16px",
                        minHeight: 48,
                        borderRadius: 9999,
                        border: "1px solid #e5e5e5",
                    }}
                />

                <label htmlFor="panel-password">Hasło</label>
                <input
                    id="panel-password"
                    autoComplete="current-password"
                    type="password"
                    name="password"
                    placeholder="Hasło"
                    required
                    style={{
                        height: 48,
                        padding: "0 16px",

                        borderRadius: 9999,
                        border: "1px solid #e5e5e5",
                    }}
                />

                <button className="button button--primary">
                    Zaloguj
                </button>
            </form>
        </main>
    );
}
