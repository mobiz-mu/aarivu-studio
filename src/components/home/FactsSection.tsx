"use client";

import { useEffect, useRef, useState } from "react";
import { Quicksand } from "next/font/google";
import Container from "@/components/ui/Container";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const facts = [
  { value: "6+", label: "Core Service Offerings" },
  { value: "100%", label: "Responsive Design Approach" },
  { value: "SEO", label: "Ready Page Structure" },
  { value: "Modern", label: "Design-First Development" },
];

export default function FactsSection() {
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
      { threshold: 0.18 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[linear-gradient(135deg,#230507_0%,#5b0911_38%,#3d060c_68%,#110304_100%)] py-12 sm:py-14"
      aria-label="Key strengths"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.05),transparent_20%)]" />
      <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:42px_42px]" />

      <Container className="relative">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {facts.map((fact, index) => (
              <article
                key={fact.label}
                className={[
                  "facts-card rounded-[24px] border border-white/12 bg-white/[0.08] px-6 py-6 text-center shadow-[0_18px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-700 hover:-translate-y-1 hover:bg-white/[0.11]",
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0",
                ].join(" ")}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <p
                  className={`${quicksand.className} text-3xl font-bold tracking-tight text-white sm:text-4xl`}
                >
                  {fact.value}
                </p>

                <p
                  className={`${quicksand.className} mt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80 sm:text-xs`}
                >
                  {fact.label}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
