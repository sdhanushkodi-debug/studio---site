const packages = [
  {
    name: "Wedding Package Theera Photography.pdf",
    path: "/Wedding Package Theera Photography.pdf",
  },
  {
    name: "Engagement Package Theera Photography.pdf",
    path: "/Engagement Package Theera Photography.pdf",
  },
];

export default function Packages() {
  return (
    <section className="bg-black px-4 py-20" aria-labelledby="packages-heading">
      <div className="mx-auto max-w-4xl space-y-8 text-center">
        {/* Top Text Block */}
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.6em] text-gray-500">
            Packages
          </p>

          <h1
            id="packages-heading"
            className="font-theera font-bold text-4xl text-white sm:text-5xl"
          >
            Download our curated experiences.
          </h1>

          <p className="text-base text-neutral-300 max-w-[65ch] mx-auto">
            For bookings & enquiries, please DM on Instagram or Facebook, or message{" "}
            <a
              href="https://wa.me/919842840676"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-green-400 hover:text-green-500 underline"
            >
              +91 98428 40676
            </a>
            .
          </p>
        </div>

        {/* Package Cards */}
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2">
          {packages.map((pkg) => (
            <article
              key={pkg.name}
              className="rounded-3xl border border-neutral-800 bg-neutral-900 p-6 text-center sm:text-left shadow-card"
            >
              <h2 className="font-theera font-bold text-2xl text-white">
                {pkg.name.replace(/\.pdf$/i, "")}
              </h2>

              <a
                href={pkg.path}
                download
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-neutral-800 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-neutral-700"
              >
                Download
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
