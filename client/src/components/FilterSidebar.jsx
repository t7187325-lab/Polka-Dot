import { useState, useEffect } from "react";
import { getCategories } from "../services/productService";

function FilterSidebar({ filters, onChange }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error);
  }, []);

  const { category, minPrice, maxPrice, onSale } = filters;

  return (
    <aside className="filter-sidebar">
      <h3>Filter</h3>

      <div className="filter-group">
        <label>Category</label>
        <select value={category} onChange={(e) => onChange({ ...filters, category: e.target.value })}>
          <option value="">All</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Min Price</label>
        <input type="number" value={minPrice} onChange={(e) => onChange({ ...filters, minPrice: e.target.value })} />
      </div>

      <div className="filter-group">
        <label>Max Price</label>
        <input type="number" value={maxPrice} onChange={(e) => onChange({ ...filters, maxPrice: e.target.value })} />
      </div>

      <div className="filter-group">
        <label>
          <input type="checkbox" checked={onSale} onChange={(e) => onChange({ ...filters, onSale: e.target.checked })} />
          On Sale Only
        </label>
      </div>

      <button onClick={() => onChange({ category: "", minPrice: "", maxPrice: "", onSale: false })}>
        Clear Filters
      </button>
    </aside>
  );
}

export default FilterSidebar;