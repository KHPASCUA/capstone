import React, { useState, useContext } from "react";
import "../styles/POS.css";
import { InventoryContext } from "../context/InventoryContext";
import { SalesContext } from "../context/SalesContext";
import { LoginContext } from "../context/LoginContext";
import ReceiptPopup from "./ReceiptPopup";

function POS({ setActiveTab }) {
  const { inventory, fetchInventory } = useContext(InventoryContext);
  const { recordSale } = useContext(SalesContext);
  const { currentUser } = useContext(LoginContext);
  const [order, setOrder] = useState([]);
  const [showReceipt, setShowReceipt] = useState(false);
  const [transactionId, setTransactionId] = useState("");
  const [transactionDate, setTransactionDate] = useState("");
  const [error, setError] = useState("");

  const availableStockForProduct = (productId) => {
    const product = inventory.find((item) => item.id === productId);
    const reserved = order.find((item) => item.id === productId)?.qty || 0;
    return Math.max(0, Number(product?.stock || 0) - reserved);
  };

  const addToOrder = (product) => {
    if (availableStockForProduct(product.id) <= 0) {
      setError(`${product.name} is out of stock.`);
      return;
    }

    setError("");
    const existingIndex = order.findIndex((item) => item.id === product.id);
    if (existingIndex >= 0) {
      const updated = [...order];
      updated[existingIndex].qty = (updated[existingIndex].qty || 1) + 1;
      setOrder(updated);
    } else {
      setOrder([...order, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (index, change) => {
    const updated = [...order];
    const currentQty = updated[index].qty || 1;

    if (change === -1 && currentQty > 1) {
      updated[index].qty = currentQty - 1;
      setOrder(updated);
    } else if (change === -1 && currentQty === 1) {
      updated.splice(index, 1);
      setOrder(updated);
    } else if (change === 1) {
      if (availableStockForProduct(updated[index].id) <= 0) {
        setError(`${updated[index].name} is out of stock.`);
        return;
      }

      updated[index].qty = currentQty + 1;
      setOrder(updated);
    }
  };

  const clearOrder = () => {
    if (order.length === 0) {
      alert("No items to clear.");
      return;
    }

    if (window.confirm("Are you sure you want to clear the current order?")) {
      setOrder([]);
    }
  };

  const subtotal = order.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const completeOrder = async () => {
    if (order.length === 0) {
      alert("No items in order!");
      return;
    }

    try {
      const savedSale = await recordSale({
        userId: currentUser?.id || 1,
        order,
        total,
        description: "Cashier POS sale",
      });

      setTransactionId(`TX${savedSale.id}`);
      setTransactionDate(new Date().toLocaleString());
      setShowReceipt(true);
      setError("");
      await fetchInventory();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to complete order.");
    }
  };

  const cancelOrder = () => {
    if (order.length > 0 && window.confirm("Cancel current order?")) {
      setOrder([]);
    }
    setActiveTab("POS");
  };

  return (
    <section className="pos-section">
      {error ? <p className="error-message">{error}</p> : null}
      <div className="pos-container">
        <div className="products-list">
          <h3>Products</h3>
          <div className="products-grid">
            {inventory.map((product) => (
              <div key={product.id} className="product-card">
                <h4>{product.name}</h4>
                <p>PHP {Number(product.price || 0).toLocaleString()}</p>
                <p>Stock: {product.stock}</p>
                <button
                  className="add-btn"
                  onClick={() => addToOrder(product)}
                  disabled={availableStockForProduct(product.id) === 0}
                >
                  {availableStockForProduct(product.id) === 0 ? "Out of Stock" : "Add"}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="order-summary">
          <h3>Current Order</h3>
          {order.length === 0 ? (
            <p>No items added yet.</p>
          ) : (
            <ul>
              {order.map((item, index) => (
                <li key={index}>
                  {item.name} - PHP {Number(item.price || 0).toLocaleString()} x {item.qty}
                  <button onClick={() => updateQty(index, -1)}>-</button>
                  <button onClick={() => updateQty(index, 1)} disabled={availableStockForProduct(item.id) === 0}>+</button>
                </li>
              ))}
            </ul>
          )}
          <div className="totals">
            <p>Subtotal: PHP {subtotal.toFixed(2)}</p>
            <p>Tax (8%): PHP {tax.toFixed(2)}</p>
            <p><strong>Total: PHP {total.toFixed(2)}</strong></p>
          </div>
          <div className="order-actions">
            <button className="complete-btn" onClick={completeOrder}>
              Print Receipt & Complete
            </button>
            <button className="clear-btn" onClick={clearOrder}>Clear Order</button>
            <button className="cancel-btn" onClick={cancelOrder}>Cancel</button>
          </div>
        </div>
      </div>

      {showReceipt ? (
        <ReceiptPopup
          order={order}
          subtotal={subtotal}
          tax={tax}
          total={total}
          transactionId={transactionId}
          transactionDate={transactionDate}
          onClose={() => { setShowReceipt(false); setOrder([]); }}
        />
      ) : null}
    </section>
  );
}

export default POS;
