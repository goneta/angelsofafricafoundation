import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, ArrowLeft, Archive } from "lucide-react";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const fr = locale === "fr";

  const post = await prisma.blogPost.findUnique({
    where: { slug, published: true },
    include: { author: { select: { name: true } } },
  });

  if (!post) notFound();

  const title = fr ? post.title : (post.titleEn ?? post.title);
  const content = fr ? post.content : (post.contentEn ?? post.content);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Link
          href={`/${locale}/blog`}
          className="inline-flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 hover:underline mb-8"
        >
          <ArrowLeft size={16} />
          {fr ? "Retour au blog" : "Back to blog"}
        </Link>

        {post.archivedAt && (
          <div className="mb-6 flex items-center gap-2 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 text-yellow-800 dark:text-yellow-300 rounded-xl px-4 py-3 text-sm">
            <Archive size={16} />
            {fr ? "Cet article est archivé." : "This article is archived."}
          </div>
        )}

        {post.coverImage && (
          <div className="rounded-2xl overflow-hidden mb-8 h-64">
            <img src={post.coverImage} alt={title} className="w-full h-full object-cover" />
          </div>
        )}

        <article className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-8">
          <div className="flex items-center gap-3 text-sm text-gray-400 dark:text-gray-500 mb-4">
            <Calendar size={14} />
            {post.publishedAt
              ? new Date(post.publishedAt).toLocaleDateString(fr ? "fr-FR" : "en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : ""}
            {post.author?.name && (
              <span>• {post.author.name}</span>
            )}
          </div>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">{title}</h1>

          <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
            {content}
          </div>
        </article>
      </div>
    </div>
  );
}
