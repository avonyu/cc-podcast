"use client";

import { SessionProvider } from "@/components/SessionProvider";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";

// Dynamically import AudioPlayer with no SSR to reduce initial bundle size
const AudioPlayer = dynamic(
  () => import("@/components/AudioPlayer"),
  {
    ssr: false,
    loading: () => null, // No loading state needed for footer player
  }
);

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <Navbar />
      {children}
      <AudioPlayer />
    </SessionProvider>
  );
}
