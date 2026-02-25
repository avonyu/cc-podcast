import { put } from "@vercel/blob";

const blobToken = process.env.BLOB_READ_WRITE_TOKEN as string;

/**
 * Upload an audio file to Vercel Blob storage
 * @param file - The audio file to upload
 * @returns The permanent blob URL
 */
export async function uploadAudio(file: File): Promise<string> {
  const blob = await put(`audio/${Date.now()}-${file.name}`, file, {
    access: "public",
    contentType: file.type,
    token: blobToken,
  });
  return blob.url;
}

/**
 * Upload a cover image to Vercel Blob storage
 * @param file - The image file to upload
 * @returns The permanent blob URL
 */
export async function uploadCoverImage(file: File): Promise<string> {
  const blob = await put(`covers/${Date.now()}-${file.name}`, file, {
    access: "public",
    contentType: file.type,
    token: blobToken,
  });
  return blob.url;
}
