
export default function Footer({ setPage }) {
  const columns = [
    {
      title: "Explore",
      links: [
        { label: "Home", page: "home" },
        { label: "Our Menu", page: "menu" },
        { label: "Cart", page: "cart" },
      ],
    },
    {
      title: "Help",
      links: [
        { label: "Delivery Info", page: "home" },
        { label: "FAQs", page: "home" },
        { label: "Contact Us", page: "home" },
      ],
    },
  ];

  return (
    <footer className="bg-sip-green-dark text-white/75">

      <div className="mx-auto grid max-w-6xl gap-9 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">

        <div>

          <button
            onClick={() => setPage("home")}
            className="text-xl font-extrabold text-white"
          >
            FRESH <span className="text-sip-orange">SIP</span>
          </button>

          <p className="mt-3 max-w-xs text-sm leading-6">
            Fresh juices and smoothies made with real fruit
            and delivered straight to your doorstep.
          </p>

        </div>

        {columns.map((column) => (

          <div key={column.title}>

            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              {column.title}
            </h3>

            <ul className="mt-4 space-y-3 text-sm">

              {column.links.map((link) => (

                <li key={link.label}>

                  <button
                    onClick={() => {
                      setPage(link.page);

                      window.scrollTo({
                        top: 0,
                        behavior: "smooth",
                      });
                    }}
                    className="transition hover:text-sip-orange"
                  >
                    {link.label}
                  </button>

                </li>

              ))}

            </ul>

          </div>

        ))}

      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/45">
        © {new Date().getFullYear()} Fresh Sip. All Rights Reserved.
      </div>

    </footer>
  );
}
