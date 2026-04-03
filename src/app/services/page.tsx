import type { Metadata } from "next";
import {
  Smartphone,
  Globe,
  Palette,
  Megaphone,
  LayoutDashboard,
  PenTool,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Aarivu Studio services including app development, web design, SaaS app development, digital marketing, and graphic design.",
};

const services = [
  {
    icon: Smartphone,
    title: "App Development",
    description:
      "Custom mobile and business application solutions designed for performance, usability, and growth.",
    bullets: ["Android-friendly solutions", "Business workflow apps", "Scalable architecture"],
  },
  {
    icon: Globe,
    title: "Web Design & Development",
    description:
      "Custom websites with premium design, clean code, mobile responsiveness, and conversion-driven structure.",
    bullets: ["Responsive websites", "Fast performance", "SEO-ready build"],
  },
  {
    icon: PenTool,
    title: "Web Design",
    description:
      "Modern interface design focused on brand identity, clarity, trust, and user experience.",
    bullets: ["UI/UX design", "Landing pages", "Brand-led layouts"],
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "End-to-end online marketing services to increase visibility, traffic, inquiries, and growth.",
    bullets: ["SEO strategy", "Social media creatives", "Campaign support"],
  },
  {
    icon: LayoutDashboard,
    title: "SaaS App Development",
    description:
      "Powerful SaaS systems built for startups and service businesses that need automation and scale.",
    bullets: ["Admin dashboards", "Custom workflows", "Secure architecture"],
  },
  {
    icon: Palette,
    title: "Graphic Design",
    description:
      "Creative brand visuals that strengthen your online image and improve communication quality.",
    bullets: ["Brand identity", "Social media design", "Marketing creatives"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Full-service digital solutions tailored for modern brands."
        description="We offer premium design, development, and marketing services to help businesses launch, grow, and stand out with confidence."
      />

      <section className="section-shell">
        <Container className="py-20">
          <div className="grid gap-6 lg:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.title} className="glass-card p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-700/15 text-red-400">
                    <Icon className="h-7 w-7" />
                  </div>

                  <h2 className="mt-6 text-2xl font-bold text-white">{service.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-zinc-400">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-zinc-300">
                        <span className="mt-2 h-2.5 w-2.5 rounded-full bg-red-500" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}