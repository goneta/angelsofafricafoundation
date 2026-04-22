import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const isAdmin = session.user.role === "ADMIN";

  if (isAdmin) {
    const messages = await prisma.message.findMany({
      include: {
        from: { select: { id: true, name: true, email: true } },
        to: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: "asc" },
    });
    return NextResponse.json(messages);
  }

  const admin = await prisma.user.findFirst({ where: { role: "ADMIN" } });
  if (!admin) return NextResponse.json([]);

  const messages = await prisma.message.findMany({
    where: {
      OR: [
        { fromUserId: session.user.id, toUserId: admin.id },
        { fromUserId: admin.id, toUserId: session.user.id },
      ],
    },
    include: {
      from: { select: { id: true, name: true, email: true } },
      to: { select: { id: true, name: true, email: true } },
    },
    orderBy: { createdAt: "asc" },
  });

  // Mark messages from admin as read
  await prisma.message.updateMany({
    where: { fromUserId: admin.id, toUserId: session.user.id, readAt: null },
    data: { readAt: new Date() },
  });

  return NextResponse.json(messages);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { content, toUserId } = await request.json();
  if (!content?.trim()) {
    return NextResponse.json({ error: "Message content required" }, { status: 400 });
  }

  const isAdmin = session.user.role === "ADMIN";
  let recipientId = toUserId;

  if (!isAdmin) {
    // Clients always send to admin
    const admin = await prisma.user.findFirst({ where: { role: "ADMIN" } });
    if (!admin) return NextResponse.json({ error: "No admin found" }, { status: 400 });
    recipientId = admin.id;
  }

  if (!recipientId) {
    return NextResponse.json({ error: "Recipient required" }, { status: 400 });
  }

  const message = await prisma.message.create({
    data: {
      fromUserId: session.user.id,
      toUserId: recipientId,
      content: content.trim(),
    },
    include: {
      from: { select: { id: true, name: true, email: true } },
      to: { select: { id: true, name: true, email: true } },
    },
  });

  // Notify recipient
  await prisma.notification.create({
    data: {
      userId: recipientId,
      type: "MESSAGE",
      title: "Nouveau message",
      titleEn: "New message",
      body: `${message.from.name || message.from.email}: ${content.slice(0, 80)}`,
      bodyEn: `${message.from.name || message.from.email}: ${content.slice(0, 80)}`,
      link: "/messages",
    },
  });

  return NextResponse.json(message, { status: 201 });
}
