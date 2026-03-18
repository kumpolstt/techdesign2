// Footer component: A footer section at the bottom of the page
export default function Footer() {
  return (
    // Footer element with top border and background
    <footer className="border-t border-black/10 bg-white/80 py-12">
      // Container with max width and centered content
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 text-center text-sm text-zinc-600">
        // Footer text paragraph
        <p className="mx-auto max-w-2xl">
          Built with Next.js + Tailwind CSS. Replace this section with your own
          copy to match your Figma prototype.
        </p>
        // Footer links container
        <div className="flex flex-wrap justify-center gap-4">
          // Privacy link
          <a
            href="#"
            className="transition hover:text-black"
          >
            Privacy
          </a>
          // Terms link
          <a href="#" className="transition hover:text-black">
            Terms
          </a>
          // Contact link
          <a href="#" className="transition hover:text-black">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
