import { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import ProductList from "./components/ProductList.jsx";
import Cart from "./components/Cart.jsx";
import Checkout from "./components/Checkout.jsx";
import Orders from "./components/Orders.jsx";
import Login from "./components/Login.jsx";
import Register from "./components/Register.jsx";

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function NotFound() {
  return (
    <section className="empty-state">
      <h2>Page not found</h2>
      <p className="muted">That page does not exist.</p>
      <Link to="/" className="btn btn-primary">
        Back to products
      </Link>
    </section>
  );
}

export default function App() {
  const [cartItems, setCartItems] = useState(() => readJson("cart", []));
  const [user, setUser] = useState(() =>
    localStorage.getItem("token") ? readJson("user", null) : null
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    const onExpired = () => setUser(null);
    window.addEventListener("auth-expired", onExpired);
    return () => window.removeEventListener("auth-expired", onExpired);
  }, []);

  const addToCart = (product) => {
    if (product.stock <= 0) {
      return;
    }
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          return prev;
        }
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const changeQuantity = (productId, quantity) => {
    if (quantity < 1) {
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.product.id !== productId) {
          return item;
        }
        if (quantity > item.product.stock) {
          return item;
        }
        return { ...item, quantity };
      })
    );
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => setCartItems([]);

  const handleLogin = (data) => {
    localStorage.setItem("token", data.token);
    const profile = { id: data.id, fullName: data.fullName, email: data.email };
    localStorage.setItem("user", JSON.stringify(profile));
    setUser(profile);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Navbar cartCount={cartCount} user={user} onLogout={handleLogout} />
      <main className="container">
        <Routes>
          <Route path="/" element={<ProductList onAddToCart={addToCart} />} />
          <Route
            path="/cart"
            element={
              <Cart
                cartItems={cartItems}
                onRemove={removeFromCart}
                onChangeQuantity={changeQuantity}
              />
            }
          />
          <Route
            path="/checkout"
            element={
              <Checkout
                cartItems={cartItems}
                user={user}
                onOrderComplete={clearCart}
              />
            }
          />
          <Route path="/orders" element={<Orders user={user} />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}