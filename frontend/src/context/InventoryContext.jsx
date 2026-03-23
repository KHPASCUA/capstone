import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const InventoryContext = createContext();

const REQUEST_CONFIG = {
  headers: {
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
};

const mapProduct = (product) => ({
  id: product.id,
  name: product.name,
  sku: product.sku || "",
  category: product.category || "Uncategorized",
  supplier: product.supplier || "",
  stock: Number(product.stock || 0),
  minStock: Number(product.min_stock || 0),
  price: Number(product.price || 0),
  expiration: product.expiration ? String(product.expiration).slice(0, 10) : "",
  dateAdded: product.date_added ? String(product.date_added).slice(0, 10) : "",
  inventoryBatches: (product.inventory_batches || []).map((batch) => ({
    id: batch.id,
    quantityReceived: Number(batch.quantity_received || 0),
    quantityRemaining: Number(batch.quantity_remaining || 0),
    receivedDate: batch.received_date ? String(batch.received_date).slice(0, 10) : "",
    reference: batch.reference || "",
  })),
});

const toPayload = (product) => ({
  name: product.name,
  sku: product.sku || null,
  category: product.category || null,
  supplier: product.supplier || null,
  stock: Number(product.stock || 0),
  min_stock: Number(product.minStock || 0),
  price: Number(product.price || 0),
  expiration: product.expiration || null,
  date_added: product.dateAdded || null,
});

export function InventoryProvider({ children }) {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchInventory = async () => {
    setLoading(true);

    try {
      const response = await axios.get("/api/products", REQUEST_CONFIG);
      setInventory((response.data ?? []).map(mapProduct));
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const addItem = async (product) => {
    const response = await axios.post("/api/products", toPayload(product), REQUEST_CONFIG);
    setInventory((prev) => [...prev, mapProduct(response.data)]);
    return response.data;
  };

  const updateItem = async (product) => {
    const response = await axios.put(`/api/products/${product.id}`, toPayload(product), REQUEST_CONFIG);
    const mapped = mapProduct(response.data);
    setInventory((prev) => prev.map((item) => (item.id === mapped.id ? mapped : item)));
    return mapped;
  };

  const deleteItem = async (id) => {
    await axios.delete(`/api/products/${id}`, REQUEST_CONFIG);
    setInventory((prev) => prev.filter((item) => item.id !== id));
  };

  const addBatch = async (productId, batch) => {
    await axios.post(`/api/products/${productId}/batches`, batch, REQUEST_CONFIG);
    await fetchInventory();
  };

  const updateBatch = async (productId, batchId, batch) => {
    await axios.put(`/api/products/${productId}/batches/${batchId}`, batch, REQUEST_CONFIG);
    await fetchInventory();
  };

  const deleteBatch = async (productId, batchId) => {
    await axios.delete(`/api/products/${productId}/batches/${batchId}`, REQUEST_CONFIG);
    await fetchInventory();
  };

  return (
    <InventoryContext.Provider value={{ inventory, setInventory, loading, fetchInventory, addItem, updateItem, deleteItem, addBatch, updateBatch, deleteBatch }}>
      {children}
    </InventoryContext.Provider>
  );
}
