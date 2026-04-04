"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Quicksand } from "next/font/google";
import {
  Code2,
  Smartphone,
  Globe,
  Palette,
  Megaphone,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react";
import Container from "@/components/ui/Container";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const items = [
  {
    icon: Smartphone,
    title: "App Development",
    text: "Custom app development services in Puducherry and Chennai for businesses that need scalable mobile applications and smart internal workflow systems.",
    href: "/services#app-development",
    accent: "from-[#4b0c12] to-[#7f1018]",
  },
  {
    icon: Globe,
    title: "Web Design & Development",
    text: "Premium website design and development focused on speed, SEO, responsive performance, and stronger business credibility online.",
    href: "/services#web-design-development",
    accent: "from-[#4a0a10] to-[#821019]",
  },
  {
    icon: Code2,
    title: "Web Design",
    text: "Modern and elegant web design services that improve user experience, visual trust, and premium brand perception for growing businesses.",
    href: "/services#web-design",
    accent: "from-[#471016] to-[#751118]",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    text: "SEO, paid campaigns, and digital marketing strategies that help businesses in Puducherry and Chennai generate better leads and visibility.",
    href: "/services#digital-marketing",
    accent: "from-[#4f0b11] to-[#8a121c]",
  },
  {
    icon: LayoutDashboard,
    title: "SaaS App Development",
    text: "Professional SaaS application development for startups and service brands that need clean user flows and strong system architecture.",
    href: "/services#saas-app-development",
    accent: "from-[#490c13] to-[#78111a]",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    text: "High-quality branding and graphic design services that elevate your business image across websites, social media, and marketing assets.",
    href: "/services#graphic-design",
    accent: "from-[#4d0b12] to-[#83111a]",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-20 sm:py-24"
      aria-labelledby="services-heading"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(127,29,29,0.05),transparent_24%),linear-gradient(180deg,#ffffff_0%,#fafafa_100%)]" />

      <Container className="relative">
        <div
          className={[
            "mx-auto max-w-4xl text-center transition-all duration-700",
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
          ].join(" ")}
        >
          <h2
            id="services-heading"
            className={`${quicksand.className} text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl`}
          >
            Our Services
          </h2>

          <p
            className={`${quicksand.className} mx-auto mt-4 max-w-3xl text-base font-medium leading-8 text-zinc-600 sm:text-lg`}
          >
            Premium digital solutions for businesses in Puducherry and Chennai,
            designed to improve credibility, visibility, performance, and growth.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className={[
                  "group relative overflow-hidden rounded-[30px] border border-black/5 bg-gradient-to-br p-7 text-white shadow-[0_18px_50px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(80,0,0,0.18)]",
                  item.accent,
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0",
                ].join(" ")}
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.10),transparent_24%)] opacity-90" />

                <div className="relative">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-[20px] bg-white shadow-[0_12px_24px_rgba(0,0,0,0.14)]">
                    <Icon className="h-8 w-8 text-black" />
                  </div>

                  <h3
                    className={`${quicksand.className} mt-6 text-2xl font-bold leading-tight text-white`}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/90">
                    {item.text}
                  </p>

                  <Link
                    href={item.href}
                    className={`${quicksand.className} mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition duration-300 hover:translate-x-1`}
                    aria-label={`Explore ${item.title}`}
                  >
                    Explore service
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
