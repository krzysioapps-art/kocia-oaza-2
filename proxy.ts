import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";

import { hasAdminRole } from "./lib/auth/admin-role";

export async function proxy(request: NextRequest) {
    let response = NextResponse.next({ request });
    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll: () => request.cookies.getAll(),
                setAll(cookies, headers) {
                    for (const { name, value } of cookies) {
                        request.cookies.set(name, value);
                    }
                    response = NextResponse.next({ request });
                    for (const { name, value, options } of cookies) {
                        response.cookies.set(name, value, options);
                    }
                    for (const [name, value] of Object.entries(headers)) {
                        response.headers.set(name, value);
                    }
                },
            },
        },
    );

    const { data, error } = await supabase.auth.getClaims();
    if (!error && hasAdminRole(data?.claims.app_metadata)) {
        return response;
    }

    const redirect = NextResponse.redirect(new URL("/panel-login", request.url));
    for (const cookie of response.cookies.getAll()) {
        redirect.cookies.set(cookie);
    }
    redirect.headers.set("Cache-Control", "private, no-store");
    return redirect;
}

export const config = {
    matcher: ["/panel/:path*"],
};
