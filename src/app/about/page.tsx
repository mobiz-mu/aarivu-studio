import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Aarivu Studio, a professional web design, app development, and digital marketing agency based in Puducherry.",
};

const values = [
  {
    title: "Professional Design",
    text: "We create high-end digital experiences that build trust from the first impression.",
  },
  {
    title: "Business-Focused Strategy",
    text: "Every website and campaign is designed to support real growth, visibility, and leads.",
  },
  {
    title: "Modern Technology",
    text: "We use current, scalable tools and frameworks to build fast and future-ready platforms.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Aarivu Studio"
        title="We build premium digital experiences for ambitious businesses."
        description="Aarivu Studio is a modern creative and technology agency based in Puducherry, helping brands grow through websites, apps, SaaS platforms, design, and digital marketing."
      />

      <section className="section-shell">
        <Container className="py-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Who We Are"
                title="A Tamil-rooted digital brand with a modern business mindset."
                description="Our name reflects intelligence, clarity, and thoughtful creation. We help businesses present themselves professionally online through strategic design, development, and marketing."
              />

              <div className="mt-8 space-y-5 text-zinc-300">
                <p className="leading-8">
                  We believe every brand deserves a website that feels trustworthy,
                  attractive, responsive, and built for performance. Whether you are a
                  startup, local service business, or growing company, we create digital
                  assets that support your long-term business goals.
                </p>
                <p className="leading-8">
                  From custom websites and SaaS products to digital campaigns and graphic
                  design, our work combines visual quality, strong user experience, and
                  smart execution.
                </p>
                <p className="leading-8">
                  We are based at {siteConfig.address} and serve clients looking for a
                  refined, professional, and growth-driven web presence.
                </p>
              </div>
            </div>

            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold text-white">Why businesses choose us</h3>
              <div className="mt-6 space-y-6">
                {values.map((value) => (
                  <div key={value.title}>
                    <h4 className="text-lg font-semibold text-white">{value.title}</h4>
                    <p className="mt-2 text-sm leading-7 text-zinc-400">{value.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}