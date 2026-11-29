export default function AboutSection() {
  return (
    <section className="py-20 lg:py-28 bg-mocha-cream">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="font-heading text-3xl lg:text-4xl text-mocha-deep mb-6">
              Comprendre la construction au Sénégal, simplement
            </h2>
            <p className="text-lg text-mocha-dark leading-relaxed mb-4">
              BatiPro Afrique est un guide gratuit dédié à tous ceux qui veulent
              construire au Sénégal et en Afrique francophone. On rassemble les
              informations utiles pour vous aider à y voir plus clair, même si
              vous n&apos;y connaissez rien en construction.
            </p>
            <p className="text-lg text-mocha-dark leading-relaxed">
              Notre mission : vous aider à comprendre les prix, les matériaux,
              les démarches administratives et les bonnes pratiques pour réussir
              votre projet de construction sans mauvaises surprises. Partagez nos
              articles à ceux qui en ont besoin.
            </p>
          </div>

          <figure>
            <img
              src="/images/articles/maison-laterite.jpg"
              alt="Maison aux murs de latérite rouge entourée de végétation"
              className="w-full h-[320px] lg:h-[420px] object-cover rounded-lg"
              loading="lazy"
            />
            <figcaption className="mt-3 text-sm text-cement-gray">
              © Leo Espinosa · Jorge Bolio Arquitectura
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
