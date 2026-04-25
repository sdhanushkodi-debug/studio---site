import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export default function CategoryCard({
  category,
  title,
  description,
  previewThumbs = [],
  rotationInterval = 3000,
  "data-testid": dataTestId,
}) {
  const [visibleThumbs, setVisibleThumbs] = useState(previewThumbs);
  const [index, setIndex] = useState(0);
  const mounted = useRef(false);
  const intervalRef = useRef(null);

  // Reset thumbs when prop changes
  useEffect(() => {
    setVisibleThumbs(previewThumbs);
    setIndex(0);
  }, [previewThumbs]);

  // Keep index valid when visibleThumbs length changes
  useEffect(() => {
    if (!visibleThumbs.length) {
      setIndex(0);
      return;
    }
    setIndex((i) => (i >= visibleThumbs.length ? 0 : i));
  }, [visibleThumbs.length]);

  // Rotation per card
  useEffect(() => {
    mounted.current = true;
    if (intervalRef.current) clearInterval(intervalRef.current);

    if (visibleThumbs.length > 1) {
      intervalRef.current = setInterval(() => {
        setIndex((i) => (i + 1) % visibleThumbs.length);
      }, rotationInterval);
    }

    return () => {
      mounted.current = false;
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [visibleThumbs, rotationInterval]);

  const handleImageError = (failedIndex) => {
    setVisibleThumbs((prev) => prev.filter((_, i) => i !== failedIndex));
  };

  const current = visibleThumbs[index] || { thumb: "", alt: "", src: "" };

  // If there are no images available, return a small placeholder card rather than null
  if (!visibleThumbs.length) {
    return (
      <Link
        to={`/gallery/${category}`}
        data-testid={dataTestId}
        className="block rounded-3xl border-2 border-brandGold/60 p-6 hover:shadow-lg transition focus:outline-none focus-visible:ring-4 focus-visible:ring-brandGold/30"
      >
        <div className="h-56 md:h-64 overflow-hidden rounded-2xl bg-neutral-900 p-6 flex items-center justify-center">
          <p className="text-sm text-neutral-400">No preview available</p>
        </div>
        <div className="mt-4 text-center sm:text-left">
          <h3 className="font-theera font-bold text-2xl text-white">{title}</h3>
          <p className="mt-2 text-sm text-neutral-300">{description}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/gallery/${category}`}
      data-testid={dataTestId}
      className="block rounded-3xl border-2 border-brandGold/60 p-4 hover:shadow-lg transition focus:outline-none focus-visible:ring-4 focus-visible:ring-brandGold/30"
    >
      {/* Mobile-first: center everything; on sm+ align left */}
      <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
        <div className="w-full overflow-hidden rounded-2xl bg-white p-2">
          <div className="relative h-56 md:h-64 w-full">
            <img
              src={current.thumb || current.src}
              data-src={current.src}
              alt={current.alt || title}
              className="h-full w-full object-cover rounded-xl border-4 border-white shadow-sm"
              onError={() => {
                const failedIndex = visibleThumbs.findIndex((img) => img.id === current.id);
                if (failedIndex !== -1) {
                  handleImageError(failedIndex);
                }
              }}
              loading="lazy"
            />
            {/* gold frame accent */}
            <span className="pointer-events-none absolute -inset-0.5 rounded-2xl border-2 border-[color:#d79b00] opacity-90" />
          </div>
        </div>

        <div className="mt-4 w-full">
          <h3 className="font-theera font-bold text-2xl text-white">{title}</h3>
          <p className="mt-2 text-sm text-neutral-300">{description}</p>
        </div>
      </div>
    </Link>
  );
}
