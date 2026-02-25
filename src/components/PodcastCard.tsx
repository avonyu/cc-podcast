"use client";

import { memo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Play, MoreVertical, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePodcastStore } from "@/stores";
import { formatDistanceToNow } from "date-fns";

interface PodcastCardProps {
  podcast: {
    id: string;
    title: string;
    description: string | null;
    audioUrl: string;
    coverImage?: string | null;
    authorId: string;
    authorName?: string | null;
    publishedAt: string;
  };
}

// Extract default props to avoid object creation on each render
const defaultCoverImage = "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&h=400&fit=crop";

function PodcastCardComponent({ podcast }: PodcastCardProps) {
  const setCurrentPodcast = usePodcastStore((state) => state.setCurrentPodcast);
  const setIsPlaying = usePodcastStore((state) => state.setIsPlaying);

  const handlePlay = () => {
    setCurrentPodcast(podcast);
    setIsPlaying(true);
    // 在实际应用中，这里会初始化音频播放器
    console.log("Playing podcast:", podcast.title);
  };

  const formatDate = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return "Recently";
    }
  };

  return (
    <div className="group relative overflow-hidden rounded-xl border bg-card shadow-sm transition-all hover:shadow-md">
      <div className="aspect-video overflow-hidden relative">
        <Image
          src={podcast.coverImage || defaultCoverImage}
          alt={podcast.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <Button
          onClick={handlePlay}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full p-3 shadow-lg"
          size="icon"
        >
          <Play className="h-6 w-6" fill="currentColor" />
        </Button>
      </div>

      <div className="p-6">
        <div className="mb-4 flex items-start justify-between">
          <Link href={`/podcast/${podcast.id}`} className="line-clamp-1 text-xl font-semibold text-foreground hover:underline">
            {podcast.title}
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handlePlay}>Play</DropdownMenuItem>
              <DropdownMenuItem>Add to Playlist</DropdownMenuItem>
              <DropdownMenuItem>Share</DropdownMenuItem>
              <DropdownMenuItem>Download</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
          {podcast.description}
        </p>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <User className="h-3 w-3" />
              <span>{podcast.authorName || "Creator"}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{formatDate(podcast.publishedAt)}</span>
            </div>
          </div>

          <Button onClick={handlePlay} variant="outline" size="sm" className="gap-2">
            <Play className="h-3 w-3" />
            Play
          </Button>
        </div>
      </div>
    </div>
  );
}

// Use React.memo to prevent unnecessary re-renders
export const PodcastCard = memo(PodcastCardComponent, (prevProps, nextProps) => {
  return prevProps.podcast.id === nextProps.podcast.id;
});