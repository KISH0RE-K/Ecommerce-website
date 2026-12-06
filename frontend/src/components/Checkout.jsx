import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { placeOrder, errorMessage } from "../services/api.js";

export default function Checkout({ cartItems, user, onOrderComplete }) {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0
  );

  if (!user) {
    return (
      <section>
        <h2>Checkout</h2>
        <div className="empty-state">
          <p className="muted">Please log in to place your order.</p>
          <Link to="/login" state={{ from: "/checkout" }} className="btn btn-primary">
            Go to login
          </Link>
        </div>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return (
      <section>
        <h2>Checkout</h2>
        <div className="empty-state">
          <p className="muted">Your cart is empty.</p>
          <Link to="/" className="btn btn-primary">
            Continue shopping
          </Link>
        </div>
      </section>
    );
  }

  const handlePlaceOrder = async () => {
    setSubmitting(true);
    setError("");
    try {
      const items = cartItems.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      }));
      const res = await placeOrder(items);
      onOrderComplete();
      navigate("/orders", {
        state: { message: `Order #${res.data.id} placed.` },
      });
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <h2>Checkout</h2>

      <div className="checkout-layout">
        <div className="panel">
          <h3>Order items</h3>
          <p className="muted">
            Ordering as <strong>{user.fullName}</strong> ({user.email})
          </p>

          <div>
            {cartItems.map((item) => (
              <div className="summary-row" key={item.product.id}>
                <span>
                  {item.product.name} x {item.quantity}
                </span>
                <span>
                  ${(Number(item.product.price) * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <aside className="panel">
          <h3>Summary</h3>
          <div className="summary-total">
            <span>Estimated total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          {error && (
            <p className="alert-error" role="alert" style={{ marginTop: "16px" }}>
              {error}
            </p>
          )}

          <div style={{ display: "grid", gap: "8px", marginTop: "24px" }}>
            <button
              type="button"
              className="btn-primary"
              onClick={handlePlaceOrder}
              disabled={submitting}
            >
              {submitting ? "Placing order..." : "Place order"}
            </button>
            <Link to="/cart" className="btn">
              Back to cart
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}