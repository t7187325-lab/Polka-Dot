import {Link} from 'react-router-dom';

const ProductCard = ({ product }) => {
    const{id,title, price, discountPercent, image,category} = product;
    const discountedPrice = discountPercent ? (price * (1 - discountPercent / 100)).toFixed(2) : null;
    return (
        <Link to={`/product/${id}`} className="product-card">
            <div className="product-image">
                {image ? <img src={image} alt={title} /> : <div className="placeholder">No Image</div>}
                {discountPercent && (
                    <span className="discount-badge">{discountPercent}% OFF</span>
                )}
            </div>
            <div className="product-info">
                <span className="product-category">{category}</span>
                <h3 className="product-title">{title}</h3>
                <div className="product-price">
                    {discountedPrice ? (
                        <>
                            <span className="original-price">₪{price.toFixed(2)}</span>
                            <span className="discounted-price">₪{discountedPrice}</span>
                        </>
                    ) : (
                        <span className="price">₪{price.toFixed(2)}</span>
                    )}
                </div>
            </div>
        </Link>
    );
}

export default ProductCard;