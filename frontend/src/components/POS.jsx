import React, { useMemo, useState } from "react";
import ReceiptPopup from "./ReceiptPopup";
import "../styles/POS.css";

const TAX_RATE = 0.08;

const initialInventory = [
  { id: 1, name: "Premium Kibble", category: "Food", price: 12.99, icon: "🍖", stock: 28, reorder: 8, trackStock: true, type: "product" },
  { id: 2, name: "Organic Treats", category: "Food", price: 7.5, icon: "🦴", stock: 22, reorder: 6, trackStock: true, type: "product" },
  { id: 3, name: "Squeaky Bone", category: "Toys", price: 9.99, icon: "🧸", stock: 15, reorder: 5, trackStock: true, type: "product" },
  { id: 4, name: "Plush Duck", category: "Toys", price: 8.25, icon: "🦆", stock: 9, reorder: 4, trackStock: true, type: "product" },
  { id: 5, name: "Spa Wash", category: "Services", price: 25, icon: "🛁", stock: null, reorder: 0, trackStock: false, type: "service" },
  { id: 6, name: "Nail Trim", category: "Services", price: 15, icon: "✂️", stock: null, reorder: 0, trackStock: false, type: "service" },
  { id: 7, name: "Harness", category: "Accessories", price: 18.75, icon: "🎀", stock: 14, reorder: 4, trackStock: true, type: "product" },
  { id: 8, name: "Leash", category: "Accessories", price: 14.5, icon: "🪢", stock: 17, reorder: 5, trackStock: true, type: "product" },
  { id: 9, name: "Shampoo", category: "Supplies", price: 11, icon: "🧴", stock: 11, reorder: 4, trackStock: true, type: "product" },
  { id: 10, name: "Training Pads", category: "Supplies", price: 16.4, icon: "📦", stock: 13, reorder: 5, trackStock: true, type: "product" },
  { id: 11, name: "Vet Checkup", category: "Services", price: 35, icon: "🩺", stock: null, reorder: 0, trackStock: false, type: "service" },
];

const seededSales = [
  {
    id: "TX-10231",
    customerName: "Jane Doe",
    petName: "Buddy",
    staff: "Cashier User",
    paymentMethod: "Cash",
    subtotal: 29.98,
    discount: 0,
    tax: 2.4,
    total: 32.38,
    items: [
      { id: 1, name: "Premium Kibble", price: 12.99, qty: 2, category: "Food", type: "product" },
      { id: 6, name: "Nail Trim", price: 15, qty: 1, category: "Services", type: "service" },
    ],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
  },
  {
    id: "TX-10212",
    customerName: "Carlos Lim",
    petName: "Mochi",
    staff: "Cashier User",
    paymentMethod: "Cash",
    subtotal: 25,
    discount: 2.5,
    tax: 1.8,
    total: 24.3,
    items: [{ id: 5, name: "Spa Wash", price: 25, qty: 1, category: "Services", type: "service" }],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
  },
  {
    id: "TX-10188",
    customerName: "Walk-in",
    petName: "N/A",
    staff: "Cashier User",
    paymentMethod: "Cash",
    subtotal: 45,
    discount: 5,
    tax: 3.2,
    total: 43.2,
    items: [
      { id: 7, name: "Harness", price: 18.75, qty: 1, category: "Accessories", type: "product" },
      { id: 8, name: "Leash", price: 14.5, qty: 1, category: "Accessories", type: "product" },
      { id: 6, name: "Nail Trim", price: 15, qty: 1, category: "Services", type: "service" },
    ],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
  },
];

