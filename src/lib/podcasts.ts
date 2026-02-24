import { cache } from "react";
import { db } from "@/lib/db";

export const getPodcasts = cache(
  async (options?: { page?: number; limit?: number; search?: string }) => {
    const { page = 1, limit = 6, search = "" } = options || {};

    const skip = (page - 1) * limit;

    const where = search
      ? {
          OR: [
            { title: { contains: search } },
            { description: { contains: search } },
          ],
        }
      : {};

    const [podcasts, total] = await Promise.all([
      db.podcast.findMany({
        where,
        skip,
        take: limit,
        orderBy: { publishedAt: "desc" },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              image: true,
            },
          },
        },
      }),
      db.podcast.count({ where }),
    ]);

    return {
      podcasts: podcasts.map((p) => ({
        id: p.id,
        title: p.title,
        description: p.description,
        audioUrl: p.audioUrl,
        coverImage: p.coverImage,
        authorId: p.authorId,
        authorName: p.author.name,
        authorImage: p.author.image,
        publishedAt: p.publishedAt.toISOString(),
        createdAt: p.createdAt.toISOString(),
      })),
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }
);
