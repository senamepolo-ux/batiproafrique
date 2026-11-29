import Link from "next/link";
import type { ArticleMeta } from "@/lib/articles";

export default function ArticleCard({ article }: { article: ArticleMeta }) {
  return (
    <Link href={`/articles/${article.slug}/`} className="block group">
      <article>
        <div className="aspect-[3/2] overflow-hidden rounded-lg bg-concrete-light">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-90"
            loading="lazy"
          />
        </div>

        <p className="mt-5 text-sm font-semibold text-terracotta">
          {article.category}
        </p>
        <h3 className="mt-2 font-heading text-2xl text-mocha-deep leading-snug group-hover:text-mocha-dark">
          {article.title}
        </h3>
        <p className="mt-3 text-mocha-dark leading-relaxed line-clamp-2">
          {article.excerpt}
        </p>
        <p className="mt-3 text-sm text-cement-gray">
          {article.readTime} de lecture
        </p>
      </article>
    </Link>
  );
}