function POS({ activeSection: activeSectionProp, onSectionChange, hideTabs = false }) {
  const [internalSection, setInternalSection] = useState("POS");
  const activeSection = activeSectionProp ?? internalSection;
  const setActiveSection = onSectionChange ?? setInternalSection;
  const [inventory, setInventory] = useState(initialInventory);
  const [cart, setCart] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [discountType, setDiscountType] = useState("none");
  const [discountValue, setDiscountValue] = useState(0);
  const [redeemPoints, setRedeemPoints] = useState(0);
  const [loyaltyPoints, setLoyaltyPoints] = useState(120);
  const [customerName, setCustomerName] = useState("");
  const [petName, setPetName] = useState("");
  const paymentMethod = "Cash";
  const [salesHistory, setSalesHistory] = useState(seededSales);
  const [banner, setBanner] = useState(null);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState(null);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const productCatalog = useMemo(
    () => inventory.map(({ id, name, category, price, icon, trackStock, type }) => ({ id, name, category, price, icon, trackStock, type })),
    [inventory]
  );

  const categories = useMemo(() => ["All", ...new Set(inventory.map((i) => i.category))], [inventory]);

  const filteredProducts = useMemo(() => {
    return productCatalog
      .filter((p) => (categoryFilter === "All" ? true : p.category === categoryFilter))
      .filter((p) => p.name.toLowerCase().includes(searchTerm.trim().toLowerCase()));
  }, [categoryFilter, productCatalog, searchTerm]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount =
    discountType === "percent"
      ? subtotal * (Math.min(Math.max(discountValue, 0), 100) / 100)
      : discountType === "amount"
      ? Math.min(Math.max(discountValue, 0), subtotal)
      : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const redeemAmount = Math.min(afterDiscount, redeemPoints * 0.1);
  const taxable = Math.max(0, afterDiscount - redeemAmount);
  const tax = taxable * TAX_RATE;
  const total = taxable + tax;

  const withBanner = (message, tone = "info") => {
    setBanner({ message, tone });
    setTimeout(() => setBanner(null), 3200);
  };

  const addToCart = (product) => {
    const invItem = inventory.find((i) => i.id === product.id);
    const existingQty = cart.find((i) => i.id === product.id)?.qty || 0;
    if (invItem?.trackStock && invItem.stock !== null && existingQty >= invItem.stock) {
      withBanner(`${product.name} is out of stock`, "danger");
      return;
    }

    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id
            ? { ...i, qty: Math.min(invItem?.stock ?? Number.MAX_SAFE_INTEGER, i.qty + 1) }
            : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    const invItem = inventory.find((i) => i.id === id);
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.id !== id) return i;
          const nextQty = Math.max(1, i.qty + delta);
          if (invItem?.trackStock && invItem.stock !== null && nextQty > invItem.stock) {
            withBanner(`Only ${invItem.stock} left in stock`, "warn");
            return i;
          }
          return { ...i, qty: nextQty };
        })
        .filter((i) => i.qty > 0)
    );
  };

  const removeItem = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const clearCart = () => {
    setCart([]);
    setDiscountValue(0);
    setDiscountType("none");
    setRedeemPoints(0);
  };

  const complete = () => {
    if (!cart.length) return;
    const now = new Date();
    const transactionId = `TX-${now.getTime().toString().slice(-6)}`;

    setInventory((prev) =>
      prev.map((item) => {
        const cartItem = cart.find((c) => c.id === item.id);
        if (!cartItem || !item.trackStock) return item;
        return { ...item, stock: Math.max(0, (item.stock ?? 0) - cartItem.qty) };
      })
    );

    const saleRecord = {
      id: transactionId,
      customerName: customerName || "Walk-in",
      petName: petName || "N/A",
      staff: "Cashier User",
      paymentMethod,
      subtotal,
      discount,
      tax,
      total,
      items: cart,
      createdAt: now.toISOString(),
    };

    setSalesHistory((prev) => [saleRecord, ...prev]);
    setLoyaltyPoints((prev) => Math.max(0, prev - redeemPoints) + Math.floor(total));

    setReceiptData({ ...saleRecord, redeemAmount });
    setShowReceipt(true);
    withBanner("Sale recorded and stock updated", "success");
    clearCart();
  };

  const salesToday = useMemo(
    () =>
      salesHistory.filter((s) => {
        const d = new Date(s.createdAt);
        const now = new Date();
        return d.toDateString() === now.toDateString();
      }),
    [salesHistory]
  );

  const filteredLedger = useMemo(() => {
    return salesHistory.filter((s) => {
      const d = new Date(s.createdAt);
      const afterFrom = fromDate ? d >= new Date(fromDate) : true;
      const beforeTo = toDate ? d <= new Date(toDate + "T23:59:59") : true;
      return afterFrom && beforeTo;
    });
  }, [salesHistory, fromDate, toDate]);

  const monthlyRevenue = useMemo(() => {
    const now = new Date();
    return salesHistory
      .filter((s) => {
        const d = new Date(s.createdAt);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      })
      .reduce((sum, s) => sum + s.total, 0);
  }, [salesHistory]);

  const mostRequested = (type) => {
    const items = Object.entries(
      salesHistory.reduce((map, sale) => {
        sale.items.forEach((i) => {
          if (i.type === type) {
            map[i.name] = (map[i.name] || 0) + i.qty;
          }
        });
        return map;
      }, {})
    )
      .map(([name, qty]) => ({ name, qty }))
      .sort((a, b) => b.qty - a.qty);
    return items.slice(0, 3);
  };

  const exportCSV = () => {
    const header = ["Transaction ID", "Customer", "Pet", "Total (PHP)", "Discount", "Tax", "Payment", "Date", "Items"].join(",");
    const rows = filteredLedger.map((s) =>
      [
        s.id,
        `"${s.customerName}"`,
        `"${s.petName}"`,
        s.total.toFixed(2),
        s.discount.toFixed(2),
        s.tax.toFixed(2),
        s.paymentMethod,
        new Date(s.createdAt).toLocaleString(),
        s.items.map((i) => `${i.name} x${i.qty}`).join(" | "),
      ].join(",")
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `receipt-ledger-${Date.now()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const receiptsByDay = useMemo(() => {
    const map = {};
    salesHistory.forEach((sale) => {
      const dateKey = new Date(sale.createdAt).toDateString();
      map[dateKey] = map[dateKey] || { dateKey, total: 0, count: 0, receipts: [] };
      map[dateKey].total += sale.total;
      map[dateKey].count += 1;
      map[dateKey].receipts.push(sale);
    });
    return Object.values(map).sort(
      (a, b) => new Date(b.dateKey).getTime() - new Date(a.dateKey).getTime()
    );
  }, [salesHistory]);

  const topProducts = mostRequested("product");
  const topServices = mostRequested("service");

  const sections = [
    { key: "POS", label: "Point of Sale", icon: "🛒" },
    { key: "Reports", label: "Receipt History", icon: "🧾" },
  ];

  return (
    <section className="pos-shell">
      {!hideTabs && (
        <div className="pos-tabs">
          {sections.map((s) => (
            <button key={s.key} className={activeSection === s.key ? "tab active" : "tab"} onClick={() => setActiveSection(s.key)}>
              <span className="tab-icon">{s.icon}</span>
              {s.label}
            </button>
          ))}
        </div>
      )}

      {banner && <div className={`banner ${banner.tone}`}>{banner.message}</div>}

      {activeSection === "POS" && (
        <div className="pos-section">
          <div className="pos-header">
            <div className="customer-form">
              <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Customer name" />
              <input value={petName} onChange={(e) => setPetName(e.target.value)} placeholder="Pet name" />
              <span className="cash-only-pill">Cash only</span>
            </div>
              <div className="pos-categories">
                {categories.map((cat) => (
                  <button key={cat} className={cat === categoryFilter ? "cat active" : "cat"} onClick={() => setCategoryFilter(cat)}>
                    {cat}
                  </button>
                ))}
              <input
                className="search-input"
                placeholder="Search product or service"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="pos-layout">
            <div>
              <div className="quick-picks">
                <div>
                  <p className="quick-title">Top products</p>
                  <div className="chips">
                    {topProducts.slice(0, 3).map((item) => (
                      <button key={item.name} className="chip" onClick={() => addToCart(productCatalog.find((p) => p.name === item.name))}>
                        {item.name} ({item.qty})
                      </button>
                    ))}
                    {!topProducts.length && <span className="muted">No sales yet</span>}
                  </div>
                </div>
                <div>
                  <p className="quick-title">Top services</p>
                  <div className="chips">
                    {topServices.slice(0, 3).map((item) => (
                      <button key={item.name} className="chip" onClick={() => addToCart(productCatalog.find((p) => p.name === item.name))}>
                        {item.name} ({item.qty})
                      </button>
                    ))}
                    {!topServices.length && <span className="muted">No sales yet</span>}
                  </div>
                </div>
              </div>

              <div className="pos-grid">
                {filteredProducts.map((p) => {
                  const inv = inventory.find((i) => i.id === p.id);
                  const isOut = inv?.trackStock && inv.stock !== null && inv.stock <= 0;
                  const isLow = inv?.trackStock && inv.stock !== null && inv.stock <= (inv.reorder || 3);
                  return (
                    <button
                      key={p.id}
                      className={`product-card ${isOut ? "disabled" : ""}`}
                      onClick={() => !isOut && addToCart(p)}
                    >
                      <div className="icon">{p.icon}</div>
                      <div className="name">{p.name}</div>
                      <div className="price">₱{p.price.toFixed(2)}</div>
                      <span className="tag">{p.category}</span>
                      {inv?.trackStock && (
                        <span className={`stock-chip ${isOut ? "danger" : isLow ? "warn" : "ok"}`}>
                          {isOut ? "Out of stock" : `${inv.stock} in stock`}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="cart-panel">
              <header>
                <h4>Cart</h4>
                <span>{cart.length} items</span>
              </header>
              {cart.length === 0 ? (
                <div className="empty">Cart is empty</div>
              ) : (
                <ul className="cart-list">
                  {cart.map((item) => (
                    <li key={item.id}>
                      <div>
                        <div className="cart-name">{item.name}</div>
                        <div className="cart-meta">₱{item.price.toFixed(2)} • {item.category}</div>
                      </div>
                      <div className="cart-controls">
                        <button onClick={() => updateQty(item.id, -1)}>-</button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)}>+</button>
                        <button className="trash" onClick={() => removeItem(item.id)}>🗑</button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              <div className="totals">
                <div>Subtotal <strong>₱{subtotal.toFixed(2)}</strong></div>
                <div className="line">
                  <span>Discount</span>
                  <div className="discount-controls">
                    <select value={discountType} onChange={(e) => setDiscountType(e.target.value)}>
                      <option value="none">None</option>
                      <option value="percent">% Off</option>
                      <option value="amount">$ Off</option>
                    </select>
                    <input
                      type="number"
                      min="0"
                      value={discountValue}
                      onChange={(e) => setDiscountValue(Number(e.target.value))}
                      disabled={discountType === "none"}
                    />
                  </div>
                  <strong>- ₱{discount.toFixed(2)}</strong>
                </div>
                <div className="line">
                  <span>Redeem Points (you have {loyaltyPoints})</span>
                  <input
                    type="number"
                    min="0"
                    value={redeemPoints}
                    onChange={(e) => setRedeemPoints(Number(e.target.value))}
                    max={loyaltyPoints}
                  />
                  <strong>- ₱{redeemAmount.toFixed(2)}</strong>
                </div>
                <div>Tax (8%) <strong>₱{tax.toFixed(2)}</strong></div>
                <div className="grand">Grand Total <strong>₱{total.toFixed(2)}</strong></div>
              </div>
              <div className="order-actions">
                <button className="primary" disabled={!cart.length} onClick={complete}>
                  Save & Generate Receipt
                </button>
                <button className="ghost" disabled={!cart.length} onClick={clearCart}>
                  Clear Order
                </button>
              </div>

              <div className="mini-report">
                <h5>Today&apos;s summary</h5>
                <p>{salesToday.length} transactions • ₱{salesToday.reduce((sum, s) => sum + s.total, 0).toFixed(2)}</p>
                <p>Loyalty balance: {loyaltyPoints} pts</p>
              </div>
            </div>
          </div>

          <div className="sales-record">
            <h4>Recent sales</h4>
            <div className="record-table">
              <div className="record-head">
                <span>ID</span>
                <span>Customer / Pet</span>
                <span>Total</span>
                <span>Date</span>
              </div>
              {salesHistory.slice(0, 5).map((sale) => (
                <div key={sale.id} className="record-row">
                  <span>{sale.id}</span>
                  <span>{sale.customerName} — {sale.petName}</span>
                  <span>₱{sale.total.toFixed(2)}</span>
                  <span>{new Date(sale.createdAt).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSection === "Reports" && (
        <div className="analytics-section">
          <div className="kpi-grid">
            <div className="kpi-card" style={{ background: "#ecfeff" }}>
              <div className="label">Daily sales</div>
              <div className="kpi-value">₱{salesToday.reduce((sum, s) => sum + s.total, 0).toFixed(2)}</div>
              <div className="hint">{salesToday.length} transactions today</div>
            </div>
            <div className="kpi-card" style={{ background: "#fff7ed" }}>
              <div className="label">Monthly revenue</div>
              <div className="kpi-value">₱{monthlyRevenue.toFixed(2)}</div>
              <div className="hint">Auto-updates with each sale</div>
            </div>
            <div className="kpi-card" style={{ background: "#eef2ff" }}>
              <div className="label">Most sold product</div>
              <div className="kpi-value">{mostRequested("product")[0]?.name || "—"}</div>
              <div className="hint">{mostRequested("product")[0]?.qty || 0} units</div>
            </div>
            <div className="kpi-card" style={{ background: "#f0fdf4" }}>
              <div className="label">Top service</div>
              <div className="kpi-value">{mostRequested("service")[0]?.name || "—"}</div>
              <div className="hint">{mostRequested("service")[0]?.qty || 0} requests</div>
            </div>
          </div>

          <div className="receipt-grid">
            <div className="tally-card">
              <div className="tally-head">
                <div>
                  <h4>Daily receipt tally</h4>
                  <p className="muted">Compact view of receipts per day</p>
                </div>
              </div>
              <ul className="tally-list">
                {receiptsByDay.map((day) => (
                  <li key={day.dateKey}>
                    <div className="tally-row">
                      <div>
                        <strong>{day.dateKey}</strong>
                        <div className="muted">{day.count} receipts</div>
                      </div>
                      <span className="amount">₱{day.total.toFixed(2)}</span>
                    </div>
                    <div className="tally-sub">
                      {day.receipts.slice(0, 3).map((r) => (
                        <div key={r.id} className="tally-receipt">
                          {r.id} • {r.customerName} • ₱{r.total.toFixed(2)}
                        </div>
                      ))}
                      {day.receipts.length > 3 && (
                        <div className="tally-more">+{day.receipts.length - 3} more</div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ledger-card">
              <div className="ledger-header">
                <div>
                  <h4>Audit ledger</h4>
                  <p className="muted">Filter, export, and review receipts</p>
                </div>
                <button className="primary export" onClick={exportCSV}>Export CSV</button>
              </div>
              <div className="ledger-filters">
                <label>
                  From
                  <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
                </label>
                <label>
                  To
                  <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
                </label>
                <button className="ghost small" onClick={() => { setFromDate(""); setToDate(""); }}>Clear</button>
              </div>
              <div className="ledger-table">
                <div className="ledger-head">
                  <span>ID</span>
                  <span>Customer</span>
                  <span>Total</span>
                  <span>Date</span>
                  <span>Action</span>
                </div>
                {filteredLedger.slice(0, 20).map((sale) => (
                  <div key={sale.id} className="ledger-row">
                    <span>{sale.id}</span>
                    <span>{sale.customerName}</span>
                    <span>₱{sale.total.toFixed(2)}</span>
                    <span>{new Date(sale.createdAt).toLocaleString()}</span>
                    <button className="mini-view" onClick={() => { setReceiptData(sale); setShowReceipt(true); }}>View</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {showReceipt && receiptData && (
        <ReceiptPopup
          order={receiptData.items}
          subtotal={receiptData.subtotal}
          tax={receiptData.tax}
          total={receiptData.total}
          transactionId={receiptData.id}
          transactionDate={receiptData.createdAt}
          customerName={receiptData.customerName}
          petName={receiptData.petName}
          paymentMethod={receiptData.paymentMethod}
          onClose={() => setShowReceipt(false)}
        />
      )}
    </section>
  );
}

export default POS;
