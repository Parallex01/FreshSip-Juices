
export default function Cart({
  cart = [],
  onUpdateQuantity,
  onRemove,
  onContinueShopping,
}) {
  const subtotal = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  const delivery =
    subtotal === 0 || subtotal >= 299 ? 0 : 30;

  const total = subtotal + delivery;

  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-4 py-12 sm:py-16">

      <div className="mb-9">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sip-orange">
          Your fresh picks
        </p>

        <h1 className="mt-2 text-4xl font-extrabold text-ink">
          Shopping Cart
        </h1>

        <p className="mt-2 text-sm text-ink/55">
          Review your items before you place your order.
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-3xl bg-white px-5 py-16 text-center shadow-sm">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50">
            <svg
              viewBox="0 0 24 24"
              className="h-8 w-8 text-sip-orange"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21 8H6" />
              <circle cx="10" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
          </div>

          <h2 className="mt-5 text-xl font-bold">
            Your cart is looking fresh and empty.
          </h2>

          <p className="mt-2 text-sm text-ink/55">
            Add something delicious from our menu.
          </p>

          <button
            onClick={onContinueShopping}
            className="mt-6 rounded-full bg-sip-orange px-7 py-3 text-sm font-bold text-white hover:bg-sip-orange-dark"
          >
            Explore Menu
          </button>
        </div>
      ) : (
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">

          <section className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">

            <div className="hidden grid-cols-[1fr_110px_100px] gap-4 border-b border-orange-100 px-5 py-4 text-xs font-bold uppercase tracking-wider text-ink/45 sm:grid">
              <span>Product</span>
              <span>Quantity</span>
              <span className="text-right">Price</span>
            </div>

            {cart.map((item) => (
              <article
                key={item.id}
                className="cart-item grid grid-cols-[76px_1fr] gap-4 border-b border-orange-50 p-4 last:border-0 sm:grid-cols-[88px_1fr_110px_100px] sm:items-center sm:px-5"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="h-20 w-full rounded-xl object-cover"
                />

                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-sip-green/70">
                    {item.category || "Fresh Sip Combo"}
                  </p>

                  <h3 className="mt-1 text-sm font-bold">
                    {item.name}
                  </h3>

                  {item.items && (
                    <p className="mt-1 text-xs text-ink/55">
                      {item.items}
                    </p>
                  )}

                  <p className="mt-1 text-sm font-semibold sm:hidden">
                    ₹{item.price * item.quantity}
                  </p>

                  <button
                    onClick={() => onRemove(item.id)}
                    className="mt-2 text-xs font-semibold text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>

                <div className="col-start-2 flex items-center gap-3 sm:col-start-auto">
                  <div className="flex items-center rounded-full border border-orange-100">

                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      aria-label={`Decrease ${item.name} quantity`}
                      className="px-3 py-1.5 text-lg"
                    >
                      −
                    </button>

                    <span className="min-w-5 text-center text-xs font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      aria-label={`Increase ${item.name} quantity`}
                      className="px-3 py-1.5 text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>

                <p className="hidden text-right text-sm font-bold sm:block">
                  ₹{item.price * item.quantity}
                </p>

              </article>
            ))}
          </section>

          <aside className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">

            <h2 className="text-lg font-extrabold">
              Order Summary
            </h2>

            <div className="mt-5 space-y-3 text-sm">

              <div className="flex justify-between text-ink/60">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="flex justify-between text-ink/60">
                <span>Delivery</span>
                <span>
                  {delivery === 0 ? "FREE" : `₹${delivery}`}
                </span>
              </div>

              <div className="border-t border-orange-100 pt-4">
                <div className="flex justify-between text-base font-extrabold">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>
            </div>

            <p className="mt-4 rounded-xl bg-green-50 p-3 text-xs leading-5 text-sip-green">
              {subtotal >= 299
                ? "You have unlocked free delivery!"
                : `Add ₹${299 - subtotal} more to unlock free delivery.`}
            </p>

            <button
              onClick={() =>
                window.alert(
                  "Checkout can be connected to your preferred payment or WhatsApp ordering service."
                )
              }
              className="mt-5 w-full rounded-full bg-sip-orange px-5 py-3.5 text-sm font-bold text-white transition hover:bg-sip-orange-dark"
            >
              Proceed to Checkout
            </button>

            <button
              onClick={onContinueShopping}
              className="mt-3 w-full rounded-full border border-orange-200 px-5 py-3 text-sm font-bold text-ink transition hover:border-sip-orange hover:text-sip-orange"
            >
              Continue Shopping
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}
