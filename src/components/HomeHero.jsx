import CategoryCard from "./CategoryCard";
import { useValidatedManifest } from "../hooks/useValidatedManifest";
import { categoryMeta, orderedCategories } from "../data/categoryMeta";

export default function HomeHero() {
  const { data, loading, error } = useValidatedManifest();

  return (
    <section className="bg-black px-4 pb-16 pt-32">
      <div className="mx-auto max-w-6xl">
        {/* HERO TEXT — centered on mobile, left on sm+ */}
        <div className="mb-10 space-y-3 text-center sm:text-left sm:space-y-4">
          <p className="text-xs uppercase tracking-[0.6em] text-neutral-400">
            Curated collections
          </p>

          <h1 className="font-theera font-bold text-4xl text-white sm:text-5xl">
            Storytelling from first kicks to forever vows.
          </h1>

          <p className="text-base text-neutral-300 max-w-[65ch] mx-auto sm:mx-0">
            Tap any card to open the full collection.
          </p>
        </div>

        {/* LOADING STATE */}
        {loading && (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-80 rounded-3xl border border-dashed border-neutral-700 bg-neutral-900 animate-pulse"
              />
            ))}
          </div>
        )}

        {/* ERROR STATE */}
        {error && (
          <p className="rounded-3xl border border-red-800 bg-black p-6 text-sm text-red-300 text-center sm:text-left">
            {error}
          </p>
        )}

        {/* CATEGORY GRID */}
        {!loading && !error && (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
            {orderedCategories.map((slug) => {
              const metadata = categoryMeta[slug];
              const images = data?.[slug] ?? [];

              return (
                <CategoryCard
                  key={slug}
                  data-testid={`category-card-${slug}`}
                  category={slug}
                  title={metadata?.title ?? slug}
                  description={metadata?.description || ""}
                  previewThumbs={images.map((img) => ({
                    id: img.id,
                    thumb: img.thumb,
                    src: img.src,
                    alt: img.alt,
                  }))}
                  rotationInterval={3000}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
