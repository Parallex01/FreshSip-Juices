
import { useMemo, useState } from "react";
import { categories, products } from "../data/products";
import ProductCard from "./ProductCard";

export default function MenuPage({ onAdd }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  // Filter products by category and search text.
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        product.category === activeCategory;

      const matchesSearch =
        `${product.name} ${product.category}`
          .toLowerCase()
          .includes(search.toLowerCase().trim());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <main className="min-h-[70vh]">

      {/* Page heading */}
      <section className="menu-heading">

        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sip-orange">
          Freshly prepared for you
        </p>

        <h1 className="mt-2 text-4xl font-extrabold text-ink sm:text-5xl">
          Our Menu
        </h1>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-ink/60">
          Find your new favourite. From refreshing cold-pressed
          juices to creamy smoothies and wholesome bowls.
        </p>

      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">

        {/* Filters and search */}
        <div className="menu-toolbar">

          <div className="category-tabs">

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`category-tab ${
                  activeCategory === category
                    ? "category-tab-active"
                    : ""
                }`}
              >
                {category}
              </button>
            ))}

          </div>

          <label className="menu-search">

            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search drinks..."
              aria-label="Search menu"
            />

          </label>

        </div>

        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm font-semibold text-ink">
            {filteredProducts.length} items
          </p>

          <p className="text-xs text-ink/45">
            Prices in INR
          </p>
        </div>

        {/* Product listing */}
        {filteredProducts.length > 0 ? (

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={onAdd}
              />
            ))}

          </div>

        ) : (

          <div className="rounded-2xl bg-white px-5 py-16 text-center">

            <h2 className="text-lg font-bold">
              No items found
            </h2>

            <p className="mt-2 text-sm text-ink/55">
              Try another search or category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="mt-5 font-bold text-sip-orange"
            >
              Clear filters
            </button>

          </div>

        )}

      </section>
    </main>
  );
}
