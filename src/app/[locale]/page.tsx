import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  BookOpen,
  Stethoscope,
  Users,
  AlertCircle,
  ChevronRight,
  Star,
  HandHeart,
  Wallet,
} from "lucide-react";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const fr = locale === "fr";

  return (
    <div className="flex flex-col">
      <section className="relative bg-gradient-to-br from-emerald-900 via-green-800 to-teal-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="bg-emerald-500/30 text-emerald-200 text-sm font-medium px-3 py-1 rounded-full">
                {fr ? "ONG pour enfants défavorisés" : "NGO for underprivileged children"}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              {fr
                ? "Ensemble, changeons la vie des enfants"
                : "Together, let's change children's lives"}
            </h1>
            <p className="text-xl text-emerald-100 mb-8 max-w-2xl">
              {fr
                ? "ONG KIDS aide les enfants défavorisés à accéder à l'éducation, à la santé et à un avenir meilleur"
                : "ONG KIDS helps underprivileged children access education, healthcare and a better future"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={`/${locale}/auth/register`}
                className="bg-white text-emerald-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-colors flex items-center gap-2 justify-center"
              >
                <Heart size={20} className="fill-emerald-600 text-emerald-600" />
                {fr ? "Faire un don" : "Make a Donation"}
              </Link>
              <Link
                href={`/${locale}/services`}
                className="border-2 border-white/50 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors flex items-center gap-2 justify-center"
              >
                {fr ? "En savoir plus" : "Learn More"}
                <ChevronRight size={20} />
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute right-24 bottom-0 w-64 h-64 bg-teal-500/10 rounded-full translate-y-1/2" />
      </section>

      <section className="bg-emerald-600 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { label: fr ? "Enfants aidés" : "Children Helped", value: "2,500+" },
              { label: fr ? "Familles soutenues" : "Families Supported", value: "800+" },
              { label: fr ? "Écoles partenaires" : "Partner Schools", value: "45+" },
              { label: fr ? "Années d'action" : "Years of Action", value: "8+" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold">{stat.value}</div>
                <div className="text-emerald-200 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {fr ? "Nos Actions" : "Our Actions"}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {fr
                ? "Quatre domaines d'intervention pour un impact durable sur la vie des enfants"
                : "Four areas of intervention for lasting impact on children's lives"}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <BookOpen size={28} />,
                color: "emerald",
                image: "/services/education.svg",
                title: fr ? "Soutien scolaire" : "Educational Support",
                desc: fr
                  ? "Cours de rattrapage, fournitures et bourses d'études"
                  : "Tutoring, school supplies and scholarships",
              },
              {
                icon: <Stethoscope size={28} />,
                color: "blue",
                image: "/services/health.svg",
                title: fr ? "Santé & Nutrition" : "Health & Nutrition",
                desc: fr
                  ? "Soins médicaux, vaccinations et programmes alimentaires"
                  : "Medical care, vaccinations and food programs",
              },
              {
                icon: <Users size={28} />,
                color: "purple",
                image: "/services/family.svg",
                title: fr ? "Soutien familial" : "Family Support",
                desc: fr
                  ? "Accompagnement des familles en difficulté"
                  : "Supporting families in difficulty",
              },
              {
                icon: <AlertCircle size={28} />,
                color: "orange",
                image: "/services/emergency.svg",
                title: fr ? "Aide d'urgence" : "Emergency Aid",
                desc: fr
                  ? "Intervention rapide pour les enfants en crise"
                  : "Rapid intervention for children in crisis",
              },
            ].map((action) => (
              <div
                key={action.title}
                className="overflow-hidden bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
              >
                <div className="relative h-48 border-b border-gray-100 dark:border-gray-700 bg-gray-100 dark:bg-gray-850">
                  <Image
                    src={action.image}
                    alt={action.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className={`w-14 h-14 bg-${action.color}-100 dark:bg-${action.color}-900/30 rounded-xl flex items-center justify-center mb-4`}>
                    <span className={`text-${action.color}-600 dark:text-${action.color}-400`}>
                      {action.icon}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {action.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {action.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href={`/${locale}/services`}
              className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
            >
              {fr ? "Voir toutes nos actions" : "View all our actions"}
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {fr ? "Comment nous aider" : "How to Help"}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {fr
                ? "Deux façons de contribuer à notre mission"
                : "Two ways to contribute to our mission"}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-8 text-white">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                <Wallet size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3">
                {fr ? "Don financier" : "Financial Donation"}
              </h3>
              <p className="text-emerald-100 mb-6">
                {fr
                  ? "Faites un don en argent via votre méthode de paiement préférée. Chaque contribution compte !"
                  : "Make a monetary donation via your preferred payment method. Every contribution counts!"}
              </p>
              <ul className="space-y-2 text-sm text-emerald-100 mb-6">
                {["Orange Money", "Wave", "MTN Mobile Money", "Moov", "Djamo", fr ? "Virement bancaire" : "Bank Transfer", "Stripe"].map((m) => (
                  <li key={m} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    {m}
                  </li>
                ))}
              </ul>
              <Link
                href={`/${locale}/auth/register`}
                className="bg-white text-emerald-700 px-6 py-3 rounded-xl font-semibold hover:bg-emerald-50 transition-colors inline-flex items-center gap-2"
              >
                {fr ? "Faire un don financier" : "Make a Financial Donation"}
                <ChevronRight size={18} />
              </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center mb-6">
                <HandHeart size={28} className="text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                {fr ? "Don en nature" : "In-Kind Donation"}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {fr
                  ? "Donnez des articles dont les enfants ont besoin : vêtements, fournitures scolaires, jouets, nourriture..."
                  : "Donate items children need: clothing, school supplies, toys, food..."}
              </p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
                {(fr
                  ? ["Vêtements et chaussures", "Fournitures scolaires", "Jouets et livres", "Nourriture et médicaments", "Matériel éducatif"]
                  : ["Clothing and shoes", "School supplies", "Toys and books", "Food and medicine", "Educational materials"]
                ).map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <ChevronRight size={14} className="text-amber-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={`/${locale}/auth/register`}
                className="border-2 border-amber-500 text-amber-600 dark:text-amber-400 px-6 py-3 rounded-xl font-semibold hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors inline-flex items-center gap-2"
              >
                {fr ? "Faire un don en nature" : "Make an In-Kind Donation"}
                <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {fr ? "Témoignages" : "Testimonials"}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {(fr
              ? [
                  { name: "Marie K.", text: "Grâce à ONG KIDS, mon fils a pu continuer ses études. Merci du fond du cœur !", role: "Mère de famille" },
                  { name: "Jean-Pierre D.", text: "J'ai fait mon premier don et l'équipe m'a tenu informé de l'impact. Très transparents !", role: "Donateur" },
                  { name: "Amina S.", text: "Le programme de soutien scolaire a complètement transformé la vie de ma fille.", role: "Bénéficiaire" },
                ]
              : [
                  { name: "Marie K.", text: "Thanks to ONG KIDS, my son was able to continue his studies. Thank you from the bottom of my heart!", role: "Mother" },
                  { name: "Jean-Pierre D.", text: "I made my first donation and the team kept me informed of the impact. Very transparent!", role: "Donor" },
                  { name: "Amina S.", text: "The educational support program completely transformed my daughter's life.", role: "Beneficiary" },
                ]
            ).map((t) => (
              <div key={t.name} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-400 italic mb-4">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{t.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-emerald-600 dark:bg-emerald-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            {fr
              ? "Rejoignez notre communauté de donateurs"
              : "Join our donor community"}
          </h2>
          <p className="text-emerald-100 text-lg mb-8 max-w-xl mx-auto">
            {fr
              ? "Créez un compte gratuit et faites votre premier don pour aider les enfants qui en ont besoin."
              : "Create a free account and make your first donation to help children in need."}
          </p>
          <Link
            href={`/${locale}/auth/register`}
            className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-colors inline-flex items-center gap-2"
          >
            {fr ? "Créer un compte gratuit" : "Create a Free Account"}
            <ChevronRight size={20} />
          </Link>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-white font-bold text-xl mb-3 flex items-center gap-2">
                <Heart size={20} className="fill-emerald-500 text-emerald-500" />
                ONG KIDS
              </div>
              <p className="text-sm leading-relaxed">
                {fr
                  ? "Ensemble pour les enfants défavorisés. Votre soutien change des vies."
                  : "Together for underprivileged children. Your support changes lives."}
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">
                {fr ? "Actions" : "Actions"}
              </h4>
              <ul className="space-y-2 text-sm">
                <li><Link href={`/${locale}/services`} className="hover:text-white transition-colors">{fr ? "Soutien scolaire" : "Educational Support"}</Link></li>
                <li><Link href={`/${locale}/services`} className="hover:text-white transition-colors">{fr ? "Santé & Nutrition" : "Health & Nutrition"}</Link></li>
                <li><Link href={`/${locale}/blog`} className="hover:text-white transition-colors">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">
                {fr ? "Compte" : "Account"}
              </h4>
              <ul className="space-y-2 text-sm">
                <li><Link href={`/${locale}/auth/login`} className="hover:text-white transition-colors">{fr ? "Connexion" : "Login"}</Link></li>
                <li><Link href={`/${locale}/auth/register`} className="hover:text-white transition-colors">{fr ? "S'inscrire" : "Register"}</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-sm">
            © 2026 ONG KIDS. {fr ? "Tous droits réservés." : "All rights reserved."}
          </div>
        </div>
      </footer>
    </div>
  );
}
