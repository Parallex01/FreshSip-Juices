import { useState } from "react";
import PourAnimation, { flavors } from "./PourAnimation";

export default function Hero({ onExploreMenu }) {
  const [flavorIndex, setFlavorIndex] = useState(0);
  const [playId, setPlayId] = useState(0);

  const flavor = flavors[flavorIndex];

  const chooseFlavor = (index) => {
    setFlavorIndex(index);
    setPlayId((id) => id + 1); // replay the pour
  };

  return (
    <section id="home" className="relative overflow-hidden">

      <div className="hero-decoration hero-decoration-one" />
      <div className="hero-decoration hero-decoration-two" />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">

        <div className="relative z-10">

          <span className="hero-animate inline-flex rounded-full bg-orange-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-sip-orange-dark">
            Freshness in every sip
          </span>

          <h1 className="hero-animate hero-animate-delay mt-5 max-w-xl text-4xl font-extrabold leading-[1.12] text-ink sm:text-5xl lg:text-6xl">
            Fresh Juice & Smoothies{" "}
            <span className="text-sip-orange">
              Made Daily.
            </span>
          </h1>

          <p className="hero-animate hero-animate-delay-2 mt-5 max-w-md text-base leading-7 text-ink/65">
            Fresh-pressed, farm-fresh fruits, made with care.
            Naturally delicious drinks and bowls to brighten
            your day.
          </p>

          <div className="hero-animate hero-animate-delay-3 mt-7 flex flex-wrap gap-3">

            <button
              onClick={onExploreMenu}
              className="btn-animated rounded-full bg-sip-orange px-7 py-3.5 text-sm font-semibold text-white"
            >
              Order Now
            </button>

            <button
              onClick={onExploreMenu}
              className="btn-animated rounded-full border border-ink/15 bg-white px-7 py-3.5 text-sm font-semibold"
            >
              Explore Menu
            </button>

          </div>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-sip-green">
            <span>✓ Fresh Fruits</span>
            <span>✓ Made to Order</span>
            <span>✓ No Added Sugar</span>
          </div>

        </div>

        <div className="hero-photo-wrap">

          <PourAnimation key={`${flavor.id}-${playId}`} flavor={flavor} />

          {/* Flavour picker */}
          <div className="pour-pills">
            {flavors.map((item, index) => (
              <button
                key={item.id}
                onClick={() => chooseFlavor(index)}
                aria-pressed={index === flavorIndex}
                className="pour-pill"
                style={
                  index === flavorIndex
                    ? { background: item.juice, color: "#fff", borderColor: item.juice }
                    : undefined
                }
              >
                {item.pill}
              </button>
            ))}
          </div>

          <button
            onClick={() => setPlayId((id) => id + 1)}
            className="pour-replay"
          >
            ↻ Replay
          </button>

          <div className="hero-photo-label">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/75">
              Fresh pour · ₹{flavor.price}
            </span>

            <span className="mt-1 block text-xl font-bold text-white">
              {flavor.name}
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}