import "../HomePage.css";
import { PRODUCTS, type HoneyCategory } from "../components/Products";
import { useEffect, useState } from "react";

// adaugam categoriile de miere pt filtrare
const categories: { value: HoneyCategory; label: string }[] = [
  { value: "poliflora", label: "Miere Polifloră" },
  { value: "salcam", label: "Miere de Salcâm" },
  { value: "nuca", label: "Miere cu Nucă" },
  { value: "toate", label: "Toate tipurile de miere" },
];

const CART_STORAGE_KEY = "bogdan_miere_cart_v1";

const loadInitialCart = (): Record<number, number> => {
  try {
    const saved = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) return {};

    const parsed: unknown = JSON.parse(saved);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }

    const sanitized: Record<number, number> = {};
    for (const [key, value] of Object.entries(parsed)) {
      const id = Number(key);
      if (
        Number.isInteger(id) &&
        typeof value === "number" &&
        Number.isFinite(value) &&
        value > 0
      ) {
        sanitized[id] = Math.floor(value);
      }
    }

    return sanitized;
  } catch {
    return {};
  }
};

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

  // state-ul cantitatii de miere selectate pentru fiecare produs, initializat din localStorage
  const [quantity, setQuantity] =
    useState<Record<number, number>>(loadInitialCart);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      if (Object.keys(quantity).length === 0) {
        window.localStorage.removeItem(CART_STORAGE_KEY);
        return;
      }
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(quantity));
    } catch {
      // Ignoram erorile de storage (ex. mod privat restrictiv)
    }
  }, [quantity]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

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

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsAppMessage);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = whatsAppMessage;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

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
              type="button"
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
                  Comandă un borcan de miere pe WhatsApp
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
              className="copy-cart-button"
              onClick={handleCopyMessage}
            >
              {copied ? "Copiat ✓" : "Copiază mesajul"}
            </button>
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
              Trimite comanda de X borcane pe WhatsApp
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
