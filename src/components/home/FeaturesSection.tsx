"use client";

import { useEffect, useRef, useState } from "react";
import { Quicksand } from "next/font/google";
import {
  Palette,
  Smartphone,
  Search,
  Zap,
  MousePointerClick,
  ShieldCheck,
} from "lucide-react";
import Container from "@/components/ui/Container";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const features = [
  {
    icon: Palette,
    title: "Premium Custom Design",
    text: "Every website is designed to look polished, trustworthy, and aligned with your business identity for a more premium online presence.",
    accent: "from-[#4b0c12] to-[#7f1018]",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Responsiveness",
    text: "Your website will look sharp and work smoothly across Android, iPhone, tablets, laptops, and desktop screens.",
    accent: "from-[#4a0a10] to-[#821019]",
  },
  {
    icon: Search,
    title: "SEO-Friendly Structure",
    text: "Clean metadata, semantic content structure, and strong readability help your website perform better in search engines.",
    accent: "from-[#471016] to-[#751118]",
  },
  {
    icon: Zap,
    title: "Fast Modern Build",
    text: "Built using modern technologies and clean development practices for speed, performance, and long-term stability.",
    accent: "from-[#4f0b11] to-[#8a121c]",
  },
  {
    icon: MousePointerClick,
    title: "Conversion-Focused Layout",
    text: "Strategic sections and clear calls-to-action help guide visitors toward inquiries, trust, and better lead generation.",
    accent: "from-[#490c13] to-[#78111a]",
  },
  {
    icon: ShieldCheck,
    title: "Accessibility-Aware Experience",
    text: "Clear labels, better contrast, readable layouts, and cleaner structure make the site easier to use across devices.",
    accent: "from-[#4d0b12] to-[#83111a]",
  },
];

export default function FeaturesSection() {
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
      aria-labelledby="features-heading"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(127,29,29,0.05),transparent_24%),linear-gradient(180deg,#ffffff_0%,#fafafa_100%)]" />

      <Container className="relative">
        <div
          className={[
            "mx-auto max-w-4xl text-center transition-all duration-700",
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
          ].join(" ")}
        >
          <p
            className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-red-700`}
          >
            Features & Benefits
          </p>

          <h2
            id="features-heading"
            className={`${quicksand.className} mx-auto mt-4 max-w-4xl text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl`}
          >
            Powerful Features Packed Into a Perfectly Designed Website
          </h2>

          <p
            className={`${quicksand.className} mx-auto mt-4 max-w-3xl text-base font-medium leading-8 text-zinc-600 sm:text-lg`}
          >
            A premium business website should do more than look attractive. It
            should support trust, SEO, speed, usability, responsiveness, and
            stronger digital performance for businesses in Puducherry and Chennai.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className={[
                  "group relative overflow-hidden rounded-[30px] border border-black/5 bg-gradient-to-br p-7 text-white shadow-[0_18px_50px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(80,0,0,0.18)]",
                  feature.accent,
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
                    {feature.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/90">
                    {feature.text}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
