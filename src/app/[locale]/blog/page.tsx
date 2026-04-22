import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Calendar, Archive, ChevronRight, BookOpen } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  titleEn: string | null;
  excerpt: string | null;
  excerptEn: string | null;
  content: string;
  contentEn: string | null;
  slug: string;
  publishedAt: Date | null;
  expiresAt: Date | null;
  archivedAt: Date | null;
  coverImage: string | null;
}

async function getPosts(): Promise<{ active: BlogPost[]; archived: BlogPost[] }> {
  const now = new Date();

  await prisma.blogPost.updateMany({
    where: {
      published: true,
      expiresAt: { lt: now },
      archivedAt: null,
    },
    data: { archivedAt: now },
  });

  const active: BlogPost[] = await prisma.blogPost.findMany({
    where: { published: true, archivedAt: null },
    orderBy: { publishedAt: "desc" },
  });

  const archived: BlogPost[] = await prisma.blogPost.findMany({
    where: { published: true, archivedAt: { not: null } },
    orderBy: { archivedAt: "desc" },
    take: 10,
  });

  return { active, archived };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const fr = locale === "fr";
  const { active, archived } = await getPosts();

  const getTitle = (post: BlogPost) =>
    fr ? post.title : (post.titleEn ?? post.title);
  const getExcerpt = (post: BlogPost) =>
    fr ? post.excerpt : (post.excerptEn ?? post.excerpt);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <section className="bg-gradient-to-br from-emerald-900 to-teal-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            {fr ? "Blog & Actualites" : "Blog & News"}
          </h1>
          <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
            {fr
              ? "Actualites, evenements et histoires inspirantes de l'ONG KIDS"
              : "News, events and inspiring stories from ONG KIDS"}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <section>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-2">
            <BookOpen size={24} className="text-emerald-600 dark:text-emerald-400" />
            {fr ? "Articles recents" : "Recent Articles"}
          </h2>

          {active.length === 0 ? (
            <div className="text-center py-16 text-gray-400 dark:text-gray-500">
              <BookOpen size={48} className="mx-auto mb-4 opacity-40" />
              <p className="text-lg">{fr ? "Aucun article disponible" : "No articles available"}</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {active.map((post: BlogPost) => (
                <article
                  key={post.id}
                  className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                >
                  {post.coverImage && (
                    <div className="h-48 bg-gradient-to-br from-emerald-400 to-teal-500 overflow-hidden">
                      <img
                        src={post.coverImage}
                        alt={getTitle(post) ?? ""}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  {!post.coverImage && (
                    <div className="h-32 bg-gradient-to-br from-emerald-500 to-teal-600" />
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500 mb-3">
                      <Calendar size={13} />
                      {post.publishedAt
                        ? new Date(post.publishedAt).toLocaleDateString(fr ? "fr-FR" : "en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : ""}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                      {getTitle(post)}
                    </h3>
                    {getExcerpt(post) && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                        {getExcerpt(post)}
                      </p>
                    )}
                    <Link
                      href={`/${locale}/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      {fr ? "Lire la suite" : "Read more"}
                      <ChevronRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {archived.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <Archive size={24} className="text-gray-500 dark:text-gray-400" />
              {fr ? "Archives" : "Archives"}
            </h2>
            <div className="space-y-3">
              {archived.map((post: BlogPost) => (
                <div
                  key={post.id}
                  className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 p-4 flex items-center justify-between gap-4 opacity-70"
                >
                  <div>
                    <h3 className="font-medium text-gray-700 dark:text-gray-300 text-sm">
                      {getTitle(post)}
                    </h3>
                    <span className="text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1 mt-1">
                      <Archive size={11} />
                      {fr ? "Archive le " : "Archived "}
                      {post.archivedAt
                        ? new Date(post.archivedAt).toLocaleDateString(fr ? "fr-FR" : "en-US")
                        : ""}
                    </span>
                  </div>
                  <Link
                    href={`/${locale}/blog/${post.slug}`}
                    className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline shrink-0"
                  >
                    {fr ? "Lire" : "Read"}
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
