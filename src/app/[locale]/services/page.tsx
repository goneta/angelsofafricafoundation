import Link from "next/link";
import {
  BookOpen,
  Stethoscope,
  Users,
  AlertCircle,
  CheckCircle,
  ChevronRight,
  Heart,
  Wallet,
  HandHeart,
  Package,
} from "lucide-react";

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const fr = locale === "fr";

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-gradient-to-br from-emerald-900 to-teal-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            {fr ? "Nos Actions" : "Our Actions"}
          </h1>
          <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
            {fr
              ? "Nous agissons sur quatre fronts pour améliorer la vie des enfants défavorisés"
              : "We act on four fronts to improve the lives of underprivileged children"}
          </p>
        </div>
      </section>

      {/* Education */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center mb-6">
                <BookOpen className="text-emerald-600 dark:text-emerald-400" size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {fr ? "Soutien Scolaire" : "Educational Support"}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">
                {fr
                  ? "Nous croyons que l'éducation est la clé d'un avenir meilleur. Nos programmes de soutien scolaire aident les enfants à rester à l'école et à réussir."
                  : "We believe education is the key to a better future. Our tutoring programs help children stay in school and succeed."}
              </p>
              <ul className="space-y-3 mb-8">
                {(fr
                  ? ["Cours de rattrapage après l'école", "Distribution de fournitures scolaires", "Bourses d'études pour les plus méritants", "Bibliothèques communautaires", "Formation des enseignants"]
                  : ["After-school tutoring", "Distribution of school supplies", "Scholarships for the most deserving", "Community libraries", "Teacher training"]
                ).map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <CheckCircle size={18} className="text-emerald-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={`/${locale}/auth/register`}
                className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors inline-flex items-center gap-2"
              >
                {fr ? "Soutenir ce programme" : "Support this program"}
                <ChevronRight size={18} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {(fr
                ? [
                    { title: "Cours de soutien", desc: "Après l'école et le weekend" },
                    { title: "Fournitures", desc: "Cahiers, stylos, uniformes" },
                    { title: "Bourses", desc: "Pour lycée et université" },
                    { title: "Bibliothèques", desc: "Dans les quartiers défavorisés" },
                  ]
                : [
                    { title: "Tutoring", desc: "After school and weekends" },
                    { title: "Supplies", desc: "Notebooks, pens, uniforms" },
                    { title: "Scholarships", desc: "For high school and university" },
                    { title: "Libraries", desc: "In underprivileged areas" },
                  ]
              ).map((item) => (
                <div key={item.title} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-gray-100 dark:border-gray-800" />

      {/* Health */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">
                {fr ? "Nos interventions santé" : "Our health interventions"}
              </h3>
              <ul className="space-y-3">
                {(fr
                  ? ["Consultations médicales gratuites", "Campagnes de vaccination", "Dépistage nutritionnel", "Distribution de médicaments essentiels", "Suivi de croissance des enfants", "Sensibilisation à l'hygiène"]
                  : ["Free medical consultations", "Vaccination campaigns", "Nutritional screening", "Essential medicine distribution", "Child growth monitoring", "Hygiene awareness"]
                ).map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Heart size={16} className="flex-shrink-0 opacity-80 fill-white" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-6">
                <Stethoscope className="text-blue-600 dark:text-blue-400" size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {fr ? "Santé & Nutrition" : "Health & Nutrition"}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">
                {fr
                  ? "Un enfant en bonne santé apprend mieux. Nos programmes assurent l'accès aux soins et une alimentation équilibrée pour les enfants vulnérables."
                  : "A healthy child learns better. Our programs ensure access to care and balanced nutrition for vulnerable children."}
              </p>
              <ul className="space-y-3 mb-8">
                {(fr
                  ? ["Cliniques mobiles dans les quartiers", "Repas chauds quotidiens", "Suivi médical régulier", "Lutte contre la malnutrition"]
                  : ["Mobile clinics in neighborhoods", "Daily hot meals", "Regular medical monitoring", "Fight against malnutrition"]
                ).map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <CheckCircle size={18} className="text-blue-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={`/${locale}/auth/register`}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
              >
                {fr ? "Soutenir ce programme" : "Support this program"}
                <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-gray-100 dark:border-gray-800" />

      {/* Family Support */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mb-6">
                <Users className="text-purple-600 dark:text-purple-400" size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {fr ? "Soutien Familial" : "Family Support"}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">
                {fr
                  ? "Aider les familles à surmonter leurs difficultés pour offrir un environnement stable et sécurisant aux enfants."
                  : "Helping families overcome difficulties to provide a stable and secure environment for children."}
              </p>
              <ul className="space-y-3 mb-8">
                {(fr
                  ? ["Aide alimentaire d'urgence", "Conseil et accompagnement familial", "Formation professionnelle des parents", "Aide au logement", "Soutien psychologique"]
                  : ["Emergency food assistance", "Family counseling and support", "Professional training for parents", "Housing assistance", "Psychological support"]
                ).map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <CheckCircle size={18} className="text-purple-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={`/${locale}/auth/register`}
                className="bg-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-purple-700 transition-colors inline-flex items-center gap-2"
              >
                {fr ? "Soutenir ce programme" : "Support this program"}
                <ChevronRight size={18} />
              </Link>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
              <Package size={40} className="mb-4 opacity-80" />
              <h3 className="text-xl font-bold mb-4">
                {fr ? "Dons en nature acceptés" : "In-kind donations accepted"}
              </h3>
              <ul className="space-y-2 text-purple-100">
                {(fr
                  ? ["Vêtements pour enfants", "Chaussures", "Jouets et jeux éducatifs", "Fournitures scolaires", "Produits d'hygiène", "Nourriture non périssable", "Médicaments (selon liste)"]
                  : ["Children's clothing", "Shoes", "Toys and educational games", "School supplies", "Hygiene products", "Non-perishable food", "Medicine (per list)"]
                ).map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-gray-100 dark:border-gray-800" />

      {/* Emergency Aid */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-8 text-white">
              <AlertCircle size={40} className="mb-4 opacity-80" />
              <h3 className="text-xl font-bold mb-4">
                {fr ? "Situations d'urgence" : "Emergency situations"}
              </h3>
              <ul className="space-y-2 text-orange-100">
                {(fr
                  ? ["Enfants abandonnés ou orphelins", "Situations de malnutrition sévère", "Catastrophes naturelles", "Violence familiale", "Enfants en rue", "Crises humanitaires"]
                  : ["Abandoned or orphaned children", "Severe malnutrition situations", "Natural disasters", "Family violence", "Street children", "Humanitarian crises"]
                ).map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-2xl flex items-center justify-center mb-6">
                <AlertCircle className="text-orange-600 dark:text-orange-400" size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {fr ? "Aide d'Urgence" : "Emergency Aid"}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">
                {fr
                  ? "Face à des situations critiques, notre équipe intervient rapidement pour protéger et secourir les enfants en danger."
                  : "Facing critical situations, our team intervenes quickly to protect and rescue children in danger."}
              </p>
              <ul className="space-y-3 mb-8">
                {(fr
                  ? ["Intervention sous 24h", "Hébergement d'urgence", "Suivi social et psychologique", "Réinsertion familiale ou scolaire"]
                  : ["Intervention within 24h", "Emergency shelter", "Social and psychological support", "Family or school reintegration"]
                ).map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <CheckCircle size={18} className="text-orange-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={`/${locale}/auth/register`}
                className="bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-700 transition-colors inline-flex items-center gap-2"
              >
                {fr ? "Soutenir ce programme" : "Support this program"}
                <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Donation methods */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            {fr ? "Méthodes de don acceptées" : "Accepted Donation Methods"}
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {["Stripe (Visa/Mastercard)", "Orange Money", "Wave", "MTN Mobile Money", "Moov Money", "Djamo", fr ? "Virement bancaire" : "Bank Transfer"].map((method) => (
              <span
                key={method}
                className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700 px-4 py-2 rounded-full text-sm font-medium"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            {fr ? "Prêt à faire la différence ?" : "Ready to make a difference?"}
          </h2>
          <p className="text-emerald-100 text-lg mb-8 max-w-xl mx-auto">
            {fr
              ? "Créez un compte et faites votre premier don pour aider les enfants qui en ont besoin."
              : "Create an account and make your first donation to help children in need."}
          </p>
          <Link
            href={`/${locale}/auth/register`}
            className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-colors inline-flex items-center gap-2"
          >
            {fr ? "Faire un don maintenant" : "Donate Now"}
            <ChevronRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
