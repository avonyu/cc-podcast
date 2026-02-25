"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Pause, ArrowLeft, Calendar, User, Share2, Heart, MoreHorizontal } from "lucide-react";
import { usePodcastStore } from "@/stores";
import { formatDistanceToNow } from "date-fns";
import type { Podcast } from "./page";

interface PodcastDetailClientProps {
  podcast: Podcast;
  relatedPodcasts: Podcast[];
}

export default function PodcastDetailClient({ podcast, relatedPodcasts }: PodcastDetailClientProps) {
  const router = useRouter();
  const { currentPodcast, isPlaying, setCurrentPodcast, setIsPlaying } = usePodcastStore();

  const handlePlay = () => {
    setCurrentPodcast(podcast);
    setIsPlaying(!isPlaying);
  };

  const formatDate = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return "Recently";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          className="mb-6 gap-2"
          onClick={() => router.back()}
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <div className="grid gap-8 md:grid-cols-[300px_1fr]">
          {/* Cover Image */}
          <div className="aspect-square overflow-hidden rounded-xl shadow-lg">
            <Image
              src={podcast.coverImage || "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&h=600&fit=crop"}
              alt={podcast.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 300px"
              priority
            />
          </div>

          {/* Details */}
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground md:text-4xl">
                {podcast.title}
              </h1>
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>Creator</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(podcast.publishedAt)}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                onClick={handlePlay}
                className="gap-2"
              >
                {isPlaying && currentPodcast?.id === podcast.id ? (
                  <>
                    <Pause className="h-5 w-5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5" />
                    Play
                  </>
                )}
              </Button>
              <Button variant="outline" size="icon">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon">
                <Share2 className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon">
                <MoreHorizontal className="h-5 w-5" />
              </Button>
            </div>

            {/* Description */}
            <Card>
              <CardContent className="pt-6">
                <h2 className="mb-3 text-lg font-semibold">About this episode</h2>
                <p className="whitespace-pre-line text-muted-foreground">
                  {podcast.description}
                </p>
              </CardContent>
            </Card>

            {/* Notes Section */}
            <Card>
              <CardContent className="pt-6">
                <h2 className="mb-3 text-lg font-semibold">Show Notes</h2>
                <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                  <li>Topic 1 - 00:00</li>
                  <li>Topic 2 - 10:30</li>
                  <li>Topic 3 - 25:00</li>
                  <li>Conclusion - 45:00</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Podcasts */}
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">Related Podcasts</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPodcasts.map((relatedPodcast) => (
              <Link key={relatedPodcast.id} href={`/podcast/${relatedPodcast.id}`}>
                <Card className="overflow-hidden transition-shadow hover:shadow-md">
                  <div className="flex gap-4 p-4">
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
                      <Image
                        src={relatedPodcast.coverImage || "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=200&h=200&fit=crop"}
                        alt={relatedPodcast.title}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold line-clamp-1">{relatedPodcast.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {relatedPodcast.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
