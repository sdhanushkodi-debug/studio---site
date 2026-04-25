import { useState, useRef } from "react";

export default function AboutSection() {
  const [isMuted, setIsMuted] = useState(true);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef(null);

  const handleToggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVideoError = () => {
    setHasError(true);
  };

  return (
    <section className="bg-black px-4 pt-32 pb-16" id="about">
      {/* mobile-first: single column, switch to two-column on lg */}
      <div className="mx-auto grid grid-cols-1 max-w-6xl gap-10 items-center lg:grid-cols-[1.2fr,0.8fr]">
        {/* LEFT: text column — centered on mobile, left on lg */}
        <div className="space-y-4 text-center lg:text-left">
          <p className="text-xs uppercase tracking-[0.6em] text-neutral-400">
            About
          </p>

          <h2 className="font-theera font-bold text-4xl text-white text-center lg:text-left">
            Artistic storytelling lead by Manoj Kaleesh.
          </h2>

          <p className="text-base text-neutral-300 max-w-[65ch] mx-auto lg:mx-0">
            Theera Photography is lead by Manoj Kaleesh, a visual storyteller with 12 years of experience
            crafting meaningful narratives through natural light and elegant composition. His approach
            is calm, intuitive, and deeply personal—ensuring every frame reflects your story with
            authenticity and grace.
          </p>

          <p className="text-base text-neutral-300 max-w-[65ch] mx-auto lg:mx-0">
            Based in Madurai and working across South India, Manoj has spent over a decade capturing
            weddings, baby milestones, and life events with sensitivity and care. Studio visits and
            creative consultations are available by appointment, ensuring each session begins with a
            clear understanding of your story.
          </p>

          {/* profile: centered on mobile, left on lg */}
          <div className="mt-6 flex items-center gap-4 justify-center lg:justify-start">
            <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-full border border-neutral-700 bg-neutral-900 mx-auto lg:mx-0">
              <img
                src="/MK.jpg"
                alt="Manoj Kaleesh"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <p className="font-theera font-bold text-white text-center lg:text-left">Creative Head</p>
              <p className="text-sm text-neutral-300 text-center lg:text-left">
                Manoj Kaleesh — Creative Head &amp; Lead Photographer
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT: media column — centered on mobile, right on lg */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative w-full aspect-video overflow-hidden rounded-xl bg-neutral-900 max-w-[900px] w-full">
            {hasError ? (
              <div className="flex h-full w-full items-center justify-center rounded-xl border border-dashed border-neutral-700 bg-neutral-900 p-6 text-center text-sm text-neutral-300">
                <div>
                  <p className="font-theera font-bold text-2xl text-white">Studio Placeholder</p>
                  <p className="mt-4">
                    Add a team photo or BTS collage here. Place the file in{" "}
                    <code>/public/images/about/</code> and reference via standard
                    <code>img</code> tags—no import required.
                  </p>
                </div>
              </div>
            ) : (
              <>
                <video
                  src="/video.mp4"
                  loop
                  muted={isMuted}
                  autoPlay
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover"
                  ref={videoRef}
                  onError={handleVideoError}
                />
                {/* Audio toggle button - muted by default to allow autoplay per browser policy */}
                <button
                  onClick={handleToggleMute}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  aria-pressed={!isMuted}
                  title={isMuted ? "Unmute video" : "Mute video"}
                  className="absolute top-2 right-2 z-50 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm transition hover:bg-black/70 focus-visible:ring-2 focus-visible:ring-yellow-300 focus-visible:outline-none"
                >
                  {isMuted ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4 text-white"
                      aria-hidden="true"
                    >
                      <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06zM18.584 5.106a.75.75 0 00-1.06 0l-1.414 1.414a.75.75 0 101.06 1.06l1.414-1.414a.75.75 0 000-1.06zM19.657 9.06a.75.75 0 00-1.06 0l-1.415 1.414a.75.75 0 101.061 1.06l1.414-1.414a.75.75 0 000-1.06zM21.89 13.06a.75.75 0 00-1.06 0l-1.414 1.415a.75.75 0 101.06 1.06l1.415-1.414a.75.75 0 000-1.06zM16.243 17.657a.75.75 0 00-1.06 0l-1.415 1.414a.75.75 0 101.06 1.06l1.414-1.414a.75.75 0 000-1.06z" />
                      <path d="M15.536 19.536a.75.75 0 00-1.06 0l-1.415 1.414a.75.75 0 001.06 1.06l1.415-1.414a.75.75 0 000-1.06z" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4 text-white"
                      aria-hidden="true"
                    >
                      <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06z" />
                    </svg>
                  )}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
