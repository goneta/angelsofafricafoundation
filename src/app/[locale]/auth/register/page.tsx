"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLocale } from "next-intl";
import { Eye, EyeOff, Heart } from "lucide-react";

export default function RegisterPage() {
  const locale = useLocale();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const labels = locale === "fr"
    ? {
        title: "Créer un compte",
        subtitle: "Rejoignez la communauté ONG KIDS",
        name: "Nom complet",
        email: "Adresse email",
        password: "Mot de passe",
        confirm: "Confirmer le mot de passe",
        submit: "Créer mon compte",
        hasAccount: "Déjà un compte ?",
        login: "Se connecter",
        mismatch: "Les mots de passe ne correspondent pas",
        exists: "Cet email est déjà utilisé",
        short: "Le mot de passe doit contenir au moins 8 caractères",
      }
    : {
        title: "Create Account",
        subtitle: "Join the ONG KIDS community",
        name: "Full name",
        email: "Email address",
        password: "Password",
        confirm: "Confirm password",
        submit: "Create Account",
        hasAccount: "Already have an account?",
        login: "Login",
        mismatch: "Passwords do not match",
        exists: "This email is already in use",
        short: "Password must be at least 8 characters",
      };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError(labels.mismatch);
      return;
    }
    if (form.password.length < 8) {
      setError(labels.short);
      return;
    }

    setLoading(true);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error === "EMAIL_EXISTS" ? labels.exists : data.error || "Error");
    } else {
      router.push(`/${locale}/auth/login?registered=1`);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50 dark:bg-gray-950 py-12 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-3">
              <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
                <Heart size={28} className="fill-emerald-500 text-emerald-500" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{labels.title}</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">{labels.subtitle}</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{labels.name}</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{labels.email}</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{labels.password}</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 pr-12"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{labels.confirm}</label>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-50"
            >
              {loading ? "..." : labels.submit}
            </button>
          </form>

          <p className="text-center mt-6 text-sm text-gray-500 dark:text-gray-400">
            {labels.hasAccount}{" "}
            <Link href={`/${locale}/auth/login`} className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline">
              {labels.login}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
