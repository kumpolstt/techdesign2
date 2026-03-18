// Import statements for the components used in this page
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";

// Main Home component: The root page component
export default function Home() {
  return (
    // Root div with full height, background color, and text colors
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-100">
      // Header component with brand label and navigation links
      <Header
        label="Your Brand"
        links={[
          { label: "Features", href: "#features" },
          { label: "Pricing", href: "#pricing" },
          { label: "About", href: "#about" },
        ]}
      />
      // Main content area with max width and centered layout
      <main className="mx-auto w-full max-w-6xl">
        // Hero section with title, description, and CTA buttons
        <Hero
          title="Build a beautiful site from your Figma prototype"
          description="This starter uses Next.js (App Router) + Tailwind CSS (v4) in plain JavaScript. Replace the content below with the exact layout and styles from your Figma design."
          ctaLabel="Get started"
          ctaHref="#features"
        />

        // Features section with ID for navigation
        <section id="features" className="space-y-14 border-t border-black/10 px-6 py-20">
          // Section header with title and description
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-black dark:text-white">
              Built for design-driven teams
            </h2>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">
              Swap this placeholder for the sections, spacing, and typography that match your Figma prototype. Use the components in <code>app/components/</code> as building blocks.
            </p>
          </div>

          // Grid of feature cards
          <div className="grid gap-10 px-4 sm:grid-cols-2 lg:grid-cols-3">
            // Array of features mapped to card components
            {[
              {
                title: "Pixel-perfect UI",
                description:
                  "Translate frames, layouts, and spacing from Figma into responsive Tailwind components.",
              },
              {
                title: "Reusable components",
                description:
                  "Create atoms, molecules, and templates that match your design system.",
              },
              {
                title: "Fast developer experience",
                description:
                  "Hot reload, built-in routing, and Tailwind utility classes keep you moving quickly.",
              },
            ].map((feature) => (
              // Individual feature card
              <div
                key={feature.title}
                className="rounded-3xl border border-black/10 bg-white/80 px-7 py-8 shadow-sm"
              >
                <h3 className="text-xl font-semibold text-black dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        // Pricing section with background color
        <section id="pricing" className="bg-white/70 px-6 py-20">
          // Section header
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-black dark:text-white">
              Pricing (placeholder)
            </h2>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">
              Replace these cards with your product pricing tiers from your Figma prototype.
            </p>
          </div>

          // Grid of pricing plan cards
          <div className="mx-auto mt-12 grid gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3">
            // Array of pricing plans mapped to card components
            {[
              {
                name: "Starter",
                price: "$0",
                features: ["Basic setup", "Community support"],
              },
              {
                name: "Pro",
                price: "$15",
                features: ["Custom components", "Priority support"],
              },
              {
                name: "Enterprise",
                price: "Contact us",
                features: ["Dedicated support", "Onboarding & training"],
              },
            ].map((plan) => (
              // Individual pricing plan card
              <div
                key={plan.name}
                className="rounded-3xl border border-black/10 bg-white/80 p-8 shadow-sm"
              >
                <h3 className="text-xl font-semibold text-black dark:text-white">
                  {plan.name}
                </h3>
                <p className="mt-2 text-4xl font-bold text-black dark:text-white">
                  {plan.price}
                </p>
                // List of features for this plan
                <ul className="mt-6 space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
                  {plan.features.map((feature) => (
                    <li key={feature}>• {feature}</li>
                  ))}
                </ul>
                // CTA button for this plan
                <a
                  href="#"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-900"
                >
                  Choose plan
                </a>
              </div>
            ))}
          </div>
        </section>

        // About section
        <section id="about" className="px-6 py-20">
          // Section content
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-black dark:text-white">
              About this prototype
            </h2>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">
              To finish building this page, share your Figma prototype URL and the sections you want
              built. I can then map the layout and styles directly from your design.
            </p>
          </div>
        </section>
      </main>

      // Footer component at the bottom
      <Footer />
    </div>
  );
}
