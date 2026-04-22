import type { Metadata } from "next";
import "../globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SessionProvider } from "@/components/providers/SessionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Toaster } from "@/components/ui/Toaster";
import { ChatBot } from "@/components/features/ChatBot";

export const metadata: Metadata = {
  title: "ONG KIDS - Aider les enfants defavorises",
  description:
    "ONG KIDS aide les enfants defavorises a acceder a l'education, la sante et un avenir meilleur grace a vos dons.",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <SessionProvider>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
        <NextIntlClientProvider messages={messages} locale={locale}>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <ChatBot />
          <Toaster />
        </NextIntlClientProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
