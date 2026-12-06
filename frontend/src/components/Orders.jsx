import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getMyOrders, errorMessage } from "../services/api.js";

export default function Orders({ user }) {
  const location = useLocation();
  const successMessage = location.state?.message;

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(() => Boolean(user));
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      return;
    }

    getMyOrders()
      .then((res) => {
        setOrders(res.data);
        setError("");
      })
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) {
    return (
      <section>
        <h2>My orders</h2>
        <div className="empty-state">
          <p className="muted">Please log in to see your orders.</p>
          <Link to="/login" state={{ from: "/orders" }} className="btn btn-primary">
            Go to login
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section>
      <h2>My orders</h2>

      {successMessage && (
        <p className="alert-success" role="status">
          {successMessage}
        </p>
      )}

      {error && (
        <p className="alert-error" role="alert">
          {error}
        </p>
      )}

      {loading && (
        <div className="spinner-wrap" role="status">
          <span className="spinner" aria-hidden="true" />
          <span>Loading orders...</span>
        </div>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="empty-state">
          <p className="muted">No orders yet.</p>
          <Link to="/" className="btn btn-primary">
            Browse products
          </Link>
        </div>
      )}

      {orders.map((order) => (
        <article className="order-card" key={order.id}>
          <div className="order-header">
            <h3>Order #{order.id}</h3>
            <span className="muted">
              {new Date(order.orderDate).toLocaleString()} · {order.status}
            </span>
          </div>

          <ul className="order-items">
            {order.items.map((item) => (
              <li key={item.id}>
                <span>
                  {item.product.name} x {item.quantity} (${Number(item.unitPrice).toFixed(2)} each)
                </span>
                <span>
                  ${(Number(item.unitPrice) * item.quantity).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>

          <strong>Total: ${Number(order.totalAmount).toFixed(2)}</strong>
        </article>
      ))}
    </section>
  );
}