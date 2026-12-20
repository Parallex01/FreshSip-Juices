
import { useState } from "react";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (event) => {
    event.preventDefault();

    if (!email.trim()) return;

    setDone(true);
    setEmail("");
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 pb-16"
    >
      <div className="grid gap-8 rounded-3xl bg-sip-green-dark p-8 text-white md:grid-cols-2 md:p-12">

        <div>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sip-orange">
            Stay in the loop
          </p>

          <h2 className="mt-2 text-3xl font-extrabold">
            Get Fresh Offers
          </h2>

          <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
            Subscribe for weekly deals, new flavours and
            special delivery offers.
          </p>

          <form
            onSubmit={submit}
            className="mt-5 flex max-w-sm flex-col gap-2 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Your email address"
              className="min-w-0 flex-1 rounded-full bg-white px-4 py-3 text-sm text-ink outline-none focus:ring-2 focus:ring-sip-orange"
            />

            <button
              className="rounded-full bg-sip-orange px-5 py-3 text-sm font-bold text-white transition hover:bg-sip-orange-dark"
            >
              Subscribe
            </button>
          </form>

          {done && (
            <p role="status" className="mt-3 text-sm text-green-300">
              Thanks for subscribing!
            </p>
          )}

        </div>

        <div className="self-center space-y-4 text-sm text-white/80">

          <h3 className="text-lg font-bold text-white">
            Visit Fresh Sip
          </h3>

          <p>12, Orchard Lane, Agra, Uttar Pradesh</p>
          <p>+91 98765 43210</p>
          <p>hello@freshsip.in</p>
          <p>Open daily, 8 AM – 10 PM</p>

        </div>

      </div>
    </section>
  );
}
