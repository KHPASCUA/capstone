import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const SalesContext = createContext();

const REQUEST_CONFIG = {
  headers: {
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
};

export function SalesProvider({ children }) {
  const [sales, setSales] = useState([]);

  const fetchSales = async () => {
    const response = await axios.get("/api/billings", REQUEST_CONFIG);
    setSales(response.data ?? []);
  };

  useEffect(() => {
    fetchSales().catch((error) => {
      console.error("Failed to load sales:", error);
    });
  }, []);

  const recordSale = async ({ userId, order, total, description }) => {
    const response = await axios.post(
      "/api/billings",
      {
        user_id: userId,
        billing_type: "product_sale",
        amount: total,
        items: order.map((item) => ({
          product_id: item.id,
          name: item.name,
          price: Number(item.price),
          quantity: Number(item.qty || 1),
        })),
        description: description || "Retail product sale",
        status: "paid",
        billing_date: new Date().toISOString().slice(0, 10),
      },
      REQUEST_CONFIG
    );

    setSales((prev) => [response.data, ...prev]);
    return response.data;
  };

  const deleteSale = async (id) => {
    await axios.delete(`/api/billings/${id}`, REQUEST_CONFIG);
    setSales((prev) => prev.filter((sale) => sale.id !== id));
  };

  return (
    <SalesContext.Provider value={{ sales, recordSale, deleteSale, fetchSales }}>
      {children}
    </SalesContext.Provider>
  );
}
