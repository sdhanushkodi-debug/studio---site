import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { categoryMeta } from "../data/categoryMeta";
import { useValidatedManifest } from "../hooks/useValidatedManifest";
import Lightbox from "./Lightbox";
import GalleryGrid from "./GalleryGrid";

export default function GalleryPage() {
  const { category = "baby" } = useParams();
  const { data, loading, error } = useValidatedManifest();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const images = useMemo(() => data?.[category] ?? [], [data, category]);
  const meta = categoryMeta[category];

  if (loading) {
    return (
      <section className="px-4 pb-20 pt-32">
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="h-10 w-40 rounded-full bg-gray-100" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="h-64 rounded-3xl bg-gray-100" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="px-4 pb-20 pt-32 text-white">
        <div className="mx-auto max-w-4xl rounded-3xl border border-red-800 bg-black p-6 text-sm text-red-300">
          {error}
        </div>
      </section>
    );
  }

  if (!meta) {
    return (
      <section className="px-4 py-32 text-center text-white">
        <p className="text-sm uppercase tracking-[0.6em] text-neutral-400">
          Missing gallery
        </p>
        <h1 className="font-theera font-bold text-4xl text-white">
          Category “{category}” will be added soon.
        </h1>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full border border-neutral-700 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white"
        >
          Back home
        </Link>
      </section>
    );
  }

  return (
    <section className="px-4 pb-20 pt-32 text-white">
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="text-xs text-neutral-400">
          <ol className="flex items-center gap-2 uppercase tracking-[0.3em]">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/galleries" className="hover:text-white">
                Galleries
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-white">{meta.title}</li>
          </ol>
        </nav>
        <header className="mt-6 space-y-4">
          <p className="text-xs uppercase tracking-[0.6em] text-neutral-400">
            {meta.title}
          </p>
          <h1 className="font-theera font-bold text-4xl text-white sm:text-5xl">
            {meta.title} Collection
          </h1>
          <p className="max-w-3xl text-base text-neutral-300">{meta.description}</p>
        </header>
        <GalleryGrid images={images} onImageClick={setLightboxIndex} />
      </div>
      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </section>
  );
}


