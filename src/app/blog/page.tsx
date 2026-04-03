import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read insights from Aarivu Studio on websites, app development, branding, and digital marketing.",
};

const posts = [
  {
    title: "Why a Premium Website Builds Trust Faster",
    excerpt:
      "A polished, responsive website creates a stronger first impression and improves conversion confidence.",
  },
  {
    title: "How Digital Marketing Helps Local Brands Grow",
    excerpt:
      "Smart SEO, paid visibility, and content strategy help businesses reach more customers online.",
  },
  {
    title: "When Your Business Needs a Website vs an App vs SaaS",
    excerpt:
      "Choosing the right digital product depends on audience behavior, operations, and long-term goals.",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Insights, ideas, and digital growth guidance."
        description="Use your blog to strengthen SEO, build authority, and educate potential customers about the value of your services."
      />

      <section className="section-shell">
        <Container className="py-20">
          <div className="grid gap-6 lg:grid-cols-3">
            {posts.map((post) => (
              <article key={post.title} className="glass-card p-8">
                <h2 className="text-2xl font-bold text-white">{post.title}</h2>
                <p className="mt-4 text-sm leading-7 text-zinc-400">{post.excerpt}</p>
                <Link
                  href="/contact"
                  className="mt-6 inline-block text-sm font-semibold text-red-400 hover:text-red-300"
                >
                  Learn more
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}