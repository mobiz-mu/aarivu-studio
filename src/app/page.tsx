import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ServicesSection from "@/components/home/ServicesSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import FactsSection from "@/components/home/FactsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import BlogPreviewSection from "@/components/home/BlogPreviewSection";
import ContactSection from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Aarivu Studio is a professional web design, app development, SaaS app development, graphic design, and digital marketing agency in Puducherry.",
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