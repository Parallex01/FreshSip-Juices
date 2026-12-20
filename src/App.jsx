import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import MenuPage from "./components/MenuPage";
import Combos from "./components/Combos";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Reveal from "./components/Reveal";

export default function App() {
  const [page, setPage] = useState("home");
  const [cartItems, setCartItems] = useState([]);

  // Always start a new page at the top.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [page]);

  // Go to a page ("home", "menu", "cart") or to a section on the home page
  // ("combos", "about", "contact").
  const navigate = (target) => {
    if (target === "menu" || target === "cart") {
      setPage(target);
      return;
    }

    setPage("home");

    // Wait for the home page to render, then scroll to the section.
    setTimeout(() => {
      if (target === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document
          .getElementById(target)
          ?.scrollIntoView({ behavior: "smooth" });
      }
    }, 80);
  };

  // Add a product or combo to the cart.
  const addToCart = (item) => {
    setCartItems((items) => {
      const existing = items.find((cartItem) => cartItem.id === item.id);

      if (existing) {
        return items.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [...items, { ...item, quantity: 1 }];
    });
  };

  // Update quantity.
  const updateQuantity = (id, change) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove an item.
  const removeItem = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  // Total number of units in cart.
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <Navbar cartCount={cartCount} onNavigate={navigate} />

      {page === "cart" ? (
        <>
          <Cart
            cart={cartItems}
            onUpdateQuantity={updateQuantity}
            onRemove={removeItem}
            onContinueShopping={() => navigate("menu")}
          />
          <Footer setPage={navigate} />
        </>
      ) : page === "menu" ? (
        <>
          <MenuPage onAdd={addToCart} />
          <Footer setPage={navigate} />
        </>
      ) : (
        <>
          <main>
            <Hero onExploreMenu={() => navigate("menu")} />

            <Reveal>
              <Menu
                onAdd={addToCart}
                onViewAll={() => navigate("menu")}
              />
            </Reveal>

            <Reveal>
              <Combos onAdd={addToCart} />
            </Reveal>

            <Reveal>
              <About />
            </Reveal>

            <Reveal>
              <Contact />
            </Reveal>
          </main>

          <Footer setPage={navigate} />
        </>
      )}
    </>
  );
}