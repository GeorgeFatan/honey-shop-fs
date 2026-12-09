import "../HomePage.css";
import "../ContactUs.css";
import { PRODUCTS, type HoneyCategory } from "../components/Products";
import { useState } from "react";

// adaugam categoriile de miere pt filtrare
const categories: { value: HoneyCategory; label: string }[] = [
  { value: "poliflora", label: "Miere Polifloră" },
  { value: "salcam", label: "Miere de Salcâm" },
  { value: "nuca", label: "Miere cu Nucă" },
  { value: "toate", label: "Toate tipurile de miere" },
];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] =
    useState<HoneyCategory>("toate"); // initial selectam toate categoriile de miere

  const filteredProducts =
    selectedCategory === "toate"
      ? PRODUCTS
      : PRODUCTS.filter(
          (product) => product.honeyCategory === selectedCategory,
        );
  // filtram produsele in functie de categoria selectata, daca este "toate" afisam toate produsele, altfel afisam doar produsele din categoria selectata

  // state-ul cantitatii de miere selectate pentru fiecare produs
  const [quantity, setQuantity] = useState<Record<number, number>>({});

  const updateQuantity = (productId: number, delta: number) => {
    setQuantity((prevQuantities) => {
      const currentQuantity = prevQuantities[productId] ?? 0;
      const nextQuantity = Math.max(0, currentQuantity + delta);

      if (nextQuantity === 0) {
        const updatedQuantity = { ...prevQuantities };
        delete updatedQuantity[productId];
        return updatedQuantity;
      }

      return {
        ...prevQuantities,
        [productId]: nextQuantity,
      };
    });
  };

  const selectedBorcane = PRODUCTS.filter(
    (product) => (quantity[product.id] ?? 0) > 0,
  );

  const totalBorcane = selectedBorcane.reduce(
    (sum, product) => sum + (quantity[product.id] ?? 0),
    0,
  );

  const whatsAppMessage = `Bună! Aș dori să comand următoarele produse de la Bogdan Miere: ${selectedBorcane
    .map((product) => `${quantity[product.id]} x ${product.honeyTitle}`)
    .join(", ")}. Total borcane: ${totalBorcane}.`;

  return (
    <div className="home-container">
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="title-wrapper">
          <h1 className="hero-title">
            Bogdan Miere – Miere proaspata din Mărginimea Sibiului
          </h1>
          <p className="hero-description">
            Miere naturală, direct din stupii noștri, produsă cu grijă în inima
            Sibiului.
          </p>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="products-section">
        <div className="subtitle-wrapper">
          <h2 className="section-title">Produsele Noastre</h2>
        </div>

        <div className="filter-buttons">
          {categories.map((category) => (
            <button
              key={category.value}
              className={`filter-btn ${selectedCategory === category.value ? "active" : ""}`}
              onClick={() => setSelectedCategory(category.value)}
            >
              {category.label}
            </button>
          ))}
        </div>
        <div className="product-grid">
          {filteredProducts.map((product) => {
            const formattedWeight =
              product.weight >= 1
                ? `${product.weight}Kg`
                : `${product.weight * 1000}g`;

            const currentQty = quantity[product.id] ?? 0;

            return (
              <div className="product-card" key={product.id}>
                <span
                  className="natural-badge"
                  title="Miere naturală, fără aditivi sau conservanți, obținută direct din stupii noștri."
                >
                  🍯 100% Natural {formattedWeight}
                </span>
                <img
                  src={product.image}
                  alt={product.honeyTitle}
                  loading="eager"
                />
                <h3>{product.honeyTitle}</h3>
                <p>{product.description}</p>

                <div className="quantity-controls">
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.id, -1)}
                    disabled={currentQty === 0}
                  >
                    -
                  </button>

                  <span>{currentQty}</span>

                  <button
                    type="button"
                    onClick={() => updateQuantity(product.id, 1)}
                  >
                    +
                  </button>
                </div>

                <a
                  className="quick-order-button"
                  href={`https://wa.me/40712345678?text=${encodeURIComponent(product.whatsappText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Comandă la telefon
                </a>
              </div>
            );
          })}
        </div>
      </section>
      {totalBorcane > 0 && (
        <div className="floating-cart-bar">
          <span>
            🛒 <strong>{totalBorcane}</strong>{" "}
            {totalBorcane === 1 ? "borcan selectat" : "borcane selectate"}
          </span>
          <div className="floating-cart-actions">
            <button
              type="button"
              className="clear-cart-button"
              onClick={() => setQuantity({})}
            >
              Golește
            </button>
            <a
              className="quick-order-button"
              href={`https://wa.me/40712345678?text=${encodeURIComponent(whatsAppMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Trimite comanda pe WhatsApp
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
