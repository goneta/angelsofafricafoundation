import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();

  // If publishing for the first time, set publishedAt
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const data: Record<string, unknown> = { ...body };

  if (body.published && !post.publishedAt) {
    data.publishedAt = new Date();
  }
  if (body.expiresAt) {
    data.expiresAt = new Date(body.expiresAt);
  }
  // Reset archive if un-publishing or re-publishing
  if ("published" in body) {
    data.archivedAt = null;
  }

  const updated = await prisma.blogPost.update({
    where: { id },
    data,
    include: { author: { select: { name: true } } },
  });

  return NextResponse.json(updated);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  await prisma.blogPost.delete({ where: { id } });

  return NextResponse.json({ success: true });
}
