import { use } from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import UploadPageClient from "./UploadPageClient";

export const metadata: Metadata = {
  title: "Upload Podcast - Podcast Platform",
  description: "Share your audio content with the world.",
};

type Props = {
  params: Promise<{ locale: string }>;
};

export default function UploadPage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return <UploadPageClient />;
}
