// Header component: A sticky navigation bar at the top of the page
export default function Header({ label = "Brand", links = [] }) {
  // label: The brand name or logo text (defaults to "Brand")
  // links: Array of navigation links, each with href and label properties

  return (
    // Main header element with sticky positioning and backdrop blur
    <header className="sticky top-0 z-50 w-full border-b border-black/10 bg-white/80 backdrop-blur-md">
      // Container with max width and centered content
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        // Brand/logo section with icon and text
        <div className="flex items-center gap-3">
          // Circular gradient icon placeholder
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-sky-500 to-indigo-500" />
          // Brand text
          <span className="text-lg font-semibold tracking-tight">{label}</span>
        </div>
        // Navigation links (hidden on small screens)
        <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-700 sm:flex">
          // Map over links array to create anchor tags
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-black"
            >
              {link.label}
            </a>
          ))}
        </nav>
        // Mobile menu button (visible on small screens)
        <div className="sm:hidden">
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-white text-sm font-medium text-zinc-700 shadow-sm hover:bg-zinc-50"
            aria-label="Open menu"
          >
            // Hamburger menu icon
            <span className="text-xl">☰</span>
          </button>
        </div>
      </div>
    </header>
  );
}
