import { Suspense } from "react";
import PodcastGridClient from "./PodcastGridClient";
import { getPodcasts } from "@/lib/podcasts";

interface PodcastGridProps {
  searchParams?: Promise<{ page?: string; search?: string }>;
}

export default async function PodcastGrid({ searchParams }: PodcastGridProps) {
  const resolvedParams = await searchParams;
  const page = parseInt(resolvedParams?.page || "1");
  const search = resolvedParams?.search || "";

  const { podcasts, total } = await getPodcasts({ page, search });

  return (
    <Suspense
      fallback={
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse rounded-xl border bg-card p-6"
            >
              <div className="aspect-video rounded-lg bg-muted" />
              <div className="mt-4 h-6 w-3/4 rounded bg-muted" />
              <div className="mt-2 h-4 w-full rounded bg-muted" />
              <div className="mt-2 h-4 w-2/3 rounded bg-muted" />
            </div>
          ))}
        </div>
      }
    >
      <PodcastGridClient
        initialPodcasts={podcasts}
        initialTotal={total}
        initialPage={page}
      />
    </Suspense>
  );
}
