import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { put } from "@vercel/blob";

const blobToken = process.env.BLOB_READ_WRITE_TOKEN as string;

export async function POST(request: NextRequest) {
  try {
    // Verify user is authenticated
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Parse the multipart form data
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const clientPayload = formData.get("clientPayload") as string | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // Parse clientPayload to get fileType and filename
    let fileType = "audio";
    let filename = file.name;

    if (clientPayload) {
      try {
        const payload = JSON.parse(clientPayload);
        fileType = payload.fileType || "audio";
        filename = payload.filename || file.name;
      } catch {
        // Use defaults if parsing fails
      }
    }

    // Determine allowed content types and size based on file type
    let allowedContentTypes: string[];
    let maximumSizeInBytes: number;
    let folder: string;

    if (fileType === "audio") {
      allowedContentTypes = ["audio/mpeg", "audio/mp3", "audio/wav", "audio/ogg", "audio/m4a", "audio/webm", "audio/x-m4a"];
      maximumSizeInBytes = 100 * 1024 * 1024; // 100MB for audio
      folder = "audio";
    } else if (fileType === "image") {
      allowedContentTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
      maximumSizeInBytes = 5 * 1024 * 1024; // 5MB for images
      folder = "covers";
    } else {
      return NextResponse.json(
        { error: "Invalid file type. Must be 'audio' or 'image'" },
        { status: 400 }
      );
    }

    // Validate file type
    if (!allowedContentTypes.includes(file.type)) {
      return NextResponse.json(
        { error: `Invalid file type. Allowed: ${allowedContentTypes.join(", ")}` },
        { status: 400 }
      );
    }

    // Validate file size
    if (file.size > maximumSizeInBytes) {
      return NextResponse.json(
        { error: `File too large. Maximum size: ${maximumSizeInBytes / (1024 * 1024)}MB` },
        { status: 400 }
      );
    }

    // Generate a unique pathname with timestamp
    const pathname = `${folder}/${Date.now()}-${filename || "file"}`;

    // Upload file using server-side put
    const blob = await put(pathname, file, {
      access: "private",
      contentType: file.type,
      token: blobToken,
    });

    // Return the blob URL
    return NextResponse.json({ url: blob.url });
  } catch (error) {
    console.error("Error uploading file:", error);
    return NextResponse.json(
      { error: "Failed to upload file" },
      { status: 500 }
    );
  }
}
