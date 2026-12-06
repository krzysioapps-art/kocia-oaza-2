import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth/admin";

import { cloudinary } from "@/lib/cloudinary-server";
import type { UploadApiResponse } from "cloudinary";

export async function POST(
  request: Request,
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
          error: "Brak pliku",
        },
        {
          status: 400,
        },
      );
    }

    if (file.size === 0) {
      return NextResponse.json(
        {
          error: "Plik jest pusty",
        },
        {
          status: 400,
        },
      );
    }

    const catId = formData.get("cat_id");
    if (catId !== null && (typeof catId !== "string" || !/^[a-z0-9_-]+$/i.test(catId))) {
      return NextResponse.json({ error: "Nieprawidłowy identyfikator kota" }, { status: 400 });
    }

    const bytes =
      await file.arrayBuffer();

    const buffer =
      Buffer.from(bytes);

    const result =
      await new Promise<UploadApiResponse>(
        (
          resolve,
          reject,
        ) => {
          cloudinary.uploader.upload_stream(
            {
              folder: catId ? `cats/${catId}` : "cats",
              resource_type: "auto",
            },
            (
              error,
              uploadResult,
            ) => {
              if (error || !uploadResult) {
                reject(error ?? new Error("Cloudinary did not return an upload result"));
              } else {
                resolve(uploadResult);
              }
            },
          ).end(buffer);
        },
      );

    return NextResponse.json({
      url: result.secure_url,
      public_id: result.public_id,
      resource_type:
        result.resource_type,
    });
  } catch (error) {
    console.error(
      "CAT MEDIA UPLOAD ERROR:",
      error,
    );

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Upload error",
      },
      {
        status: 500,
      },
    );
  }
}