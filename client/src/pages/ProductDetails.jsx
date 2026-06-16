import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/productService";
import ImageGallery from "../components/ImageGallery";
import SizeSelector from "../components/SizeSelector";
import ReviewCard from "../components/ReviewCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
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

  if (!product) return <><Navbar /><p className="loading">Loading...</p><Footer /></>;

  const handleAddToCart = () => {
    if (!selectedSize) return setMessage("Please select a size.");
    if (product.colors?.length > 0 && !selectedColor) return setMessage("Please select a color.");
    addToCart(product, selectedSize, selectedColor, quantity);
    setMessage("Added to cart!");
  };

  return (
    <>
      <Navbar />
      <main className="product-details">
        <ImageGallery images={product.images || (product.image ? [product.image] : [])} title={product.title} />

        <div className="product-info">
          <h1>{product.title}</h1>
          <p className="product-description">{product.description}</p>

          <div className="product-price">
            {product.discount_percent > 0 ? (
              <>
                <span className="original-price">₪{product.price.toFixed(2)}</span>
                <span className="discounted-price">
                  ₪{(product.price * (1 - product.discount_percent / 100)).toFixed(2)}
                </span>
              </>
            ) : (
              <span className="price">₪{product.price.toFixed(2)}</span>
            )}
          </div>

          <SizeSelector selected={selectedSize} onSelect={setSelectedSize} sizes={product.sizes || []} />

          {product.colors?.length > 0 && (
            <div className="color-selector">
              <label>Color</label>
              <div className="color-options">
                {product.colors.map((color) => (
                  <button
                    key={color.color_name}
                    type="button"
                    className={`color-btn ${selectedColor === color.color_name ? "active" : ""}`}
                    onClick={() => setSelectedColor(color.color_name)}
                    title={color.color_name}
                  >
                    {color.color_hex
                      ? <span style={{ background: color.color_hex, width: 24, height: 24, borderRadius: "50%", display: "inline-block", border: "2px solid #ccc" }} />
                      : color.color_name
                    }
                  </button>
                ))}
              </div>
              {selectedColor && <p>Selected: {selectedColor}</p>}
            </div>
          )}

          <div className="quantity-selector">
            <label>Quantity</label>
            <div className="quantity-controls">
              <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>-</button>
              <span>{quantity}</span>
              <button type="button" onClick={() => setQuantity((q) => q + 1)}>+</button>
            </div>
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

      <Footer />
    </>
  );
}
