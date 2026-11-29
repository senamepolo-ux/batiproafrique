export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-mocha-deep">
      <img
        src="/images/articles/kere-logement-medecins-leo.jfif"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-40 pb-20 lg:pt-48 lg:pb-28">
        <h1 className="font-heading text-[2.6rem] leading-[1.08] sm:text-6xl lg:text-7xl text-white-cream max-w-4xl">
          Construire en Afrique, autrement
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-mocha-cream max-w-2xl leading-relaxed">
          Prix actualisés, guides pratiques et conseils pour réussir
          votre projet de construction au Sénégal et en Afrique francophone.
        </p>

        <a
          href="#articles"
          className="mt-10 inline-block bg-terracotta hover:bg-mocha-dark text-white-cream px-7 py-4 rounded-md text-base font-semibold transition-colors"
        >
          Découvrir nos guides
        </a>
      </div>

      <p className="absolute bottom-3 right-5 text-xs text-mocha-light">
        Logement des médecins de Léo, Burkina Faso · © Kéré Architecture
      </p>
    </section>
  );
}
