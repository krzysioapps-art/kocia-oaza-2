import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth/admin";

import { cloudinary } from "@/lib/cloudinary-server";
import type { UploadApiResponse } from "cloudinary";

export async function POST(
    request: Request
) {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Brak autoryzacji" }, { status: 401 });
    }

    try {
        const formData =
            await request.formData();

        const file =
            formData.get("file");

        if (!(file instanceof File)) {
            return NextResponse.json(
                {
                    error:
                        "Brak pliku",
                },
                {
                    status: 400,
                }
            );
        }

        const bytes =
            await file.arrayBuffer();

        const buffer =
            Buffer.from(bytes);

        const result =
            await new Promise<UploadApiResponse>(
                (
                    resolve,
                    reject
                ) => {
                    cloudinary
                        .uploader
                        .upload_stream(
                            {
                                folder:
                                    "bazarek",
                            },

                            (
                                error,
                                result
                            ) => {
                                if (
                                    error || !result
                                ) {
                                    reject(
                                        error ?? new Error("Cloudinary did not return an upload result")
                                    );
                                } else {
                                    resolve(
                                        result
                                    );
                                }
                            }
                        )
                        .end(buffer);
                }
            );

        return NextResponse.json({
            url: result.secure_url,

            public_id:
                result.public_id,
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                error:
                    "Upload error",
            },
            {
                status: 500,
            }
        );
    }
}