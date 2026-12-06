import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
    const supabase = await createClient();
    const { error } = await supabase.auth.signOut({ scope: "local" });

    if (error) {
        return NextResponse.json({ error: "Nie udało się wylogować." }, {
            status: 503,
            headers: { "Cache-Control": "private, no-store" },
        });
    }

    const response = NextResponse.redirect(new URL("/panel-login", req.url), 303);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
}
