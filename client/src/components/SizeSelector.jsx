function SizeSelector({ selected, onSelect, sizes = [] }) {
  return (
    <div className="size-selector">
      <label>Size</label>
      <div className="size-options">
        {sizes.map((s) => (
          <button
            key={s.size}
            type="button"
            className={`size-btn ${selected === s.size ? "active" : ""} ${s.stock === 0 ? "out-of-stock" : ""}`}
            onClick={() => s.stock > 0 && onSelect(s.size)}
            disabled={s.stock === 0}
          >
            {s.size}
            {s.stock === 1 && <span className="last-in-stock"> - אחרון!</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SizeSelector;