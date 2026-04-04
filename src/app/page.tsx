import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ServicesSection from "@/components/home/ServicesSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import FactsSection from "@/components/home/FactsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import BlogPreviewSection from "@/components/home/BlogPreviewSection";
import ContactSection from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Web Design & Digital Marketing in Puducherry and Chennai",
  description:
    "Aarivu Studio provides premium web design, website development, SEO-ready business websites, app development, and digital marketing services in Puducherry and Chennai.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <FeaturesSection />
      <FactsSection />
      <TestimonialsSection />
      <BlogPreviewSection />
      <ContactSection />
    </>
  );
}
