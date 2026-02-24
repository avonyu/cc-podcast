import type { Metadata } from "next";
import UploadPageClient from "./UploadPageClient";

export const metadata: Metadata = {
  title: "Upload Podcast - Podcast Platform",
  description: "Share your audio content with the world.",
};

export default function UploadPage() {
  return <UploadPageClient />;
}
