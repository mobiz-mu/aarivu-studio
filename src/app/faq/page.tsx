import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Aarivu Studio services, timelines, pricing, and process.",
};

const faqs = [
  {
    q: "What services does Aarivu Studio provide?",
    a: "We provide app development, web design and development, SaaS app development, digital marketing, web design, and graphic design services.",
  },
  {
    q: "Do you create mobile-friendly websites?",
    a: "Yes. Every website is built with a responsive approach so it performs well across phones, tablets, laptops, and desktop screens.",
  },
  {
    q: "Is SEO included in the website build?",
    a: "Yes. We structure pages with SEO-friendly headings, metadata, semantic content, and performance-focused implementation.",
  },
  {
    q: "Do you work with businesses outside Puducherry?",
    a: "Yes. While we are based in Puducherry, we can work with businesses across India and beyond.",
  },
  {
    q: "How do I get a quote?",
    a: "You can contact us through the contact page, phone number, or email and share your requirements for a custom quote.",
  },
  {
    q: "Can you redesign an existing website?",
    a: "Yes. We can refresh outdated websites with a more modern design, stronger structure, and improved performance.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Answers to common questions about our services."
        description="These quick answers help clients understand our process, service scope, and how we approach digital projects."
      />

      <section className="section-shell">
        <Container className="py-20">
          <div className="space-y-5">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="glass-card rounded-3xl p-6 open:border-red-700/30"
              >
                <summary className="cursor-pointer list-none text-lg font-semibold text-white">
                  {faq.q}
                </summary>
                <p className="mt-4 text-sm leading-7 text-zinc-400">{faq.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}