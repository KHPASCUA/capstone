import React, { useState, useContext } from "react";
import "../styles/Receipt.css";
import { LoginContext } from "../context/LoginContext";

function ReceiptHistory({ setActiveTab }) {
  const { currentUser } = useContext(LoginContext);
  const [receipts] = useState([
    {
      id: "TRX-001",
      date: "2026-03-25 10:30 AM",
      items: [
        { name: "Premium Dog Food", price: 450, qty: 2 },
        { name: "Cat Toy Set", price: 120, qty: 1 }
      ],
      subtotal: 1020,
      tax: 81.60,
      total: 1101.60,
      cashier: currentUser?.name || "Cashier"
    },
    {
      id: "TRX-002", 
      date: "2026-03-25 09:15 AM",
      items: [
        { name: "Pet Shampoo", price: 85, qty: 3 },
        { name: "Dog Leash", price: 150, qty: 1 }
      ],
      subtotal: 405,
      tax: 32.40,
      total: 437.40,
      cashier: currentUser?.name || "Cashier"
    },
    {
      id: "TRX-003",
      date: "2026-03-25 08:45 AM", 
      items: [
        { name: "Cat Litter", price: 220, qty: 1 },
        { name: "Pet Treats", price: 65, qty: 2 }
      ],
      subtotal: 350,
      tax: 28.00,
      total: 378.00,
      cashier: currentUser?.name || "Cashier"
    }
  ]);

  const [selectedReceipt, setSelectedReceipt] = useState(null);

  const handleViewReceipt = (receipt) => {
    setSelectedReceipt(receipt);
  };

  const handleCloseReceipt = () => {
    setSelectedReceipt(null);
  };

  return (
    <div className="receipt-history-container">
      <div className="receipt-history-header">
        <h3>Receipt History</h3>
        <p>View and manage past transactions</p>
      </div>

      {!selectedReceipt ? (
        <div className="receipt-list">
          <div className="receipt-table-container">
            <table className="receipt-table">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Date & Time</th>
                  <th>Items</th>
                  <th>Total Amount</th>
                  <th>Cashier</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {receipts.map((receipt) => (
                  <tr key={receipt.id}>
                    <td>{receipt.id}</td>
                    <td>{receipt.date}</td>
                    <td>{receipt.items.length} items</td>
                    <td>₱{receipt.total.toFixed(2)}</td>
                    <td>{receipt.cashier}</td>
                    <td>
                      <button 
                        className="view-receipt-btn"
                        onClick={() => handleViewReceipt(receipt)}
                      >
                        View Receipt
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {receipts.length === 0 && (
            <div className="empty-receipts">
              <p>No receipts found. Start making sales to see receipt history.</p>
            </div>
          )}
        </div>
      ) : (
        <ReceiptDetail receipt={selectedReceipt} onClose={handleCloseReceipt} />
      )}
    </div>
  );
}

function ReceiptDetail({ receipt, onClose }) {
  const storeName = "Pawesome Retreat Inc.";

  return (
    <div className="receipt-detail-container">
      <div className="receipt-detail-header">
        <button className="back-btn" onClick={onClose}>
          ← Back to History
        </button>
        <h3>Receipt Details - {receipt.id}</h3>
      </div>

      <div className="receipt-box">
        <h3>{storeName}</h3>
        <p><strong>Transaction ID:</strong> {receipt.id}</p>
        <p><strong>Date:</strong> {receipt.date}</p>
        <p><strong>Cashier:</strong> {receipt.cashier}</p>

        <div className="receipt-items">
          <h4>Items Purchased</h4>
          <ul>
            {receipt.items.map((item, index) => (
              <li key={index}>
                {item.name} - ₱{item.price.toFixed(2)} x {item.qty} = ₱{(item.price * item.qty).toFixed(2)}
              </li>
            ))}
          </ul>
        </div>

        <div className="totals">
          <p>Subtotal: ₱{receipt.subtotal.toFixed(2)}</p>
          <p>Tax (8%): ₱{receipt.tax.toFixed(2)}</p>
          <p><strong>Total: ₱{receipt.total.toFixed(2)}</strong></p>
        </div>

        <div className="receipt-footer">
          <p>✨ Thank you for shopping at {storeName}! ✨</p>
        </div>

        <div className="receipt-actions">
          <button className="print-btn" onClick={() => window.print()}>
            Print Receipt
          </button>
          <button className="email-btn">
            Email Receipt
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReceiptHistory;
