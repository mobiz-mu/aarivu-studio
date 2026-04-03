import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const testimonials = [
  {
    name: "Business Owner",
    role: "Retail Brand",
    quote:
      "Aarivu Studio gave our business a clean, premium web presence that feels truly professional.",
  },
  {
    name: "Startup Founder",
    role: "Tech Services",
    quote:
      "The design direction was modern, the process was smooth, and the final result looked high-end.",
  },
  {
    name: "Local Entrepreneur",
    role: "Service Company",
    quote:
      "We wanted a website that built trust instantly, and that is exactly what we received.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="section-shell">
      <Container className="py-20">
        <SectionHeading
          eyebrow="Testimonials"
          title="What clients love about working with us."
          description="Professional presentation, strong communication, and websites designed to convert."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name + item.role} className="glass-card p-6">
              <p className="text-base leading-8 text-zinc-300">“{item.quote}”</p>
              <div className="mt-6">
                <p className="font-semibold text-white">{item.name}</p>
                <p className="text-sm text-zinc-500">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}