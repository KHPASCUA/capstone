import React from "react";
import "../styles/Receipt.css";

function ReceiptPopup({
  order,
  subtotal,
  tax,
  total,
  transactionId,
  transactionDate,
  customerName,
  petName,
  paymentMethod,
  onClose,
}) {
  const storeName = "Pawesome Retreat Inc.";
  const cashierName = "Cashier User";

  return (
    <div className="receipt-overlay">
      <div className="receipt-box">
        <h3>{storeName}</h3>
        <p><strong>Cashier:</strong> {cashierName}</p>
        <p><strong>Customer:</strong> {customerName}</p>
        <p><strong>Pet:</strong> {petName}</p>
        <p><strong>Payment:</strong> Cash</p>
        <p><strong>Transaction ID:</strong> {transactionId}</p>
        <p><strong>Date:</strong> {new Date(transactionDate).toLocaleString()}</p>

        <div className="totals">
          <p>Subtotal: ₱{subtotal.toFixed(2)}</p>
          <p>Tax (8%): ₱{tax.toFixed(2)}</p>
          <p><strong>Total: ₱{total.toFixed(2)}</strong></p>
        </div>

        <h4>Transaction summary</h4>
        <ul>
          {order.map((item, index) => (
            <li key={index}>
              {item.name} - ₱{item.price.toFixed(2)} x {item.qty}
            </li>
          ))}
        </ul>

        <div className="receipt-footer">
          <p>✨ Thank you for shopping at {storeName}! ✨</p>
        </div>

        <div className="receipt-actions">
          <button className="print-btn" onClick={() => window.print()}>
            Save / Print PDF
          </button>
          <button className="close-btn" onClick={onClose}>
            Close Receipt
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReceiptPopup;
