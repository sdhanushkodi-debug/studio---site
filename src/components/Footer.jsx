export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-black px-4 py-10 text-sm text-neutral-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
        
        {/* LEFT SECTION */}
        <div className="space-y-1">
          <p className="font-theera font-bold text-lg text-white">
            Theera Photography
          </p>
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
            Manoj Kaleesh
          </p>
        </div>

        {/* MIDDLE SECTION */}
        <div className="space-y-2 max-w-[300px] sm:max-w-none">
          <p>
            Phone:{" "}
            <a
              href="https://wa.me/919842840676"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:text-green-500 underline"
            >
              +91 98428 40676
            </a>
          </p>

          <div className="flex items-start justify-center sm:justify-start gap-2">
            <a
              href="https://maps.app.goo.gl/6AavtT7DG3iWEE9m8"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open studio location in Google Maps"
              className="flex-shrink-0 mt-0.5"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5 text-neutral-300 hover:text-white transition-colors"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
            <p className="text-sm text-neutral-300">
              Address: 12A, Puttu Thoppu Main Road, Arappalayam, Cross Road (Near
              Thilaga Bakery), Madurai - 16
            </p>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="space-y-2">
          <a
            href="https://instagram.com/theera_photography"
            target="_blank"
            rel="noreferrer"
            className="block text-white hover:text-brandYellow"
          >
            Instagram
          </a>
          <a
            href="https://facebook.com/manojkaleesh"
            target="_blank"
            rel="noreferrer"
            className="block text-white hover:text-brandYellow"
          >
            Facebook
          </a>
          <p className="text-xs text-neutral-400">
            © {new Date().getFullYear()} Theera Photography. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
