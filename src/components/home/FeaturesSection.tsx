import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const features = [
  "Custom premium design tailored to your brand",
  "Fast-loading pages built for performance",
  "Full mobile responsiveness on all screen sizes",
  "SEO-ready page structure and metadata",
  "Conversion-focused layout with clear calls to action",
  "Accessible semantic sections and keyboard-friendly navigation",
];

export default function FeaturesSection() {
  return (
    <section className="section-shell">
      <Container className="py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <SectionHeading
            eyebrow="Features & Benefits"
            title="Powerful Features & Benefits Packed Into a Perfectly Designed Website."
            description="Every page is planned to look high-end, feel professional, and support better business results."
          />

          <div className="glass-card p-6 sm:p-8">
            <ul className="space-y-4">
              {features.map((feature) => (
                <li key={feature} className="flex gap-3 text-zinc-300">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-red-500" />
                  <span className="leading-7">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}