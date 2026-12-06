import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth/admin";

import { deleteCloudinaryAsset } from "@/lib/cloudinary-server";

export async function POST(
    request: Request
) {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Brak autoryzacji" }, { status: 401 });
    }

    try {
        const body =
            await request.json();

        const {
            public_id,
            resource_type,
        } = body;

        if (typeof public_id !== "string" || !public_id.trim()) {
            return NextResponse.json(
                {
                    error:
                        "Brak public_id",
                },
                {
                    status: 400,
                }
            );
        }

        await deleteCloudinaryAsset(public_id, resource_type);

        return NextResponse.json({
            success: true,
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                error:
                    "Delete error",
            },
            {
                status: 500,
            }
        );
    }
}