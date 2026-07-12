import {Link} from 'react-router-dom';

const normalizeImageUrl = (url) => {
    if (!url) return null;
    const filename = url.replace(/\\/g, '/').split('/').filter(Boolean).pop();
    return `/images/${filename}`;
};

const ProductCard = ({ product }) => {
    const { id, name, price, discount_percent, images, category } = product;
    const mainImage = normalizeImageUrl(images?.find(img => img.is_main)?.image_url || images?.[0]?.image_url || null);
    const discountedPrice = discount_percent > 0 ? (price * (1 - discount_percent / 100)).toFixed(2) : null;
    return (
        <Link to={`/product/${id}`} className="product-card">
            <div className="product-image">
                {mainImage ? <img src={mainImage} alt={name} /> : <div className="placeholder">No Image</div>}
                {discount_percent > 0 && (
                    <span className="discount-badge">{discount_percent}% OFF</span>
                )}
            </div>
            <div className="product-info">
                <span className="product-category">{category}</span>
                <h3 className="product-title">{name}</h3>
                <div className="product-price">
                    {discountedPrice ? (
                        <>
                            <span className="original-price">₪{parseFloat(price).toFixed(2)}</span>
                            <span className="discounted-price">₪{discountedPrice}</span>
                        </>
                    ) : (
                        <span className="price">₪{parseFloat(price).toFixed(2)}</span>
                    )}
                </div>
            </div>
        </Link>
    );
}

export default ProductCard;