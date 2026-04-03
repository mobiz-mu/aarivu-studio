import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const posts = [
  {
    title: "Why a Professional Website Still Matters in 2026",
    excerpt:
      "A premium website builds trust, improves discoverability, and gives your business a stronger first impression.",
  },
  {
    title: "How Digital Marketing Supports Local Growth",
    excerpt:
      "From SEO to campaigns and content, digital marketing helps local brands reach the right audience more consistently.",
  },
  {
    title: "What Makes a Website Feel Premium and Trustworthy",
    excerpt:
      "Strong typography, spacing, responsiveness, clarity, and speed all work together to shape user perception.",
  },
];

export default function BlogPreviewSection() {
  return (
    <section className="section-shell">
      <Container className="py-20 sm:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Blog"
            title="Useful content that supports SEO, authority, and lead generation."
            description="The blog section helps your brand rank for service and location-based search terms over time."
          />

          <Link
            href="/blog"
            className="inline-flex text-sm font-semibold text-red-400 hover:text-red-300"
          >
            View all articles
          </Link>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.title} className="glass-card rounded-[28px] p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-400">
                Insights
              </p>
              <h3 className="mt-4 text-2xl font-bold leading-tight text-white">
                {post.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-zinc-400">{post.excerpt}</p>

              <Link
                href="/blog"
                className="mt-6 inline-flex text-sm font-semibold text-red-400 hover:text-red-300"
              >
                Read article
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}