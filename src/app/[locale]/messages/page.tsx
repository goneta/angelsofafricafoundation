import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { MessagesClient } from "@/components/features/MessagesClient";
import { prisma } from "@/lib/prisma";

export default async function MessagesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const session = await auth();
  if (!session) redirect(`/${locale}/auth/login`);

  const isAdmin = session.user.role === "ADMIN";

  let initialMessages: any[] = [];
  let clients: any[] = [];

  if (isAdmin) {
    // Admin: get all unique client conversations
    initialMessages = await prisma.message.findMany({
      include: {
        from: { select: { id: true, name: true, email: true } },
        to: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: "asc" },
    });

    // Get distinct clients who have messaged
    clients = await prisma.user.findMany({
      where: { role: "CLIENT" },
      select: { id: true, name: true, email: true },
      orderBy: { name: "asc" },
    });
  } else {
    const admin = await prisma.user.findFirst({ where: { role: "ADMIN" } });
    if (admin) {
      initialMessages = await prisma.message.findMany({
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

      // Mark incoming messages as read
      await prisma.message.updateMany({
        where: { fromUserId: admin.id, toUserId: session.user.id, readAt: null },
        data: { readAt: new Date() },
      });
    }
  }

  return (
    <MessagesClient
      locale={locale}
      currentUserId={session.user.id}
      isAdmin={isAdmin}
      initialMessages={JSON.parse(JSON.stringify(initialMessages))}
      clients={JSON.parse(JSON.stringify(clients))}
    />
  );
}
