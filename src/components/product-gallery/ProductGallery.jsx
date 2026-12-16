
import { useState } from "react";
import "./ProductGallery.css";

export default function ProductGallery({ images = [], title = "Product" }) {
  const validImages = Array.isArray(images)
    ? images.filter(
        (image) => typeof image === "string" && image.trim().length > 0,
      )
    : [];

  const [selectedIndex, setSelectedIndex] = useState(0);

  const activeIndex = Math.min(selectedIndex, validImages.length - 1);
  const selectedImage = validImages[activeIndex];

  if (validImages.length === 0) {
    return (
      <section
        className="product-gallery"
        aria-label={`${title} image gallery`}
      >
        <div className="product-gallery__empty">
          <span>No product image available</span>
        </div>
      </section>
    );
  }

  return (
    <section
      className="product-gallery"
      aria-label={`${title} image gallery`}
    >
      <div className="product-gallery__main">
        <img
          className="product-gallery__main-image"
          src={selectedImage}
          alt={`${title} - image ${activeIndex + 1} of ${validImages.length}`}
        />
      </div>

      {validImages.length > 1 && (
        <div
          className="product-gallery__thumbnails"
          role="group"
          aria-label="Choose product image"
        >
          {validImages.map((image, index) => (
            <button
              className={`product-gallery__thumbnail ${
                index === activeIndex
                  ? "product-gallery__thumbnail--active"
                  : ""
              }`}
              key={`${image}-${index}`}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`Show image ${index + 1} of ${validImages.length}`}
              aria-pressed={index === activeIndex}
            >
              <img
                className="product-gallery__thumbnail-image"
                src={image}
                alt=""
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
