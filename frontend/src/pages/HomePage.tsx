import "../HomePage.css";
import "../ContactUs.css";
import { PRODUCTS, type HoneyCategory } from "../components/Products";
import { useState } from "react"; 


  // adaugam categoriile de miere pt filtrare
  const categories: {value: HoneyCategory, label: string}[] =[
    {value: "poliflora", label: "Miere Polifloră"},
    {value: "salcam", label: "Miere de Salcâm"},
    {value: "nuca", label: "Miere cu Nucă"},
    {value: "toate", label: "Toate tipurile de miere"}
  ]

export default function HomePage() {

  const [selectedCategory, setSelectedCategory] = useState<HoneyCategory>("toate"); // initial selectam toate categoriile de miere

  const filteredProducts = selectedCategory === "toate" 
  ? PRODUCTS 
  : PRODUCTS.filter((product) => product.honeyCategory === selectedCategory); 
  // filtram produsele in functie de categoria selectata, daca este "toate" afisam toate produsele, altfel afisam doar produsele din categoria selectata
  

  


  return (
    <div className="home-container">
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="title-wrapper">
<h1 className="hero-title">
          Bogdan Miere – Miere proaspata din Mărginimea Sibiului
        </h1>
        <p className="hero-description">
          Miere naturală, direct din stupii noștri, produsă cu grijă în inima Sibiului.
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
              product.weight >= 1 ? `${product.weight}Kg` : `${product.weight * 1000}g`;

            return (
              <div className="product-card" key={product.id}>
                <span
                  className="natural-badge"
                  title="Miere naturală, fără aditivi sau conservanți, obținută direct din stupii noștri."
                >
                  🍯 100% Natural {formattedWeight}
                </span>
                <img src={product.image} alt={product.honeyTitle} loading="eager" />
                <h3>{product.honeyTitle}</h3>
                <p>{product.description}</p>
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
    </div>
  );
}