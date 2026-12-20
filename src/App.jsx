
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Combos from "./components/Combos";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Reveal from "./components/Reveal";

export default function App() {
  const [page, setPage] = useState("home");
  const [cartItems, setCartItems] = useState([]);

  // Add a product or combo to the cart.
  const addToCart = (item) => {
    setCartItems((items) => {
      const existing = items.find(
        (cartItem) => cartItem.id === item.id
      );

      if (existing) {
        return items.map((cartItem) =>
          cartItem.id === item.id
            ? {
                ...cartItem,
                quantity: cartItem.quantity + 1,
              }
            : cartItem
        );
      }

      return [
        ...items,
        {
          ...item,
          quantity: 1,
        },
      ];
    });
  };

  // Update quantity.
  const updateQuantity = (id, change) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity + change,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove an item.
  const removeItem = (id) => {
    setCartItems((items) =>
      items.filter((item) => item.id !== id)
    );
  };

  // Total number of units in cart.
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setPage("cart")}
        onHomeClick={() => setPage("home")}
        onMenuClick={() => setPage("menu")}
      />

      {page === "cart" ? (
        <Cart
          cart={cartItems}
          onUpdateQuantity={updateQuantity}
          onRemove={removeItem}
          onContinueShopping={() => setPage("menu")}
        />
      ) : page === "menu" ? (
        <>
          <main>
            <Menu onAdd={addToCart} />
          </main>
          <Footer />
        </>
      ) : (
        <>
          <main>
            <Hero
              onExploreMenu={() => setPage("menu")}
            />

            <Reveal>
              <Menu onAdd={addToCart} />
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

          <Footer />
        </>
      )}
    </>
  );
}
