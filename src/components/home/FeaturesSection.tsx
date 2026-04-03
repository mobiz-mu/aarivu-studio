import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const features = [
  {
    title: "Premium custom design",
    text: "Each website is designed to look polished, trustworthy, and aligned with your brand identity.",
  },
  {
    title: "Mobile-first responsiveness",
    text: "Your site will look sharp and work smoothly across phones, tablets, laptops, and desktops.",
  },
  {
    title: "SEO-friendly structure",
    text: "Clean metadata, semantic headings, readable content flow, and better indexing readiness.",
  },
  {
    title: "Fast modern build",
    text: "Built using modern tooling and clean architecture for speed, usability, and maintainability.",
  },
  {
    title: "Conversion-focused layout",
    text: "Strategic calls-to-action and strong section hierarchy help guide visitors toward inquiry.",
  },
  {
    title: "Accessibility-aware experience",
    text: "Clear labels, better contrast, semantic elements, and keyboard-friendly interactions.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="section-shell">
      <Container className="py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Features & Benefits"
              title="Powerful Features & Benefits Packed Into a Perfectly Designed Website."
              description="Your website should not just look attractive. It should support trust, visibility, speed, usability, and stronger business performance."
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {features.map((feature) => (
              <article key={feature.title} className="glass-card rounded-[24px] p-6">
                <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}