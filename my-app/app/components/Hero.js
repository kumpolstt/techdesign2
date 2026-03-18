// Hero component: A large introductory section at the top of the page
export default function Hero({ title, description, ctaLabel, ctaHref }) {
  // title: Main heading text
  // description: Subtitle or description text
  // ctaLabel: Text for the primary call-to-action button
  // ctaHref: URL for the primary CTA button

  return (
    // Hero section with centered content and minimum height
    <section className="flex min-h-[66vh] flex-col items-center justify-center gap-8 px-6 py-24 text-center">
      // Content container with max width
      <div className="mx-auto max-w-3xl">
        // Main title heading
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
          {title}
        </h1>
        // Description paragraph
        <p className="mt-6 text-lg leading-relaxed text-zinc-600">
          {description}
        </p>
        // Call-to-action buttons container
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
          // Primary CTA button
          <a
            href={ctaHref}
            className="inline-flex items-center justify-center rounded-full bg-black px-8 py-3 text-sm font-semibold text-white transition hover:bg-zinc-900"
          >
            {ctaLabel}
          </a>
          // Secondary "Learn more" button
          <a
            href="#features"
            className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-8 py-3 text-sm font-semibold text-black transition hover:bg-zinc-50"
          >
            Learn more
          </a>
        </div>
      </div>
    </section>
  );
}
