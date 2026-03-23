import React, { useContext, useMemo, useState } from "react";
import "../styles/InventoryReports.css";
import { InventoryContext } from "../context/InventoryContext";
import { SalesContext } from "../context/SalesContext";
import * as XLSX from "xlsx";
import { Bar, Pie, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  TimeScale
} from "chart.js";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  TimeScale
);

const normalizeDate = (value) => {
  if (!value) {
    return null;
  }

  return new Date(value);
};

const filterByDate = (items, filterType, customStart, customEnd, getDate) =>
  items.filter((item) => {
    const itemDate = normalizeDate(getDate(item));
    if (!itemDate || Number.isNaN(itemDate.getTime())) {
      return true;
    }

    if (filterType === "day") {
      const today = new Date();
      return itemDate.toDateString() === today.toDateString();
    }

    if (filterType === "month") {
      const now = new Date();
      return itemDate.getMonth() === now.getMonth() && itemDate.getFullYear() === now.getFullYear();
    }

    if (filterType === "year") {
      const now = new Date();
      return itemDate.getFullYear() === now.getFullYear();
    }

    if (filterType === "custom" && customStart && customEnd) {
      const start = new Date(customStart);
      const end = new Date(customEnd);
      return itemDate >= start && itemDate <= end;
    }

    return true;
  });

