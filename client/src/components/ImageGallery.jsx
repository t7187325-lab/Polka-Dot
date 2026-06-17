import { useState } from "react";

function ImageGallery({ images = [], title = "" }) {
    const [selectedImage, setSelectedImage] = useState(0);

    if (!images.length) {
        return <div className="image-gallery placeholder">No Images Available</div>;
    }

    return (
        <div className="image-gallery">

            <img
                className="gallery-main"
                src={images[selectedImage].image_url}
                alt={title}
            />

            {images.length > 1 && (
                <div className="image-thumbnails">

                    {images.map((img, index) => (
                        <img
                            key={img.id || index}
                            className={`thumbnail ${index === selectedImage ? "active" : ""}`}
                            src={img.image_url}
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