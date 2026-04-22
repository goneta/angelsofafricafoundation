import { NextResponse } from "next/server";

const FAQ: { keywords: string[]; fr: string; en: string }[] = [
  {
    keywords: ["don", "donate", "donation", "donner", "give"],
    fr: "Vous pouvez faire un don financier (Orange Money, Wave, MTN, Moov, Djamo, Stripe, virement bancaire) ou un don en nature (vêtements, fournitures scolaires, jouets, nourriture). Créez un compte pour commencer !",
    en: "You can make a financial donation (Orange Money, Wave, MTN, Moov, Djamo, Stripe, bank transfer) or an in-kind donation (clothing, school supplies, toys, food). Create an account to get started!",
  },
  {
    keywords: ["stripe", "carte", "card", "paiement", "payment", "pay"],
    fr: "Nous acceptons les paiements par carte via Stripe (Visa/Mastercard). Vous pouvez aussi utiliser Orange Money, Wave, MTN, Moov, Djamo ou un virement bancaire.",
    en: "We accept card payments via Stripe (Visa/Mastercard). You can also use Orange Money, Wave, MTN, Moov, Djamo, or bank transfer.",
  },
  {
    keywords: ["mission", "but", "objectif", "goal", "about", "qui", "who"],
    fr: "ONG KIDS aide les enfants défavorisés à accéder à l'éducation, aux soins de santé et à un avenir meilleur. Nous intervenons en soutien scolaire, santé & nutrition, aide familiale et urgences.",
    en: "ONG KIDS helps underprivileged children access education, healthcare, and a better future. We act in educational support, health & nutrition, family assistance, and emergencies.",
  },
  {
    keywords: ["education", "école", "school", "scolaire", "cours", "etude", "study"],
    fr: "Notre programme scolaire offre des cours de rattrapage, des fournitures, des bourses d'études et des bibliothèques communautaires pour aider les enfants à réussir.",
    en: "Our educational program offers tutoring, school supplies, scholarships, and community libraries to help children succeed.",
  },
  {
    keywords: ["santé", "health", "médecin", "doctor", "nutrition", "médical", "medical"],
    fr: "Nous proposons des consultations médicales gratuites, des campagnes de vaccination, un suivi nutritionnel et des repas quotidiens pour les enfants vulnérables.",
    en: "We provide free medical consultations, vaccination campaigns, nutritional monitoring, and daily meals for vulnerable children.",
  },
  {
    keywords: ["contact", "message", "admin", "équipe", "team"],
    fr: "Connectez-vous à votre compte et accédez à la messagerie pour contacter directement notre équipe. Nous répondons dans les 24h.",
    en: "Log in to your account and access the messaging section to contact our team directly. We respond within 24 hours.",
  },
  {
    keywords: ["compte", "account", "inscription", "register", "signup", "créer"],
    fr: "Cliquez sur 'S'inscrire' en haut de la page, entrez votre nom, email et un mot de passe. C'est gratuit et vous donne accès à votre espace donateur.",
    en: "Click 'Register' at the top of the page, enter your name, email and password. It's free and gives you access to your donor account.",
  },
  {
    keywords: ["urgent", "urgence", "emergency", "crise", "crisis"],
    fr: "Notre équipe intervient sous 24h pour les situations d'urgence : enfants abandonnés, malnutrition sévère, catastrophes naturelles. Contactez-nous via la messagerie.",
    en: "Our team responds within 24h for emergency situations: abandoned children, severe malnutrition, natural disasters. Contact us via messaging.",
  },
];

function getResponse(message: string, locale: string): string {
  const lower = message.toLowerCase();
  for (const faq of FAQ) {
    if (faq.keywords.some((k) => lower.includes(k))) {
      return locale === "fr" ? faq.fr : faq.en;
    }
  }
  return locale === "fr"
    ? "Je suis désolé, je ne comprends pas votre question. Pour une aide plus détaillée, veuillez nous contacter via la messagerie ou consulter nos pages 'Nos Actions' et 'Blog'."
    : "I'm sorry, I don't understand your question. For more detailed help, please contact us via messaging or check our 'Our Actions' and 'Blog' pages.";
}

export async function POST(request: Request) {
  const { message, locale = "fr" } = await request.json();

  if (!message?.trim()) {
    return NextResponse.json({ error: "Message required" }, { status: 400 });
  }

  const reply = getResponse(message, locale);
  return NextResponse.json({ reply });
}
