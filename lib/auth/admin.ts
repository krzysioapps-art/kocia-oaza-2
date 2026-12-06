import { cache } from "react";

import { createClient } from "@/lib/supabase/server";
import { hasAdminRole } from "./admin-role";

export const isAdminAuthenticated = cache(async () => {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getClaims();
    return !error && hasAdminRole(data?.claims.app_metadata);
});
