import { useEffect, useState } from "react";

export default function GalleryGrid({ images = [], onImageClick, category }) {
  const [visibleImages, setVisibleImages] = useState(images);

  // Sync visible images when prop changes
  useEffect(() => {
    setVisibleImages(images);
  }, [images]);

  const handleImageError = (failedId) => {
    setVisibleImages((prev) => prev.filter((img) => img.id !== failedId));
  };

  if (!visibleImages.length) {
    return (
      <div className="mt-8 rounded-3xl border border-dashed border-neutral-700 bg-neutral-900 p-6 text-sm text-neutral-300">
        No validated images found for this category yet. Add files to the public folder and update the manifest.
      </div>
    );
  }

  return (
    <div
      className="mt-10 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      data-testid={`gallery-grid-${category}`}
    >
      {visibleImages.map((image, index) => (
        <figure
          key={image.id}
          className="rounded-3xl border-2 border-brandGold/50 bg-neutral-900 p-2 shadow-card transition hover:border-brandGold"
        >
          <button
            type="button"
            className="relative block w-full overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brandGold"
            onClick={() => {
              const actualIndex = images.findIndex((img) => img.id === image.id);
              if (actualIndex !== -1) onImageClick(actualIndex);
            }}
          >
            <img
              src={image.src}
              srcSet={`${image.thumb} 400w, ${image.src} 800w`}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              alt={image.alt}
              loading="lazy"
              className="h-64 w-full rounded-2xl object-cover transition duration-600 hover:scale-[1.02]"
              onError={() => handleImageError(image.id)}
            />
          </button>
        </figure>
      ))}
    </div>
  );
}
