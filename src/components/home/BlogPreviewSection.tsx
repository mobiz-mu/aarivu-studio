import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const posts = [
  {
    title: "Why Every Business Needs a Fast Modern Website",
    excerpt: "A professional site improves trust, conversions, and search visibility.",
  },
  {
    title: "How Digital Marketing Supports Local Brand Growth",
    excerpt: "SEO, ads, and content marketing help businesses reach the right audience.",
  },
  {
    title: "Choosing Between a Website, App, or SaaS Platform",
    excerpt: "The right digital product depends on your audience, process, and goals.",
  },
];

export default function BlogPreviewSection() {
  return (
    <section className="section-shell">
      <Container className="py-20">
        <SectionHeading
          eyebrow="Blog"
          title="Insights on web, design, apps, and digital growth."
          description="Use the blog to rank for local and service-focused SEO over time."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.title} className="glass-card p-6">
              <h3 className="text-xl font-semibold text-white">{post.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{post.excerpt}</p>
              <Link
                href="/blog"
                className="mt-5 inline-block text-sm font-semibold text-red-400 hover:text-red-300"
              >
                Read more
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}