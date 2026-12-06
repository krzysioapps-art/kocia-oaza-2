import { NextRequest, NextResponse } from "next/server";

import { hasAdminRole } from "@/lib/auth/admin-role";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
    const formData = await req.formData();
    const email = formData.get("email");
    const password = formData.get("password");
    const failed = NextResponse.redirect(new URL("/panel-login?error=login", req.url), 303);
    failed.headers.set("Cache-Control", "private, no-store");

    if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
        return failed;
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });

    if (error || !data.user) {
        return failed;
    }

    if (!hasAdminRole(data.user.app_metadata)) {
        await supabase.auth.signOut({ scope: "local" });
        return failed;
    }

    const response = NextResponse.redirect(new URL("/panel", req.url), 303);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
}
