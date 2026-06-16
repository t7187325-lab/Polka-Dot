const SIZES = ["XXS", "XS", "S", "M", "L", "XL", "XXL"];

function SizeSelector({ selected, onSelect }) {
  return (
    <div className="size-selector">
      <label>Size</label>
      <div className="size-options">
        {SIZES.map((size) => (
          <button
            key={size}
            type="button"
            className={`size-btn ${selected === size ? "active" : ""}`}
            onClick={() => onSelect(size)}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SizeSelector;