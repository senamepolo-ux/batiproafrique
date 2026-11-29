import Hero from "@/components/Hero";
import ArticleCard from "@/components/ArticleCard";
import AboutSection from "@/components/AboutSection";
import NewsletterSection from "@/components/NewsletterSection";
import { getAllArticles } from "@/lib/articles";

export default function HomePage() {
  const articles = getAllArticles();

  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Articles Section */}
      <section id="articles" className="py-20 lg:py-28 bg-white-cream">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <h2 className="font-heading text-3xl lg:text-5xl text-mocha-deep">
            Nos guides
          </h2>
          <p className="mt-4 text-lg text-mocha-dark max-w-2xl leading-relaxed">
            Des guides complets et des analyses détaillées pour vous accompagner
            dans votre projet de construction.
          </p>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <AboutSection />

      {/* Newsletter Section */}
      <NewsletterSection />
    </>
  );
}
