import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: "desc" },
    include: { author: { select: { name: true } } },
  });
  return NextResponse.json(posts);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { title, titleEn, content, contentEn, excerpt, excerptEn, slug, published, expiresAt, coverImage } = body;

  if (!title || !content || !slug) {
    return NextResponse.json({ error: "Title, content and slug required" }, { status: 400 });
  }

  // Check slug uniqueness
  const existing = await prisma.blogPost.findUnique({ where: { slug } });
  if (existing) {
    return NextResponse.json({ error: "SLUG_EXISTS" }, { status: 409 });
  }

  const post = await prisma.blogPost.create({
    data: {
      title,
      titleEn: titleEn || null,
      content,
      contentEn: contentEn || null,
      excerpt: excerpt || null,
      excerptEn: excerptEn || null,
      slug,
      published: published ?? false,
      publishedAt: published ? new Date() : null,
      expiresAt: expiresAt ? new Date(expiresAt) : null,
      coverImage: coverImage || null,
      authorId: session.user.id,
    },
    include: { author: { select: { name: true } } },
  });

  return NextResponse.json(post, { status: 201 });
}
