import React, { useContext, useMemo, useState } from "react";
import { InventoryContext } from "../../context/InventoryContext";
import { SalesContext } from "../../context/SalesContext";
import { LoginContext } from "../../context/LoginContext";

function BuyProductsTab() {
  const { inventory, loading, fetchInventory } = useContext(InventoryContext);
  const { recordSale } = useContext(SalesContext);
  const { currentUser } = useContext(LoginContext);
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const availableStockForProduct = (productId) => {
    const product = inventory.find((item) => item.id === productId);
    const reserved = cart.find((item) => item.id === productId)?.qty || 0;
    return Math.max(0, Number(product?.stock || 0) - reserved);
  };

  const addToCart = (product) => {
    if (availableStockForProduct(product.id) <= 0) {
      setError(`${product.name} is out of stock.`);
      return;
    }

    setError("");
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (productId, change) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== productId) {
            return item;
          }

          const nextQty = item.qty + change;
          return nextQty > 0 ? { ...item, qty: nextQty } : null;
        })
        .filter(Boolean)
    );
  };

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + Number(item.price) * Number(item.qty || 1), 0),
    [cart]
  );

  const checkout = async () => {
    if (!cart.length) {
      setError("Your cart is empty.");
      return;
    }

    setSubmitting(true);
    setError("");
    setMessage("");

    try {
      await recordSale({
        userId: currentUser.id,
        order: cart,
        total,
        description: "Customer product purchase",
      });

      setCart([]);
      setMessage("Purchase completed successfully.");
      await fetchInventory();
    } catch (requestError) {
      const validationErrors = requestError.response?.data?.errors;
      const firstValidationError = validationErrors
        ? Object.values(validationErrors)[0]?.[0]
        : null;

      setError(firstValidationError || requestError.response?.data?.message || "Failed to complete purchase.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="dashboard-section">
      <h3>Buy Products</h3>
      {message ? <p>{message}</p> : null}
      {error ? <p className="error-message">{error}</p> : null}
      {loading ? <p>Loading products...</p> : null}

      <div className="products-container">
        {inventory.map((product) => {
          const remaining = availableStockForProduct(product.id);

          return (
            <div key={product.id} className="product-card">
              <h4>{product.name}</h4>
              <p>Category: {product.category}</p>
              <p>Price: PHP {Number(product.price || 0).toLocaleString()}</p>
              <p>Stock: {product.stock}</p>
              <button
                className="buy-btn"
                onClick={() => addToCart(product)}
                disabled={remaining === 0}
              >
                {remaining === 0 ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>
          );
        })}
      </div>

      <h4>My Cart</h4>
      {cart.length ? (
        <ul>
          {cart.map((item) => (
            <li key={item.id}>
              {item.name} - PHP {Number(item.price).toLocaleString()} x {item.qty}
              <button type="button" onClick={() => updateQty(item.id, -1)}>-</button>
              <button
                type="button"
                onClick={() => updateQty(item.id, 1)}
                disabled={availableStockForProduct(item.id) === 0}
              >
                +
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No items in your cart yet.</p>
      )}

      <p><strong>Total: PHP {total.toLocaleString()}</strong></p>
      <button type="button" className="buy-btn" onClick={checkout} disabled={submitting || !cart.length}>
        {submitting ? "Processing..." : "Checkout"}
      </button>
    </section>
  );
}

export default BuyProductsTab;
