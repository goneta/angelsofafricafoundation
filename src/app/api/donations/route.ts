import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { sendAdminDonationEmail } from "@/lib/email";

export async function GET() {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const where = session.user.role === "ADMIN" ? {} : { userId: session.user.id };

  const donations = await prisma.donation.findMany({
    where,
    include: {
      user: { select: { id: true, name: true, email: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(donations);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    const {
      type,
      description,
      date,
      // IN_KIND fields
      itemType,
      quantity,
      deliveryMethod,
      collectionAddress,
      deliveryDetails,
      deliveryTime,
      // FINANCIAL fields
      amount,
      paymentMethod,
      mobileNumber,
      reference,
    } = body;

    const donation = await prisma.donation.create({
      data: {
        userId: session.user.id,
        type,
        description,
        date: date ? new Date(date) : null,
        status: "PENDING",
        // IN_KIND
        itemType,
        quantity: quantity ? parseInt(quantity) : null,
        deliveryMethod,
        collectionAddress,
        deliveryDetails,
        deliveryTime,
        // FINANCIAL
        amount: amount ? parseFloat(amount) : null,
        paymentMethod,
        mobileNumber,
        reference,
      },
    });

    // Notify admin
    const user = await prisma.user.findUnique({ where: { id: session.user.id } });
    const admin = await prisma.user.findFirst({ where: { role: "ADMIN" } });
    if (admin) {
      await prisma.notification.create({
        data: {
          userId: admin.id,
          type: "DONATION",
          title: "Nouvelle donation reçue",
          titleEn: "New donation received",
          body: `${user?.name || user?.email} a effectué une donation (${type})`,
          bodyEn: `${user?.name || user?.email} made a donation (${type})`,
        },
      });
      try {
        await sendAdminDonationEmail({ user: user!, donation });
      } catch (e) {
        console.error("Email send failed:", e);
      }
    }

    return NextResponse.json(donation, { status: 201 });
  } catch (error) {
    console.error("Donation create error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
