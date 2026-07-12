import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/productService";
import ImageGallery from "../components/ImageGallery";
import SizeSelector from "../components/SizeSelector";
import ReviewCard from "../components/ReviewCard";
import useCart from "../hooks/useCart";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getProductById(id).then(setProduct).catch(console.error);
  }, [id]);

  if (!product) return <><p className="loading">Loading...</p></>;

  const hasColors = product.colors?.length > 0;
  const imagesForColor = hasColors && selectedColor
    ? (product.images?.filter(img => img.color_name === selectedColor) || [])
    : (product.images || []);
  const displayImages = imagesForColor.length > 0 ? imagesForColor : (product.images || []);
  const sizesForColor = hasColors
    ? (product.sizes?.filter(s => s.color_name === selectedColor) || [])
    : (product.sizes || []);
  const selectedSizeData = sizesForColor.find(s => s.size === selectedSize);
  const maxStock = selectedSizeData?.stock || 0;

  const handleAddToCart = () => {
    if (!selectedSize) return setMessage("Please select a size.");
    if (product.colors?.length > 0 && !selectedColor) return setMessage("Please select a color.");
    if (quantity > maxStock) return setMessage(`Only ${maxStock} items left in stock.`);
    addToCart(product, selectedSize, selectedColor, quantity);
    setMessage("Added to cart!");
  };

  return (
    <>
      <main className="product-details">
        <ImageGallery images={displayImages} title={product.name} />

        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="product-description">{product.description}</p>

         <div className="product-price">
  {product.discount_percent > 0 ? (
    <>
      <span className="original-price">
        ₪{Number(product.price).toFixed(2)}
      </span>

      <span className="discounted-price">
        ₪{(
          Number(product.price) *
          (1 - Number(product.discount_percent) / 100)
        ).toFixed(2)}
      </span>
    </>
  ) : (
    <span className="price">
      ₪{Number(product.price).toFixed(2)}
    </span>
  )}
</div>

          {hasColors && (
            <div className="color-selector">
              <label>Color</label>
              <div className="color-options">
                {product.colors.map((color) => (
                  <button
                    key={color.color_name}
                    type="button"
                    className={`color-btn ${selectedColor === color.color_name ? "active" : ""}`}
                    onClick={() => { setSelectedColor(color.color_name); setSelectedSize(""); setQuantity(1); }}
                    title={color.color_name}
                  >
                    {color.color_hex && (
                      <span style={{ background: color.color_hex, width: 20, height: 20, borderRadius: "50%", display: "inline-block", border: "1px solid rgba(0,0,0,0.15)", flexShrink: 0 }} />
                    )}
                    <span>{color.color_name}</span>
                  </button>
                ))}
              </div>
              {selectedColor && <p style={{fontSize:"0.8rem",color:"var(--text-light)",marginTop:"0.4rem"}}>{selectedColor}</p>}
            </div>
          )}

          {(!hasColors || selectedColor) && (
            <SizeSelector
              selected={selectedSize}
              onSelect={(size) => { setSelectedSize(size); setQuantity(1); }}
              sizes={sizesForColor}
            />
          )}
          {hasColors && !selectedColor && (
            <p style={{fontSize:"0.85rem",color:"var(--text-light)",marginBottom:"1.5rem"}}>בחר צבע תחילה</p>
          )}

          <div className="quantity-selector">
            <label>Quantity</label>
            {!selectedSize ? (
              <p style={{ fontSize: "0.85rem", color: "var(--text-light)" }}>Select a size first</p>
            ) : (
              <div className="quantity-controls">
                <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>-</button>
                <span>{quantity}</span>
                <button type="button" onClick={() => setQuantity((q) => Math.min(maxStock, q + 1))}>+</button>
              </div>
            )}
            {selectedSize && <p style={{ fontSize: "0.75rem", color: "var(--text-light)", marginTop: "0.3rem" }}>{maxStock} in stock</p>}
          </div>

          <button className="btn-primary" onClick={handleAddToCart}>Add to Cart</button>
          {message && <p className="cart-message">{message}</p>}
        </div>
      </main>

      {product.reviews?.length > 0 && (
        <section className="reviews-section">
          <h2>Reviews</h2>
          {product.reviews.map((review, i) => (
            <ReviewCard key={i} review={review} />
          ))}
        </section>
      )}

    </>
  );
}
