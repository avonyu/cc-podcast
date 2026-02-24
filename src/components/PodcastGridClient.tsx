"use client";

import { useState } from "react";
import { PodcastCard } from "./PodcastCard";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface Podcast {
  id: string;
  title: string;
  description: string | null;
  audioUrl: string;
  coverImage?: string | null;
  authorId: string;
  authorName?: string | null;
  publishedAt: string;
}

interface PodcastGridClientProps {
  initialPodcasts: Podcast[];
  initialTotal: number;
  initialPage: number;
}

export default function PodcastGridClient({
  initialPodcasts,
  initialTotal,
  initialPage,
}: PodcastGridClientProps) {
  const [podcasts, setPodcasts] = useState<Podcast[]>(initialPodcasts);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(initialPage);
  const [hasMore, setHasMore] = useState(initialPodcasts.length < initialTotal);

  const loadMore = async () => {
    setLoading(true);
    const nextPage = page + 1;

    try {
      const response = await fetch(`/api/podcasts?page=${nextPage}`);
      const data = await response.json();

      setPodcasts((prev) => [...prev, ...data.podcasts]);
      setHasMore(data.podcasts.length > 0);
      setPage(nextPage);
    } catch (error) {
      console.error("Error loading more podcasts:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading && podcasts.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div>
      <div
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        // Use content-visibility for better rendering performance
        style={{ contain: "content" }}
      >
        {podcasts.map((podcast) => (
          <PodcastCard key={podcast.id} podcast={podcast} />
        ))}
      </div>

      {hasMore && (
        <div className="mt-12 flex justify-center">
          <Button onClick={loadMore} disabled={loading} className="gap-2">
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Load More
          </Button>
        </div>
      )}

      {!hasMore && podcasts.length > 0 && (
        <p className="mt-8 text-center text-muted-foreground">
          You&apos;ve reached the end of the list.
        </p>
      )}
    </div>
  );
}
