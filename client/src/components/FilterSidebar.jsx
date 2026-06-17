import { useState, useEffect } from "react";
import { getCategories } from "../services/productService";

const MIN = 0;
const MAX = 2000;

function FilterSidebar({ filters, onChange }) {
  const [categories, setCategories] = useState([]);
  const [activeThumb, setActiveThumb] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error);
  }, []);

  const { category, minPrice, maxPrice, onSale } = filters;
  const min = Number(minPrice) || MIN;
  const max = Number(maxPrice) || MAX;

  const leftPercent = ((min - MIN) / (MAX - MIN)) * 100;
  const rightPercent = ((max - MIN) / (MAX - MIN)) * 100;

  const hasActiveFilters = category || minPrice || maxPrice || onSale;

  const handleClear = () => {
    setActiveThumb(null);
    onChange({ category: "", minPrice: "", maxPrice: "", onSale: false });
  };

  return (
    <aside className="filter-sidebar">
      <button className="filter-toggle" onClick={() => setOpen(!open)}>
        <span>&#9776;&nbsp; Filter</span>
        {hasActiveFilters && <span className="filter-dot" />}
      </button>

      {open && (
        <div className="filter-panel">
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
            <label>Price Range</label>
            <div className="price-range-display">
              <span>&#8362;{min}</span>
              <span>&#8362;{max}</span>
            </div>
            <div className="price-range-track">
              <div
                className="price-range-fill"
                style={{ left: `${leftPercent}%`, width: `${rightPercent - leftPercent}%` }}
              />
              <input
                type="range"
                min={MIN} max={MAX} step={10}
                value={min}
                style={{ zIndex: activeThumb === 'min' || min >= max - 10 ? 5 : 3 }}
                onMouseDown={() => setActiveThumb('min')}
                onTouchStart={() => setActiveThumb('min')}
                onChange={(e) => {
                  const val = Math.min(Number(e.target.value), max - 10);
                  onChange({ ...filters, minPrice: val });
                }}
              />
              <input
                type="range"
                min={MIN} max={MAX} step={10}
                value={max}
                style={{ zIndex: activeThumb === 'max' ? 5 : 3 }}
                onMouseDown={() => setActiveThumb('max')}
                onTouchStart={() => setActiveThumb('max')}
                onChange={(e) => {
                  const val = Math.max(Number(e.target.value), min + 10);
                  onChange({ ...filters, maxPrice: val });
                }}
              />
            </div>
          </div>

          <div className="filter-group">
            <label>
              <input type="checkbox" checked={onSale} onChange={(e) => onChange({ ...filters, onSale: e.target.checked })} />
              &nbsp;On Sale Only
            </label>
          </div>

          {hasActiveFilters && (
            <button className="btn-clear" onClick={handleClear}>Clear Filters</button>
          )}
        </div>
      )}
    </aside>
  );
}

export default FilterSidebar;
