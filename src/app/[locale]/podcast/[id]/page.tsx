import { use } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import PodcastDetailClient from "./PodcastDetailClient";

export interface Podcast {
  id: string;
  title: string;
  description: string;
  audioUrl: string;
  coverImage?: string;
  authorId: string;
  publishedAt: string;
}

// 模拟数据 - 在实际应用中这会来自数据库
const mockPodcasts: Record<string, Podcast> = {
  "1": {
    id: "1",
    title: "The Future of AI",
    description: "Exploring the latest advancements in artificial intelligence and machine learning. In this episode, we dive deep into the world of AI and discuss how it's shaping our future. From large language models to computer vision, we cover it all. Join us as we interview leading experts in the field and explore the ethical implications of AI technology.",
    audioUrl: "https://example.com/ai-podcast.mp3",
    coverImage: "https://images.unsplash.com/photo-1677442136019-1b7b6b7f8c9a?w=600&h=600&fit=crop",
    authorId: "user1",
    publishedAt: "2024-01-15T10:30:00Z",
  },
  "2": {
    id: "2",
    title: "Web Development Weekly",
    description: "Stay up to date with the latest trends, tools, and techniques in web development. This week we're talking about the new features in React, the rise of server components, and how to optimize your Next.js applications for better performance.",
    audioUrl: "https://example.com/webdev-podcast.mp3",
    coverImage: "https://images.unsplash.com/photo-1555066931-436f8ad1f169?w=600&h=600&fit=crop",
    authorId: "user2",
    publishedAt: "2024-01-14T14:20:00Z",
  },
  "3": {
    id: "3",
    title: "Startup Stories",
    description: "Interviews with successful founders and entrepreneurs sharing their journey. In this episode, we sit down with a serial entrepreneur who has built and sold multiple startups. Learn from their experiences, mistakes, and successes.",
    audioUrl: "https://example.com/startup-podcast.mp3",
    coverImage: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=600&fit=crop",
    authorId: "user3",
    publishedAt: "2024-01-13T09:15:00Z",
  },
  "4": {
    id: "4",
    title: "Health & Wellness",
    description: "Tips and advice for maintaining a healthy lifestyle in the modern world. This episode focuses on mental health and stress management techniques that you can incorporate into your daily routine.",
    audioUrl: "https://example.com/health-podcast.mp3",
    coverImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99c2eb8?w=600&h=600&fit=crop",
    authorId: "user4",
    publishedAt: "2024-01-12T16:45:00Z",
  },
  "5": {
    id: "5",
    title: "Music Theory Deep Dive",
    description: "Exploring the fundamentals and advanced concepts of music theory. In this episode, we break down complex musical structures and explain how harmony and melody work together.",
    audioUrl: "https://example.com/music-podcast.mp3",
    coverImage: "https://images.unsplash.com/photo-1511379938547-c1f659198766?w=600&h=600&fit=crop",
    authorId: "user5",
    publishedAt: "2024-01-11T11:00:00Z",
  },
  "6": {
    id: "6",
    title: "Climate Change Solutions",
    description: "Discussing innovative approaches to combat climate change and protect our planet. We explore new technologies and policy changes that could make a real difference.",
    audioUrl: "https://example.com/climate-podcast.mp3",
    coverImage: "https://images.unsplash.com/photo-1611273426858-450d8e3c9f0c?w=600&h=600&fit=crop",
    authorId: "user6",
    publishedAt: "2024-01-10T13:20:00Z",
  },
};

// Server-side data fetching
async function getPodcast(id: string): Promise<Podcast | null> {
  // 在实际应用中，这里会从数据库获取数据
  return mockPodcasts[id] || null;
}

type Props = {
  params: Promise<{ locale: string; id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const podcast = await getPodcast(id);

  if (!podcast) {
    return {
      title: "Podcast Not Found",
    };
  }

  return {
    title: `${podcast.title} - Podcast Platform`,
    description: podcast.description.slice(0, 160),
    openGraph: {
      title: podcast.title,
      description: podcast.description.slice(0, 160),
      images: podcast.coverImage ? [podcast.coverImage] : [],
    },
  };
}

export default async function PodcastDetailPage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const podcast = await getPodcast(id);

  if (!podcast) {
    notFound();
  }

  return <PodcastDetailClient podcast={podcast} relatedPodcasts={Object.values(mockPodcasts).filter(p => p.id !== id).slice(0, 3)} />;
}
