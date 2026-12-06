export default function ProductCard({ product, onAddToCart }) {
  const outOfStock = product.stock <= 0;

  return (
    <article className="card">
      {product.imageUrl && (
        <img src={product.imageUrl} alt={product.name} />
      )}
      <h3>{product.name}</h3>
      <p className="muted">
        {product.category ? product.category.name : "Uncategorised"}
      </p>
      <p>{product.description}</p>
      <p className="muted">
        {outOfStock ? "Out of stock" : `${product.stock} in stock`}
      </p>
      <p className="price">${Number(product.price).toFixed(2)}</p>
      <button
        type="button"
        className="btn-primary"
        disabled={outOfStock}
        onClick={() => onAddToCart(product)}
      >
        {outOfStock ? "Out of stock" : "Add to cart"}
      </button>
    </article>
  );
}