import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getDiscountedProducts, getCategories } from "../services/productService";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  const [discounted, setDiscounted] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getDiscountedProducts().then(setDiscounted).catch(console.error);
    getCategories().then(setCategories).catch(console.error);
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <section className="hero">
          <h1>Welcome to Polka Dot</h1>
          <p>Your favorite fashion store</p>
          <Link to="/shop" className="btn-primary">Shop Now</Link>
        </section>

        <section className="section">
          <h2>On Sale</h2>
          <div className="products-grid">
            {discounted.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Categories</h2>
          <div className="categories-grid">
            {categories.map((c) => (
              <Link key={c.id} to={`/shop?category=${c.name}`} className="category-card">
                {c.name}
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
