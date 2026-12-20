
import { products } from "../data/products";
import ProductCard from "./ProductCard";

const categoryCards = [
  {
    name: "Cold-Pressed Juices",
    image:
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Fruit Smoothies",
    image:
      "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Protein Shakes",
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Detox Bowls",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=85",
  },
];

export default function Menu({ onAdd, onViewAll }) {
  return (
    <section id="menu" className="mx-auto max-w-6xl px-4 py-16">

      {/* Categories */}
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sip-orange">
          Find your fresh favourite
        </p>

        <h2 className="mt-2 text-3xl font-extrabold text-ink">
          Shop by Category
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">

        {categoryCards.map((category) => (
          <button
            key={category.name}
            onClick={onViewAll}
            className="group overflow-hidden rounded-2xl bg-white text-left shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-md"
          >
            <img
              src={category.image}
              alt={category.name}
              loading="lazy"
              className="h-32 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-40"
            />

            <span className="block px-3 py-3 text-center text-xs font-bold sm:text-sm">
              {category.name}
            </span>
          </button>
        ))}

      </div>

      {/* Best sellers */}
      <div className="mt-16 text-center">

        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sip-orange">
          A little goodness
        </p>

        <h2 className="mt-2 text-3xl font-extrabold text-ink">
          Our Best Sellers
        </h2>

        <p className="mt-2 text-sm text-ink/55">
          Fresh favourites, made just for you.
        </p>

      </div>

      <div className="mt-9 grid grid-cols-2 gap-4 lg:grid-cols-4">

        {products.slice(0, 4).map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={onAdd}
          />
        ))}

      </div>

      <div className="mt-9 text-center">
        <button
          onClick={onViewAll}
                    className="rounded-full border border-sip-green px-7 py-3 text-sm font-bold text-sip-green transition hover:bg-sip-green hover:text-white"

        >
          Explore Full Menu
        </button>
      </div>

    </section>
  );
}
