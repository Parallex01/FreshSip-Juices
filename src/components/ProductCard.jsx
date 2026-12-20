
export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card group overflow-hidden rounded-2xl bg-white">

      <div className="relative overflow-hidden bg-orange-50">

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-48 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-52"
        />

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-sip-green-dark shadow-sm">
            {product.badge}
          </span>
        )}

      </div>

      <div className="p-4">

        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-sip-green/70">
          {product.category}
        </p>

        <h3 className="mt-1 text-sm font-bold text-ink sm:text-base">
          {product.name}
        </h3>

        <p className="mt-1 min-h-10 text-xs leading-5 text-ink/55">
          {product.description}
        </p>

        <div className="mt-3 flex items-center justify-between gap-2">

          <span className="text-lg font-extrabold text-ink">
            ₹{product.price}
          </span>

          <button
  onClick={() => onAdd(product)}
  className="btn-animated add-animation rounded-full bg-sip-orange px-4 py-2 text-xs font-bold text-white"
>
  Add to Cart
</button>

        </div>
      </div>
    </article>
  );
}
