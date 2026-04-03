import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Explore Aarivu Studio pricing plans for web design, development, branding, and digital services.",
};

const plans = [
  {
    name: "Starter",
    price: "From ₹15,000",
    description: "Perfect for personal brands, startups, and simple business websites.",
    features: [
      "Modern responsive design",
      "Up to 5 pages",
      "Basic on-page SEO setup",
      "Contact section",
      "Mobile optimization",
    ],
  },
  {
    name: "Business",
    price: "From ₹35,000",
    description: "Ideal for growing businesses that need a strong professional online presence.",
    features: [
      "Custom design and development",
      "Up to 10 pages",
      "Advanced layout sections",
      "SEO-friendly structure",
      "Lead-focused call-to-actions",
    ],
  },
  {
    name: "Premium",
    price: "Custom Quote",
    description: "Best for brands that need advanced functionality, custom flows, or SaaS/app features.",
    features: [
      "Custom scope planning",
      "Advanced UI/UX",
      "Dynamic features",
      "Scalable build approach",
      "Business growth consultation",
    ],
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Clear pricing options for businesses at every stage."
        description="Our pricing is designed to offer flexibility, premium presentation, and the right level of digital support for your business goals."
      />

      <section className="section-shell">
        <Container className="py-20">
          <div className="grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <article key={plan.name} className="glass-card p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-red-400">
                  {plan.name}
                </p>
                <h2 className="mt-4 text-3xl font-black text-white">{plan.price}</h2>
                <p className="mt-4 text-sm leading-7 text-zinc-400">{plan.description}</p>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-zinc-300">
                      <span className="mt-2 h-2.5 w-2.5 rounded-full bg-red-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <ButtonLink href="/contact">Request Quote</ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}