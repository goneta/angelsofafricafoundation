"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useTranslations, useLocale } from "next-intl";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Sun,
  Moon,
  Globe,
  Menu,
  X,
  Bell,
  MessageSquare,
  LogOut,
  Heart,
} from "lucide-react";
import { NotificationBell } from "@/components/features/NotificationBell";

export function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const { theme, setTheme } = useTheme();
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const otherLocale = locale === "fr" ? "en" : "fr";
  const switchLocalePath = pathname.replace(`/${locale}`, `/${otherLocale}`);

  const isAdmin = session?.user?.role === "ADMIN";

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2 font-bold text-xl text-emerald-600 dark:text-emerald-400"
          >
            <Heart size={22} className="fill-emerald-500 text-emerald-500" />
            ONG KIDS
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href={`/${locale}`}
              className="text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
            >
              {t("home")}
            </Link>
            <Link
              href={`/${locale}/services`}
              className="text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
            >
              {t("services")}
            </Link>
            <Link
              href={`/${locale}/blog`}
              className="text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
            >
              {t("blog")}
            </Link>

            {session ? (
              <>
                {isAdmin ? (
                  <Link
                    href={`/${locale}/admin`}
                    className="text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
                  >
                    {t("admin")}
                  </Link>
                ) : (
                  <Link
                    href={`/${locale}/dashboard`}
                    className="text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
                  >
                    {t("dashboard")}
                  </Link>
                )}
                <Link
                  href={`/${locale}/messages`}
                  className="text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400"
                >
                  <MessageSquare size={20} />
                </Link>
                <NotificationBell locale={locale} />
                <button
                  onClick={() => signOut({ callbackUrl: `/${locale}` })}
                  className="text-gray-700 dark:text-gray-300 hover:text-red-500 transition-colors"
                >
                  <LogOut size={20} />
                </button>
              </>
            ) : (
              <>
                <Link
                  href={`/${locale}/auth/login`}
                  className="text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
                >
                  {t("login")}
                </Link>
                <Link
                  href={`/${locale}/auth/register`}
                  className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors font-medium"
                >
                  {t("register")}
                </Link>
              </>
            )}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* Language toggle */}
            <Link
              href={switchLocalePath}
              className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              <Globe size={16} />
              <span className="uppercase font-medium">{otherLocale}</span>
            </Link>

            {/* Theme toggle */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 text-gray-600 dark:text-gray-400"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-3 border-t border-gray-200 dark:border-gray-700 pt-3">
            <Link href={`/${locale}`} className="text-gray-700 dark:text-gray-300 font-medium">{t("home")}</Link>
            <Link href={`/${locale}/services`} className="text-gray-700 dark:text-gray-300 font-medium">{t("services")}</Link>
            <Link href={`/${locale}/blog`} className="text-gray-700 dark:text-gray-300 font-medium">{t("blog")}</Link>
            {session ? (
              <>
                <Link href={`/${locale}/${isAdmin ? "admin" : "dashboard"}`} className="text-gray-700 dark:text-gray-300 font-medium">
                  {isAdmin ? t("admin") : t("dashboard")}
                </Link>
                <Link href={`/${locale}/messages`} className="text-gray-700 dark:text-gray-300 font-medium">{t("messages")}</Link>
                <button onClick={() => signOut({ callbackUrl: `/${locale}` })} className="text-left text-red-500 font-medium">
                  {t("logout")}
                </button>
              </>
            ) : (
              <>
                <Link href={`/${locale}/auth/login`} className="text-gray-700 dark:text-gray-300 font-medium">{t("login")}</Link>
                <Link href={`/${locale}/auth/register`} className="text-emerald-600 font-medium">{t("register")}</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
