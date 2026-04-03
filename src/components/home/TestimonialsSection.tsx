import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const testimonials = [
  {
    name: "Local Business Owner",
    role: "Retail & Services",
    quote:
      "Aarivu Studio helped us present our business in a much more professional and modern way. The website instantly felt more premium.",
  },
  {
    name: "Startup Founder",
    role: "Technology Brand",
    quote:
      "The design quality, clean layout, and overall direction made our brand look far more established and trustworthy online.",
  },
  {
    name: "Service Entrepreneur",
    role: "Consulting Business",
    quote:
      "We wanted a site that felt high-end, mobile-friendly, and easy for clients to trust. The result exceeded expectations.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="section-shell">
      <Container className="py-20 sm:py-24">
        <SectionHeading
          eyebrow="Testimonials"
          title="The kind of digital presence businesses are proud to show."
          description="Strong presentation builds confidence. These testimonials are placeholders now and can later be replaced with real client feedback."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name + item.role} className="glass-card rounded-[28px] p-7">
              <div className="mb-4 text-4xl font-black leading-none text-red-500">“</div>
              <p className="text-sm leading-8 text-zinc-300">{item.quote}</p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="font-semibold text-white">{item.name}</p>
                <p className="mt-1 text-sm text-zinc-500">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}