import { Code2, Smartphone, Globe, Palette, Megaphone, LayoutDashboard } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const items = [
  { icon: Smartphone, title: "App Development", text: "Modern mobile and business app solutions." },
  { icon: Globe, title: "Web Design & Development", text: "Custom websites built for growth and trust." },
  { icon: Code2, title: "Web Design", text: "Beautiful interfaces with strong UX thinking." },
  { icon: Megaphone, title: "Digital Marketing", text: "SEO, content, ads, and brand visibility." },
  { icon: LayoutDashboard, title: "SaaS App Development", text: "Scalable platforms for service businesses and startups." },
  { icon: Palette, title: "Graphic Design", text: "Branding, social creatives, and digital assets." },
];

export default function ServicesSection() {
  return (
    <section className="section-shell">
      <Container className="py-20">
        <SectionHeading
          eyebrow="Our Services"
          title="Digital solutions designed for modern business growth."
          description="We combine design, development, and strategy to build brands that look premium and perform strongly."
        />

        <div className="mt-12 grid grid-auto-fit gap-6">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="glass-card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-700/15 text-red-400">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{item.text}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}