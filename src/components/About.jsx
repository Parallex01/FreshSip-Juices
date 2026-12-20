
const perks = [
  {
    title: "Farm-Sourced",
    description: "Fresh produce selected with care.",
  },
  {
    title: "Made Fresh Daily",
    description: "Prepared when you place your order.",
  },
  {
    title: "Eco-friendly",
    description: "Thoughtful packaging for every sip.",
  },
];

const reviews = [
  {
    quote: "Best mango smoothie in the city!",
    name: "Rohan S.",
  },
  {
    quote: "Refreshing, natural, and super quick delivery.",
    name: "Priya M.",
  },
];

export default function About() {
  return (
    <section id="about">

      <div className="about-banner">

        <div className="about-banner-image" />

        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center text-white">

          <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/75">
            Our promise to you
          </p>

          <h2 className="mt-4 text-4xl font-extrabold leading-tight sm:text-6xl">
            NO SUGAR. NO SYRUPS. JUST REAL FRUIT.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/80">
            We believe the best flavours come from real
            ingredients. That is why we keep things simple,
            fresh and full of goodness.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">

            {perks.map((perk) => (

              <div
                key={perk.title}
                className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm"
              >

                <h3 className="text-sm font-bold">
                  {perk.title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-white/70">
                  {perk.description}
                </p>

              </div>

            ))}

          </div>

        </div>
      </div>

      {/* Customer reviews */}
      <div className="mx-auto max-w-4xl px-4 py-16">

        <div className="text-center">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sip-orange">
            Kind words
          </p>

          <h2 className="mt-2 text-3xl font-extrabold">
            What Our Customers Say
          </h2>

        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">

          {reviews.map((review) => (

            <figure
              key={review.name}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5"
            >

              <div className="text-lg tracking-widest text-sip-orange">
                ★★★★★
              </div>

              <blockquote className="mt-3 text-base font-semibold">
                “{review.quote}”
              </blockquote>

              <figcaption className="mt-4 text-sm text-ink/55">
                — {review.name}
              </figcaption>

            </figure>

          ))}

        </div>

      </div>

    </section>
  );
}
