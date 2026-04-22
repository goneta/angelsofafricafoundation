import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { DashboardClient } from "@/components/features/DashboardClient";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const session = await auth();

  if (!session) redirect(`/${locale}/auth/login`);
  if (session.user.role === "ADMIN") redirect(`/${locale}/admin`);

  const donations = await prisma.donation.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <DashboardClient
      locale={locale}
      user={{ name: session.user.name ?? "", email: session.user.email ?? "" }}
      initialDonations={JSON.parse(JSON.stringify(donations))}
    />
  );
}
