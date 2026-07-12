import { useState } from "react";

const normalizeImageUrl = (url) => {
    if (!url) return null;
    const filename = url.replace(/\\/g, '/').split('/').filter(Boolean).pop();
    return `/images/${filename}`;
};

function ImageGallery({ images = [], title = "" }) {
    const [selectedImage, setSelectedImage] = useState(0);

    if (!images.length) {
        return <div className="image-gallery placeholder">No Images Available</div>;
    }

    return (
        <div className="image-gallery">
            <img
                className="gallery-main"
                src={normalizeImageUrl(images[selectedImage].image_url)}
                alt={title}
            />
            {images.length > 1 && (
                <div className="image-thumbnails">
                    {images.map((img, index) => (
                        <img
                            key={img.id || index}
                            className={`thumbnail ${index === selectedImage ? "active" : ""}`}
                            src={normalizeImageUrl(img.image_url)}
                            alt={`${title} ${index + 1}`}
                            onClick={() => setSelectedImage(index)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default ImageGallery;