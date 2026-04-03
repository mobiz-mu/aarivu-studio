import Link from "next/link";
import {
  Code2,
  Smartphone,
  Globe,
  Palette,
  Megaphone,
  LayoutDashboard,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const items = [
  {
    icon: Smartphone,
    title: "App Development",
    text: "Custom mobile and business app solutions designed to help your brand operate smarter and grow faster.",
  },
  {
    icon: Globe,
    title: "Web Design & Development",
    text: "Professional websites with strong design, speed, responsiveness, and conversion-focused layouts.",
  },
  {
    icon: Code2,
    title: "Web Design",
    text: "Modern and elegant digital interfaces that improve brand perception and user experience.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    text: "SEO, campaigns, and digital visibility strategies that bring stronger awareness and inquiries.",
  },
  {
    icon: LayoutDashboard,
    title: "SaaS App Development",
    text: "Scalable product platforms and custom systems for service brands, startups, and internal workflows.",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    text: "Professional visuals, brand assets, and campaign creatives that elevate your online identity.",
  },
];

export default function ServicesSection() {
  return (
    <section className="section-shell">
      <Container className="py-20 sm:py-24">
        <SectionHeading
          eyebrow="Our Services"
          title="Complete digital services under one premium creative and technology brand."
          description="We help businesses launch, present, and grow with websites, apps, branding, and marketing systems that look professional and perform with purpose."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="glass-card rounded-[28px] p-7 hover:border-red-700/40 hover:bg-white/[0.07]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-700/15 text-red-400">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{item.text}</p>

                <Link
                  href="/services"
                  className="mt-5 inline-flex text-sm font-semibold text-red-400 hover:text-red-300"
                >
                  Explore service
                </Link>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}