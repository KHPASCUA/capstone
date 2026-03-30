import React from "react";
import "./Catalog.css";

const productList = [
  { name: "Premium Kibble", price: "12.99", tag: "Food" },
  { name: "Organic Treats", price: "7.50", tag: "Food" },
  { name: "Spa Wash", price: "25.00", tag: "Grooming" },
  { name: "Nail Trim", price: "15.00", tag: "Grooming" },
  { name: "Plush Toys", price: "9.99", tag: "Toys" },
  { name: "Training Pads", price: "16.40", tag: "Supplies" },
];

const services = [
  { name: "Veterinary Consultation", price: "35.00", desc: "General wellness & check-up" },
  { name: "Grooming Package", price: "45.00", desc: "Wash, dry, nail trim, ear clean" },
  { name: "Pet Hotel - Standard", price: "30.00 / night", desc: "Standard suite with daily play" },
  { name: "Pet Hotel - Deluxe", price: "50.00 / night", desc: "Large suite, webcam, extra play" },
];

const Catalog = () => (
  <div className="catalog-page">
    <header className="catalog-hero">
      <div>
        <p className="eyebrow">Pawesome Retreat Inc.</p>
        <h1>Products & Services</h1>
        <p className="lede">Browse prices for retail items, veterinary care, grooming, and hotel stays.</p>
      </div>
    </header>

    <section className="catalog-section">
      <h2>Retail Products</h2>
      <div className="catalog-grid">
        {productList.map((p) => (
          <div key={p.name} className="catalog-card">
            <div className="pill">{p.tag}</div>
            <h3>{p.name}</h3>
            <p className="price">${Number(p.price).toFixed(2)}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="catalog-section">
      <h2>Services & Rates</h2>
      <div className="catalog-grid">
        {services.map((s) => (
          <div key={s.name} className="catalog-card">
            <h3>{s.name}</h3>
            <p className="price">${s.price}</p>
            <p className="desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export default Catalog;