function InventoryReports() {
  const { inventory } = useContext(InventoryContext);
  const { sales } = useContext(SalesContext);
  const [filterType, setFilterType] = useState("all");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");

  const filteredInventory = useMemo(
    () => filterByDate(inventory, filterType, customStart, customEnd, (item) => item.dateAdded),
    [inventory, filterType, customStart, customEnd]
  );

  const filteredSales = useMemo(
    () => filterByDate(sales, filterType, customStart, customEnd, (sale) => sale.billing_date || sale.created_at),
    [sales, filterType, customStart, customEnd]
  );

  const batchRows = useMemo(
    () =>
      filteredInventory.flatMap((item) =>
        (item.inventoryBatches || []).map((batch) => ({
          ...batch,
          productId: item.id,
          productName: item.name,
          sku: item.sku,
          category: item.category,
        }))
      ),
    [filteredInventory]
  );

  const totalItems = filteredInventory.length;
  const totalBatches = batchRows.length;
  const outOfStockItems = filteredInventory.filter((item) => item.stock === 0);
  const lowStockItems = filteredInventory.filter((item) => item.stock > 0 && item.stock < item.minStock);
  const totalValue = filteredInventory.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.stock || 0), 0);
  const fifoRemainingUnits = batchRows.reduce((sum, batch) => sum + Number(batch.quantityRemaining || 0), 0);
  const salesRevenue = filteredSales.reduce((sum, sale) => sum + Number(sale.amount || 0), 0);
  const soldUnits = filteredSales.reduce(
    (sum, sale) => sum + (sale.items || []).reduce((innerSum, item) => innerSum + Number(item.quantity || 0), 0),
    0
  );

  const agingRows = batchRows
    .map((batch) => {
      const receivedDate = normalizeDate(batch.receivedDate);
      const ageDays = receivedDate ? Math.max(0, Math.floor((Date.now() - receivedDate.getTime()) / 86400000)) : 0;

      return {
        ...batch,
        ageDays,
      };
    })
    .sort((first, second) => second.ageDays - first.ageDays);

  const oldestBatches = agingRows.filter((batch) => batch.quantityRemaining > 0).slice(0, 5);

  const salesByDate = {};
  filteredSales.forEach((sale) => {
    const dateKey = normalizeDate(sale.billing_date || sale.created_at)?.toLocaleDateString() || "Unknown";
    if (!salesByDate[dateKey]) {
      salesByDate[dateKey] = 0;
    }
    salesByDate[dateKey] += Number(sale.amount || 0);
  });

  const barData = {
    labels: filteredInventory.map((item) => item.name),
    datasets: [
      {
        label: "Stock Quantity",
        data: filteredInventory.map((item) => item.stock),
        backgroundColor: "#2196f3"
      }
    ]
  };

  const pieData = {
    labels: ["Low Stock", "Out of Stock", "Healthy Stock"],
    datasets: [
      {
        data: [lowStockItems.length, outOfStockItems.length, Math.max(totalItems - lowStockItems.length - outOfStockItems.length, 0)],
        backgroundColor: ["#ff9800", "#f44336", "#4caf50"]
      }
    ]
  };

  const lineData = {
    labels: Object.keys(salesByDate),
    datasets: [
      {
        label: "Sales Revenue",
        data: Object.values(salesByDate),
        borderColor: "#4caf50",
        backgroundColor: "rgba(76, 175, 80, 0.2)",
        fill: true,
        tension: 0.3
      }
    ]
  };

  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      batchRows.map((batch) => ({
        "Product ID": batch.productId,
        Product: batch.productName,
        SKU: batch.sku || "N/A",
        Category: batch.category || "N/A",
        "Batch ID": batch.id,
        "Received Date": batch.receivedDate || "N/A",
        "Quantity Received": batch.quantityReceived,
        "Quantity Remaining": batch.quantityRemaining,
        Reference: batch.reference || "N/A"
      }))
    );
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "FIFO Inventory Report");
    XLSX.writeFile(workbook, "fifo_inventory_report.xlsx");
  };

  return (
    <section className="inventory-reports">
      <div className="filter-controls">
        <label>Filter:</label>
        <select value={filterType} onChange={(event) => setFilterType(event.target.value)}>
          <option value="all">All</option>
          <option value="day">Today</option>
          <option value="month">This Month</option>
          <option value="year">This Year</option>
          <option value="custom">Custom Range</option>
        </select>
        {filterType === "custom" ? (
          <div className="custom-range">
            <input type="date" value={customStart} onChange={(event) => setCustomStart(event.target.value)} />
            <input type="date" value={customEnd} onChange={(event) => setCustomEnd(event.target.value)} />
          </div>
        ) : null}
        <button className="export-btn excel" onClick={exportExcel}>Export Excel</button>
      </div>

      <div className="report-card"><h4>Total Products</h4><p>{totalItems}</p></div>
      <div className="report-card warning"><h4>Low Stock Alerts</h4><p>{lowStockItems.length}</p></div>
      <div className="report-card"><h4>Total Value</h4><p>PHP {totalValue.toLocaleString()}</p></div>
      <div className="report-card danger"><h4>Out of Stock</h4><p>{outOfStockItems.length}</p></div>
      <div className="report-card"><h4>FIFO Batches</h4><p>{totalBatches}</p></div>
      <div className="report-card"><h4>Units Remaining</h4><p>{fifoRemainingUnits}</p></div>
      <div className="report-card"><h4>Sales Revenue</h4><p>PHP {salesRevenue.toLocaleString()}</p></div>
      <div className="report-card"><h4>Units Sold</h4><p>{soldUnits}</p></div>

      <div className="charts">
        <div className="chart-box bar-chart-box">
          <h4>Stock Levels</h4>
          <div className="chart-scroll">
            <Bar data={barData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
        <div className="chart-box">
          <h4>Stock Distribution</h4>
          <div className="chart-scroll">
            <Pie data={pieData} options={{ maintainAspectRatio: false }} />
          </div>
          <div className="stock-lists">
            <h5>Low Stock Items ({lowStockItems.length})</h5>
            {lowStockItems.length ? (
              <ul>
                {lowStockItems.map((item) => (
                  <li key={item.id}>{item.name} (Stock: {item.stock})</li>
                ))}
              </ul>
            ) : (
              <p>None</p>
            )}

            <h5>Out of Stock Items ({outOfStockItems.length})</h5>
            {outOfStockItems.length ? (
              <ul>
                {outOfStockItems.map((item) => (
                  <li key={item.id}>{item.name}</li>
                ))}
              </ul>
            ) : (
              <p>None</p>
            )}
          </div>
        </div>
        <div className="chart-box">
          <h4>Sales Revenue Over Time</h4>
          <div className="chart-scroll">
            <Line data={lineData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
      </div>

      <div className="chart-box" style={{ marginTop: 24 }}>
        <h4>Oldest Remaining FIFO Batches</h4>
        {oldestBatches.length ? (
          <table className="receptionist-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Batch ID</th>
                <th>Received</th>
                <th>Remaining</th>
                <th>Age (Days)</th>
                <th>Reference</th>
              </tr>
            </thead>
            <tbody>
              {oldestBatches.map((batch) => (
                <tr key={batch.id}>
                  <td>{batch.productName}</td>
                  <td>{batch.id}</td>
                  <td>{batch.receivedDate}</td>
                  <td>{batch.quantityRemaining}</td>
                  <td>{batch.ageDays}</td>
                  <td>{batch.reference || "N/A"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No remaining FIFO batches found for the selected range.</p>
        )}
      </div>
    </section>
  );
}

export default InventoryReports;
