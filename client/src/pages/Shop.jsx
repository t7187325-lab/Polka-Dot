import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getAllProducts, getProductsByCategory, getProductsByPriceRange, getDiscountedProducts } from "../services/productService";
import FilterSidebar from "../components/FilterSidebar";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "",
    minPrice: "",
    maxPrice: "",
    onSale: searchParams.get("sale") === "true",
  });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    let request;
    if (filters.onSale) {
      request = getDiscountedProducts();
    } else if (filters.category) {
      request = getProductsByCategory(filters.category);
    } else if (filters.minPrice && filters.maxPrice) {
      request = getProductsByPriceRange(filters.minPrice, filters.maxPrice);
    } else {
      request = getAllProducts();
    }
    request
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <>
      <Navbar />
      <main className="shop-page">
        <FilterSidebar filters={filters} onChange={setFilters} />
        <div className="shop-content">
          {loading ? (
            <p>Loading...</p>
          ) : products.length === 0 ? (
            <p>No products found.</p>
          ) : (
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
