import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminClient } from "@/components/features/AdminClient";

export default async function AdminPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const session = await auth();

  if (!session || !session.user) redirect(`/${locale}/auth/login`);
  if (session.user.role !== "ADMIN") redirect(`/${locale}`);

  const [donations, donors, blogPosts] = await Promise.all([
    prisma.donation.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.user.findMany({
      where: { role: "CLIENT" },
      include: {
        donations: true,
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.blogPost.findMany({
      orderBy: { createdAt: "desc" },
      include: { author: { select: { name: true } } },
    }),
  ]);

  // Calculate tier for each donor based on total financial donations
  const donorsWithTier = donors.map((donor: (typeof donors)[number]) => {
    const total = donor.donations
      .filter((d: { type: string; status: string; amount: number | null }) => d.type === "FINANCIAL" && d.status === "CONFIRMED" && d.amount)
      .reduce((sum: number, d: { amount: number | null }) => sum + (d.amount ?? 0), 0);
    const tier =
      total >= 500000 ? "GOLD" : total >= 100000 ? "SILVER" : "BRONZE";
    return {
      ...donor,
      totalDonated: total,
      tier,
      donations: undefined,
    };
  });

  return (
    <AdminClient
      locale={locale}
      initialDonations={JSON.parse(JSON.stringify(donations))}
      donors={JSON.parse(JSON.stringify(donorsWithTier))}
      initialBlogPosts={JSON.parse(JSON.stringify(blogPosts))}
    />
  );
}
