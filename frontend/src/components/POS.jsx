import React, { useState, useContext, useEffect } from "react";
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
  const [success, setSuccess] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState("");
  const [showCalculator, setShowCalculator] = useState(false);

  useEffect(() => {
    fetchInventory();
  }, [fetchInventory]);

  const availableStockForProduct = (productId) => {
    const product = inventory.find((item) => item.id === productId);
    const reserved = order.find((item) => item.id === productId)?.qty || 0;
    return Math.max(0, Number(product?.stock || 0) - reserved);
  };

  const getStockStatus = (productId) => {
    const available = availableStockForProduct(productId);
    if (available === 0) return { status: "out", text: "Out of Stock", color: "#dc3545" };
    if (available <= 5) return { status: "low", text: `Only ${available} left`, color: "#ffc107" };
    return { status: "available", text: `${available} in stock`, color: "#28a745" };
  };

  const addToOrder = (product) => {
    const stockStatus = getStockStatus(product.id);
    if (stockStatus.status === "out") {
      setError(`${product.name} is out of stock.`);
      setTimeout(() => setError(""), 3000);
      return;
    }

    setError("");
    setSuccess("");
    const existingIndex = order.findIndex((item) => item.id === product.id);
    if (existingIndex >= 0) {
      const updated = [...order];
      updated[existingIndex].qty = (updated[existingIndex].qty || 1) + 1;
      setOrder(updated);
      setSuccess(`${product.name} added to order!`);
      setTimeout(() => setSuccess(""), 2000);
    } else {
      setOrder([...order, { ...product, qty: 1 }]);
      setSuccess(`${product.name} added to order!`);
      setTimeout(() => setSuccess(""), 2000);
    }
  };

  const updateQty = (index, change) => {
    const updated = [...order];
    const currentQty = updated[index].qty || 1;

    if (change === -1 && currentQty > 1) {
      updated[index].qty = currentQty - 1;
      setOrder(updated);
    } else if (change === -1 && currentQty === 1) {
      const itemName = updated[index].name;
      updated.splice(index, 1);
      setOrder(updated);
      setSuccess(`${itemName} removed from order`);
      setTimeout(() => setSuccess(""), 2000);
    } else if (change === 1) {
      const stockStatus = getStockStatus(updated[index].id);
      if (stockStatus.status === "out") {
        setError(`${updated[index].name} is out of stock.`);
        setTimeout(() => setError(""), 3000);
        return;
      }

      updated[index].qty = currentQty + 1;
      setOrder(updated);
    }
  };

  const clearOrder = () => {
    if (order.length === 0) {
      setError("No items to clear.");
      setTimeout(() => setError(""), 2000);
      return;
    }

    if (window.confirm("Are you sure you want to clear the current order?")) {
      setOrder([]);
      setSuccess("Order cleared successfully");
      setTimeout(() => setSuccess(""), 2000);
    }
  };

  const subtotal = order.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;
  const change = paymentAmount ? parseFloat(paymentAmount) - total : 0;

  const handlePaymentChange = (amount) => {
    const numericAmount = amount.replace(/[^0-9.]/g, '');
    setPaymentAmount(numericAmount);
  };

  const resetPayment = () => {
    setPaymentAmount("");
    setShowCalculator(false);
  };

  const completeOrder = async () => {
    if (order.length === 0) {
      setError("No items in order!");
      setTimeout(() => setError(""), 2000);
      return;
    }

    if (!paymentAmount || parseFloat(paymentAmount) < total) {
      setError("Payment amount must be at least the total amount!");
      setTimeout(() => setError(""), 3000);
      return;
    }

    setIsProcessing(true);
    try {
      const savedSale = await recordSale({
        userId: currentUser?.id || 1,
        order,
        total,
        paymentAmount: parseFloat(paymentAmount),
        change: parseFloat(paymentAmount) - total,
        description: "Cashier POS sale",
      });

      setTransactionId(`TX${savedSale.id}`);
      setTransactionDate(new Date().toLocaleString());
      setShowReceipt(true);
      setError("");
      setSuccess("Order completed successfully!");
      await fetchInventory();
      resetPayment();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to complete order.");
      setTimeout(() => setError(""), 3000);
    } finally {
      setIsProcessing(false);
    }
  };

  const cancelOrder = () => {
    if (order.length > 0 && window.confirm("Cancel current order?")) {
      setOrder([]);
      setSuccess("Order cancelled");
      setTimeout(() => setSuccess(""), 2000);
    }
    setActiveTab("POS");
  };

  const filteredInventory = inventory.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ["All", ...new Set(inventory.map(item => item.category).filter(Boolean))];

  return (
    <section className="pos-section">
      {/* Status Messages */}
      {error && <div className="pos-alert error">{error}</div>}
      {success && <div className="pos-alert success">{success}</div>}
      
      {/* POS Header */}
      <div className="pos-header">
        <div className="pos-title">
          <h2>Point of Sale</h2>
          <p>Cashier: {currentUser?.name || "Cashier User"}</p>
        </div>
        <div className="pos-stats">
          <div className="stat-item">
            <span className="stat-value">{order.length}</span>
            <span className="stat-label">Items</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">₱{total.toFixed(2)}</span>
            <span className="stat-label">Total</span>
          </div>
        </div>
      </div>

      <div className="pos-container">
        {/* Products Section */}
        <div className="products-section">
          <div className="products-header">
            <h3>Products</h3>
            <div className="products-controls">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="category-filter"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="products-grid">
            {filteredInventory.length === 0 ? (
              <div className="no-products">
                <p>No products found</p>
              </div>
            ) : (
              filteredInventory.map((product) => {
                const stockStatus = getStockStatus(product.id);
                return (
                  <div key={product.id} className="product-card">
                    <div className="product-image">
                      <div className="product-placeholder">📦</div>
                    </div>
                    <div className="product-info">
                      <h4>{product.name}</h4>
                      <p className="product-category">{product.category || "General"}</p>
                      <p className="product-price">₱{Number(product.price || 0).toLocaleString()}</p>
                      <div className="stock-status" style={{ color: stockStatus.color }}>
                        {stockStatus.text}
                      </div>
                    </div>
                    <button
                      className={`add-btn ${stockStatus.status}`}
                      onClick={() => addToOrder(product)}
                      disabled={stockStatus.status === "out" || isProcessing}
                    >
                      {stockStatus.status === "out" ? "Out of Stock" : "Add to Cart"}
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Order & Payment Section */}
        <div className="order-payment-section">
          {/* Current Order Display */}
          <div className="current-order-display">
            <div className="order-display-header">
              <h3>Current Order</h3>
              <div className="order-stats">
                <span className="order-count">{order.length} Items</span>
                <span className="order-total">₱{total.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="order-items-display">
              {order.length === 0 ? (
                <div className="empty-order-display">
                  <div className="empty-icon">🛒</div>
                  <p>No items in order</p>
                  <p>Add products to start</p>
                </div>
              ) : (
                <div className="order-items-grid">
                  {order.map((item, index) => (
                    <div key={index} className="order-item-display">
                      <div className="item-info">
                        <h4>{item.name}</h4>
                        <p>₱{Number(item.price || 0).toLocaleString()} each</p>
                      </div>
                      <div className="item-qty">
                        <span className="qty-label">Qty:</span>
                        <span className="qty-value">{item.qty}</span>
                      </div>
                      <div className="item-total">
                        <span className="total-label">Total:</span>
                        <span className="total-value">₱{(item.price * item.qty).toFixed(2)}</span>
                      </div>
                      <button 
                        className="remove-item-btn"
                        onClick={() => updateQty(index, -1)}
                        disabled={isProcessing}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Payment Calculator */}
          <div className="payment-calculator">
            <div className="payment-header">
              <h4>Payment</h4>
              <button 
                className="calculator-toggle"
                onClick={() => setShowCalculator(!showCalculator)}
              >
                {showCalculator ? "Hide Calculator" : "Show Calculator"}
              </button>
            </div>

            <div className="payment-content">
              <div className="payment-summary">
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>₱{subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Tax (8%):</span>
                  <span>₱{tax.toFixed(2)}</span>
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>₱{total.toFixed(2)}</span>
                </div>
              </div>

              {showCalculator && (
                <div className="calculator-input-section">
                  <div className="payment-input-group">
                    <label>Amount Paid:</label>
                    <div className="input-with-buttons">
                      <input
                        type="text"
                        value={paymentAmount}
                        onChange={(e) => handlePaymentChange(e.target.value)}
                        placeholder="0.00"
                        className="payment-input"
                        autoFocus
                      />
                      <div className="quick-amount-buttons">
                        <button 
                          className="quick-amount-btn"
                          onClick={() => handlePaymentChange((parseFloat(paymentAmount) + 100).toString())}
                        >
                          +100
                        </button>
                        <button 
                          className="quick-amount-btn"
                          onClick={() => handlePaymentChange((parseFloat(paymentAmount) + 200).toString())}
                        >
                          +200
                        </button>
                        <button 
                          className="quick-amount-btn"
                          onClick={() => handlePaymentChange((parseFloat(paymentAmount) + 500).toString())}
                        >
                          +500
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="change-display">
                    <div className="change-amount">
                      <span className="change-label">Change:</span>
                      <span className="change-value">
                        ₱{change >= 0 ? change.toFixed(2) : "0.00"}
                      </span>
                    </div>
                  </div>

                  <div className="calculator-buttons">
                    <div className="calc-row">
                      {[7, 8, 9].map(num => (
                        <button
                          key={num}
                          className="calc-btn"
                          onClick={() => handlePaymentChange(paymentAmount + num.toString())}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    <div className="calc-row">
                      {[4, 5, 6].map(num => (
                        <button
                          key={num}
                          className="calc-btn"
                          onClick={() => handlePaymentChange(paymentAmount + num.toString())}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    <div className="calc-row">
                      {[1, 2, 3].map(num => (
                        <button
                          key={num}
                          className="calc-btn"
                          onClick={() => handlePaymentChange(paymentAmount + num.toString())}
                        >
                          {num}
                        </button>
                      ))}
                      <button
                        className="calc-btn calc-zero"
                        onClick={() => handlePaymentChange(paymentAmount + "0")}
                      >
                        0
                      </button>
                    </div>
                    <div className="calc-row">
                      <button
                        className="calc-btn calc-clear"
                        onClick={() => setPaymentAmount("")}
                      >
                        Clear
                      </button>
                      <button
                        className="calc-btn calc-backspace"
                        onClick={() => handlePaymentChange(paymentAmount.slice(0, -1))}
                      >
                        ⌫
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="payment-actions">
                <button 
                  className="complete-btn" 
                  onClick={completeOrder}
                  disabled={isProcessing || order.length === 0 || !paymentAmount || parseFloat(paymentAmount) < total}
                >
                  {isProcessing ? "Processing..." : "Complete Order"}
                </button>
                <button 
                  className="cancel-btn" 
                  onClick={cancelOrder}
                  disabled={isProcessing}
                >
                  Cancel
                </button>
              </div>
            </div>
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
