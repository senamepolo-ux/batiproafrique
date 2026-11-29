import { Metadata } from "next";
import { getArticleBySlug, getAllSlugs, getAllArticles } from "@/lib/articles";
import { notFound } from "next/navigation";
import AdSlot from "@/components/AdSlot";
import ArticleCard from "@/components/ArticleCard";
import FournisseurCard from "@/components/FournisseurCard";
import Link from "next/link";
import type { SectionImage } from "@/lib/articles";

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = await getArticleBySlug(params.slug);
  if (!article) return {};

  return {
    // `absolute` retire le suffixe « | BatiPro Afrique » du gabarit global.
    // Google affiche déjà le nom du site au-dessus du titre : le répéter
    // coûtait 18 caractères et faisait tronquer les onze titres.
    title: { absolute: article.seoTitle || article.title },
    description: article.excerpt,
    keywords: article.tags,
    alternates: {
      canonical: `https://batiproafrique.com/articles/${article.slug}/`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      images: [{ url: article.image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
    },
  };
}

function ImmersiveImage({ img }: { img: SectionImage }) {
  return (
    <figure className="my-12 lg:my-16">
      <img
        src={img.url}
        alt={img.alt}
        className="w-full h-auto max-h-[85vh] object-cover"
        loading="lazy"
      />
      {(img.caption || img.credit) && (
        <figcaption className="max-w-[46rem] mx-auto px-5 mt-4">
          {img.caption && (
            <p className="font-heading text-xl text-mocha-deep leading-snug">
              {img.caption}
            </p>
          )}
          {img.credit && (
            <p className="text-sm text-cement-gray mt-1">{img.credit}</p>
          )}
        </figcaption>
      )}
    </figure>
  );
}

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export default async function ArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const article = await getArticleBySlug(params.slug);
  if (!article) notFound();

  const allArticles = getAllArticles();
  const related = allArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  const sectionImages = article.sectionImages || [];
  const fournisseurs = article.fournisseurs || [];

  // Split content at h2 boundaries
  const sections = article.contentHtml.split(/(?=<h2)/);

  // Build render list
  type RenderItem =
    | { type: "html"; html: string }
    | { type: "image"; index: number }
    | { type: "fournisseur"; index: number }
    | { type: "ad" };

  const renderItems: RenderItem[] = [];
  let paragraphCount = 0;
  let adInserted = false;

  for (const section of sections) {
    // Check if an immersive image or a supplier block matches this section's h2
    const h2Match = section.match(/<h2[^>]*>(.*?)<\/h2>/);
    if (h2Match) {
      const h2Text = h2Match[1].replace(/<[^>]*>/g, "").trim();
      const imgIndex = sectionImages.findIndex((img) => img.after === h2Text);
      if (imgIndex !== -1) {
        renderItems.push({ type: "image", index: imgIndex });
      }
      const fIndex = fournisseurs.findIndex((f) => f.after === h2Text);
      if (fIndex !== -1) {
        renderItems.push({ type: "fournisseur", index: fIndex });
      }
    }

    // Count paragraphs to insert ad after 3rd
    const pCount = (section.match(/<\/p>/g) || []).length;
    if (!adInserted && paragraphCount + pCount >= 3) {
      const pTags = section.split("</p>");
      const remaining = 3 - paragraphCount;
      const before = pTags.slice(0, remaining).join("</p>") + "</p>";
      const after = pTags.slice(remaining).join("</p>");
      renderItems.push({ type: "html", html: before });
      renderItems.push({ type: "ad" });
      if (after.trim()) {
        renderItems.push({ type: "html", html: after });
      }
      adInserted = true;
    } else {
      renderItems.push({ type: "html", html: section });
    }
    paragraphCount += pCount;
  }

  return (
    <>
      {/* Schema.org Article */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            image: article.image,
            datePublished: article.date,
            author: { "@type": "Organization", name: "BatiPro Afrique" },
            publisher: {
              "@type": "Organization",
              name: "BatiPro Afrique",
              logo: { "@type": "ImageObject", url: "https://batiproafrique.com/images/logo.png" },
            },
            description: article.excerpt,
          }),
        }}
      />

      {/* Schema.org BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Accueil", item: "https://batiproafrique.com" },
              { "@type": "ListItem", position: 2, name: "Articles", item: "https://batiproafrique.com/#articles" },
              { "@type": "ListItem", position: 3, name: article.title },
            ],
          }),
        }}
      />

      {/* En-tête de l'article : le titre d'abord, la photo ensuite */}
      <header className="pt-32 lg:pt-40 bg-white-cream">
        <div className="max-w-[46rem] mx-auto px-5">
          <nav className="text-sm text-cement-gray" aria-label="Fil d'Ariane">
            <Link href="/" className="hover:text-terracotta">Accueil</Link>
            <span className="mx-2">/</span>
            <Link href="/#articles" className="hover:text-terracotta">{article.category}</Link>
          </nav>
          <h1 className="mt-6 font-heading text-[2.25rem] leading-[1.12] lg:text-5xl text-mocha-deep">
            {article.title}
          </h1>
          <p className="mt-5 text-xl text-mocha-dark leading-relaxed">
            {article.excerpt}
          </p>
          <p className="mt-6 text-sm text-cement-gray">
            {article.dateReleve
              ? `Prix relevés le ${formatDate(article.dateReleve)}`
              : `Publié le ${formatDate(article.date)}`}
            <span className="mx-2">·</span>
            {article.readTime} de lecture
          </p>
        </div>

        <figure className="mt-10 lg:mt-14 max-w-6xl mx-auto">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-auto max-h-[75vh] object-cover lg:rounded-lg"
          />
          {article.imageCredit && (
            <figcaption className="px-5 lg:px-0 mt-3 text-sm text-cement-gray">
              {article.imageCredit}
            </figcaption>
          )}
        </figure>
      </header>

      <div className="h-10 lg:h-14" />

      {/* Article Content with Immersive Images */}
      {renderItems.map((item, i) => {
        if (item.type === "image") {
          return (
            <ImmersiveImage key={`img-${i}`} img={sectionImages[item.index]} />
          );
        }
        if (item.type === "fournisseur") {
          return (
            <div key={`f-${i}`} className="max-w-[46rem] mx-auto px-5">
              <FournisseurCard f={fournisseurs[item.index]} />
            </div>
          );
        }
        if (item.type === "ad") {
          return (
            <div key={`ad-${i}`} className="max-w-[46rem] mx-auto px-5">
              <AdSlot id="ad-in-article" type="in-article" />
            </div>
          );
        }
        return (
          <div key={`html-${i}`} className="max-w-[46rem] mx-auto px-5">
            <div
              className="article-content"
              dangerouslySetInnerHTML={{ __html: item.html || "" }}
            />
          </div>
        );
      })}

      <AdSlot id="ad-post-article" type="in-article" />

      {/* À lire ensuite */}
      {related.length > 0 && (
        <section className="mt-20 bg-mocha-cream py-16 lg:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <h2 className="font-heading text-3xl text-mocha-deep mb-10">
              À lire ensuite
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
              {related.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
