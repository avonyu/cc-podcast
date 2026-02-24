import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "6");
  const search = searchParams.get("search") || "";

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

  return NextResponse.json({
    podcasts: podcasts.map((p) => ({
      ...p,
      authorId: p.author.id,
      authorName: p.author.name,
      authorImage: p.author.image,
    })),
    total,
    page,
    totalPages: Math.ceil(total / limit),
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, audioUrl, coverImage, authorId } = body;

    if (!title || !audioUrl || !authorId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const podcast = await db.podcast.create({
      data: {
        title,
        description,
        audioUrl,
        coverImage,
        authorId,
      },
    });

    return NextResponse.json(podcast, { status: 201 });
  } catch (error) {
    console.error("Error creating podcast:", error);
    return NextResponse.json(
      { error: "Failed to create podcast" },
      { status: 500 }
    );
  }
}
