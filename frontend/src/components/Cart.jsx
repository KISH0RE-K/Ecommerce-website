import { Link } from "react-router-dom";

export default function Cart({ cartItems, onRemove, onChangeQuantity }) {
  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <section>
        <h2>Your cart</h2>
        <div className="empty-state">
          <p className="muted">Your cart is empty.</p>
          <Link to="/" className="btn btn-primary">
            Continue shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section>
      <h2>Your cart</h2>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item.product.id}>
                <td>{item.product.name}</td>
                <td>${Number(item.product.price).toFixed(2)}</td>
                <td>
                  <div className="qty-controls">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.product.name}`}
                      disabled={item.quantity <= 1}
                      onClick={() => onChangeQuantity(item.product.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="qty">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.product.name}`}
                      disabled={item.quantity >= item.product.stock}
                      onClick={() => onChangeQuantity(item.product.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td>${(Number(item.product.price) * item.quantity).toFixed(2)}</td>
                <td>
                  <button
                    type="button"
                    className="btn-danger"
                    onClick={() => onRemove(item.product.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="page-header">
        <h3>Estimated total: ${total.toFixed(2)}</h3>
        <Link to="/checkout" className="btn btn-primary">
          Proceed to checkout
        </Link>
      </div>
    </section>
  );
}