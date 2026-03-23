import React, { useMemo, useState, useContext } from "react";
import "../styles/Inventory.css";
import { InventoryContext } from "../context/InventoryContext";
import * as XLSX from "xlsx";

const emptyProduct = {
  name: "",
  sku: "",
  category: "Food",
  supplier: "",
  stock: "",
  minStock: "",
  price: "",
  expiration: "",
  dateAdded: "",
};

const emptyBatch = {
  quantity_received: "",
  received_date: "",
  reference: "",
};

function Inventory() {
  const { inventory, addItem, updateItem, deleteItem, addBatch, updateBatch, deleteBatch } = useContext(InventoryContext);
  const [categories, setCategories] = useState(["Food", "Accessories", "Medicine"]);
  const [showForm, setShowForm] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [newProduct, setNewProduct] = useState(emptyProduct);
  const [hasExpiration, setHasExpiration] = useState(false);
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [batchProduct, setBatchProduct] = useState(null);
  const [batchForm, setBatchForm] = useState(emptyBatch);
  const [editingBatchId, setEditingBatchId] = useState(null);
  const [batchError, setBatchError] = useState("");

  const openForm = (index = null) => {
    if (index !== null) {
      const product = inventory[index];
      setNewProduct(product);
      setHasExpiration(!!product.expiration);
      setEditingIndex(index);
    } else {
      setNewProduct({
        ...emptyProduct,
        category: categories[0],
        dateAdded: new Date().toISOString().slice(0, 10),
      });
      setHasExpiration(false);
      setEditingIndex(null);
    }
    setShowForm(true);
  };

  const handleSaveProduct = async () => {
    if (!newProduct.name || !newProduct.price || !newProduct.stock) {
      alert("Please fill in required fields!");
      return;
    }

    const productToSave = {
      ...newProduct,
      price: parseFloat(newProduct.price),
      stock: parseInt(newProduct.stock, 10),
      minStock: parseInt(newProduct.minStock || 0, 10),
      expiration: hasExpiration ? newProduct.expiration : null,
      dateAdded: newProduct.dateAdded || new Date().toISOString().slice(0, 10),
    };

    if (editingIndex !== null) {
      await updateItem({ ...productToSave, id: inventory[editingIndex].id });
    } else {
      await addItem(productToSave);
    }

    setShowForm(false);
    setEditingIndex(null);
  };

  const handleDeleteProduct = async (index) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await deleteItem(inventory[index].id);
    }
  };

  const addCategory = () => {
    if (newCategory && !categories.includes(newCategory)) {
      setCategories([...categories, newCategory]);
      setNewCategory("");
    }
  };

  const deleteCategory = (cat) => {
    if (window.confirm(`Delete category "${cat}"?`)) {
      setCategories(categories.filter((category) => category !== cat));
    }
  };

  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      inventory.map((item) => ({
        "Item ID": item.id,
        Product: item.name,
        Category: item.category,
        Stock: item.stock,
        Price: item.price,
        "Total Value": item.price * item.stock,
        "Date Added": item.dateAdded ? new Date(item.dateAdded).toLocaleDateString() : "N/A",
      }))
    );
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Inventory");
    XLSX.writeFile(workbook, "inventory.xlsx");
  };

  const openBatchManager = (product) => {
    setBatchProduct(product);
    setBatchForm({
      ...emptyBatch,
      received_date: new Date().toISOString().slice(0, 10),
    });
    setEditingBatchId(null);
    setBatchError("");
  };

  const startEditBatch = (batch) => {
    setBatchForm({
      quantity_received: String(batch.quantityReceived),
      received_date: batch.receivedDate,
      reference: batch.reference,
    });
    setEditingBatchId(batch.id);
    setBatchError("");
  };

  const resetBatchForm = () => {
    setBatchForm({
      ...emptyBatch,
      received_date: new Date().toISOString().slice(0, 10),
    });
    setEditingBatchId(null);
  };

  const handleSaveBatch = async () => {
    if (!batchProduct) {
      return;
    }

    try {
      setBatchError("");
      const payload = {
        quantity_received: Number(batchForm.quantity_received),
        received_date: batchForm.received_date,
        reference: batchForm.reference || null,
      };

      if (editingBatchId) {
        await updateBatch(batchProduct.id, editingBatchId, payload);
      } else {
        await addBatch(batchProduct.id, payload);
      }

      const refreshed = inventory.find((item) => item.id === batchProduct.id);
      setBatchProduct(refreshed || batchProduct);
      resetBatchForm();
    } catch (error) {
      const validationErrors = error.response?.data?.errors;
      const firstValidationError = validationErrors ? Object.values(validationErrors)[0]?.[0] : null;
      setBatchError(firstValidationError || error.response?.data?.message || "Failed to save FIFO batch.");
    }
  };

  const handleDeleteBatch = async (batchId) => {
    if (!batchProduct) {
      return;
    }

    try {
      setBatchError("");
      await deleteBatch(batchProduct.id, batchId);
      const refreshed = inventory.find((item) => item.id === batchProduct.id);
      setBatchProduct(refreshed || batchProduct);
      if (editingBatchId === batchId) {
        resetBatchForm();
      }
    } catch (error) {
      const validationErrors = error.response?.data?.errors;
      const firstValidationError = validationErrors ? Object.values(validationErrors)[0]?.[0] : null;
      setBatchError(firstValidationError || error.response?.data?.message || "Failed to delete FIFO batch.");
    }
  };

  const selectedProduct = useMemo(
    () => inventory.find((item) => item.id === batchProduct?.id) || batchProduct,
    [inventory, batchProduct]
  );

  return (
    <section className="inventory-section">
      <div className="section-header-row">
        <div>
          <h3>Inventory</h3>
          <p>Manage products, monitor stock, and maintain FIFO batches.</p>
        </div>
        <div className="section-header-meta">
          <span className="summary-chip">{inventory.length} listed products</span>
        </div>
      </div>
      <div className="inventory-actions">
        <button className="add-btn" type="button" onClick={() => openForm(null)}>+ Add New Product</button>
        <button className="manage-btn" type="button" onClick={() => setShowCategoryManager(true)}>Manage Categories</button>
        <button className="export-btn" type="button" onClick={exportExcel}>Export to Excel</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Item ID</th>
            <th>Product</th>
            <th>SKU</th>
            <th>Category</th>
            <th>Supplier</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Min Stock</th>
            <th>Expiration</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {inventory.length === 0 ? (
            <tr>
              <td colSpan="10" className="empty-state">No products found in inventory.</td>
            </tr>
          ) : inventory.map((item, index) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.sku || "N/A"}</td>
              <td>{item.category || "N/A"}</td>
              <td>{item.supplier || "N/A"}</td>
              <td>PHP {Number(item.price || 0).toLocaleString()}</td>
              <td><span className={`stock-pill ${Number(item.stock) <= Number(item.minStock || 0) ? "low" : "ok"}`}>{item.stock}</span></td>
              <td>{item.minStock || 0}</td>
              <td>{item.expiration || "N/A"}</td>
              <td>
                <div className="action-buttons">
                  <button className="edit-btn" type="button" onClick={() => openForm(index)}>Edit</button>
                  <button className="manage-btn" type="button" onClick={() => openBatchManager(item)}>FIFO</button>
                  <button className="delete-btn" type="button" onClick={() => handleDeleteProduct(index)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showForm ? (
        <div className="popup-overlay">
          <div className="popup-box">
            <h3>{editingIndex !== null ? "Edit Product" : "Add New Product"}</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Product Name</label>
                <input type="text" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>SKU</label>
                <input type="text" value={newProduct.sku} onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}>
                  {categories.map((cat, index) => (
                    <option key={index} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Supplier</label>
                <input type="text" value={newProduct.supplier} onChange={(e) => setNewProduct({ ...newProduct, supplier: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Stock Quantity</label>
                <input type="number" value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Minimum Stock</label>
                <input type="number" value={newProduct.minStock} onChange={(e) => setNewProduct({ ...newProduct, minStock: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Price (PHP)</label>
                <input type="number" step="0.01" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} required />
              </div>
              <div className="form-group checkbox-group">
                <label>
                  <input type="checkbox" checked={hasExpiration} onChange={(e) => setHasExpiration(e.target.checked)} />
                  Has Expiration?
                </label>
              </div>
              {hasExpiration ? (
                <div className="form-group">
                  <label>Expiration Date</label>
                  <input type="date" value={newProduct.expiration || ""} onChange={(e) => setNewProduct({ ...newProduct, expiration: e.target.value })} />
                </div>
              ) : null}
            </div>
            <div className="form-actions">
              <button className="save-btn" type="button" onClick={handleSaveProduct}>Save</button>
              <button className="close-btn" type="button" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        </div>
      ) : null}

      {showCategoryManager ? (
        <div className="popup-overlay">
          <div className="popup-box">
            <h3>Manage Categories</h3>
            <div className="category-list">
              {categories.map((cat, index) => (
                <div key={index} className="category-item">
                  <span>{cat}</span>
                  <button className="delete-btn" type="button" onClick={() => deleteCategory(cat)}>Delete</button>
                </div>
              ))}
            </div>
            <div className="add-category">
              <input type="text" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="New category name" />
              <button className="add-btn" type="button" onClick={addCategory}>Add Category</button>
            </div>
            <div className="form-actions">
              <button className="close-btn" type="button" onClick={() => setShowCategoryManager(false)}>Close</button>
            </div>
          </div>
        </div>
      ) : null}

      {selectedProduct ? (
        <div className="popup-overlay">
          <div className="popup-box">
            <h3>FIFO Batches: {selectedProduct.name}</h3>
            {batchError ? <p className="error-message">{batchError}</p> : null}
            <div className="form-grid">
              <div className="form-group">
                <label>Quantity Received</label>
                <input
                  type="number"
                  value={batchForm.quantity_received}
                  onChange={(e) => setBatchForm({ ...batchForm, quantity_received: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Received Date</label>
                <input
                  type="date"
                  value={batchForm.received_date}
                  onChange={(e) => setBatchForm({ ...batchForm, received_date: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Reference</label>
                <input
                  type="text"
                  value={batchForm.reference}
                  onChange={(e) => setBatchForm({ ...batchForm, reference: e.target.value })}
                />
              </div>
            </div>
            <div className="form-actions">
              <button className="save-btn" type="button" onClick={handleSaveBatch}>
                {editingBatchId ? "Update Batch" : "Add Batch"}
              </button>
              <button className="close-btn" type="button" onClick={resetBatchForm}>Clear</button>
              <button className="close-btn" type="button" onClick={() => setBatchProduct(null)}>Close</button>
            </div>

            <table style={{ marginTop: 20 }}>
              <thead>
                <tr>
                  <th>Batch ID</th>
                  <th>Received Date</th>
                  <th>Received</th>
                  <th>Remaining</th>
                  <th>Reference</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {(selectedProduct.inventoryBatches || []).length === 0 ? (
                  <tr>
                    <td colSpan="6" className="empty-state">No FIFO batches added for this product yet.</td>
                  </tr>
                ) : (selectedProduct.inventoryBatches || []).map((batch) => (
                  <tr key={batch.id}>
                    <td>{batch.id}</td>
                    <td>{batch.receivedDate}</td>
                    <td>{batch.quantityReceived}</td>
                    <td>{batch.quantityRemaining}</td>
                    <td>{batch.reference || "N/A"}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="edit-btn" type="button" onClick={() => startEditBatch(batch)}>Edit</button>
                        <button className="delete-btn" type="button" onClick={() => handleDeleteBatch(batch.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default Inventory;
