
import { combos } from "../data/products";

export default function Combos({ onAdd }) {
  return (
    <section id="combos" className="bg-orange-50 py-16">

      <div className="mx-auto max-w-6xl px-4">

        <div className="text-center">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sip-orange">
            More goodness for less
          </p>

          <h2 className="mt-2 text-3xl font-extrabold text-ink">
            Combo Deals
          </h2>

          <p className="mt-2 text-sm text-ink/55">
            Mix, match and save more.
          </p>

        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-3">

          {combos.map((combo) => (

            <article
              key={combo.id}
              className="combo-card overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-orange-100"
            >

              <img
                src={combo.image}
                alt={combo.name}
                loading="lazy"
                className="h-44 w-full object-cover"
              />

              <div className="p-5">

                <h3 className="text-lg font-bold">
                  {combo.name}
                </h3>

                <p className="mt-1 min-h-10 text-sm text-ink/55">
                  {combo.items}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3">

                  <div>
                    <span className="text-xl font-extrabold">
                      ₹{combo.price}
                    </span>

                    <span className="ml-2 text-sm text-ink/40 line-through">
                      ₹{combo.oldPrice}
                    </span>
                  </div>

                  <button onClick={() => onAdd(combo)}
                     className="rounded-full bg-sip-orange px-4 py-2 text-xs font-bold text-white transition hover:bg-sip-orange-dark"
                  > 
  Add to Cart
</button>

                </div>

              </div>

            </article>

          ))}

        </div>

      </div>
    </section>
  );
}
