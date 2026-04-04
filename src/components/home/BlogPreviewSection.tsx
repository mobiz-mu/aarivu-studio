import Image from "next/image";
import Link from "next/link";
import { Quicksand } from "next/font/google";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const posts = [
  {
    title: "Why Every Business in Puducherry Needs a Professional Website",
    excerpt:
      "A professional website helps businesses in Puducherry build trust, improve search visibility, and create a stronger first impression for local and online customers.",
    image: "/blog/blog-01.jpg",
    href: "/blog/why-every-business-in-puducherry-needs-a-professional-website",
    category: "Web Design",
  },
  {
    title: "How Digital Marketing Helps Local Businesses Grow in Chennai",
    excerpt:
      "SEO, social media, paid campaigns, and digital strategy help Chennai businesses increase reach, attract the right audience, and generate stronger leads online.",
    image: "/blog/blog-02.jpg",
    href: "/blog/how-digital-marketing-helps-local-businesses-grow-in-chennai",
    category: "Digital Marketing",
  },
  {
    title: "What Makes a Website Look Premium and Trustworthy",
    excerpt:
      "Design quality, strong structure, responsive layouts, fast loading, and clear messaging all contribute to a website that feels premium and builds customer confidence.",
    image: "/blog/blog-03.jpg",
    href: "/blog/what-makes-a-website-look-premium-and-trustworthy",
    category: "Website Strategy",
  },
];

export default function BlogPreviewSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24" aria-labelledby="blog-heading">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(127,29,29,0.05),transparent_24%),linear-gradient(180deg,#ffffff_0%,#fafafa_100%)]" />

      <Container className="relative">
        <div className="mx-auto max-w-4xl text-center">
          <p
            className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-red-700`}
          >
            Blog
          </p>

          <h2
            id="blog-heading"
            className={`${quicksand.className} mt-4 text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl`}
          >
            Insights that build trust, authority, and SEO growth
          </h2>

          <p
            className={`${quicksand.className} mx-auto mt-4 max-w-3xl text-base font-medium leading-8 text-zinc-600 sm:text-lg`}
          >
            Explore premium articles on web design, digital marketing, SEO, and
            brand presentation for businesses in Puducherry and Chennai.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post, index) => (
            <article
              key={post.title}
              className="group overflow-hidden rounded-[30px] border border-black/6 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(0,0,0,0.10)]"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <Link href={post.href} aria-label={post.title} className="block">
                <div className="relative aspect-square overflow-hidden bg-zinc-100">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                </div>
              </Link>

              <div className="p-6 sm:p-7">
                <p
                  className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.24em] text-red-700`}
                >
                  {post.category}
                </p>

                <h3
                  className={`${quicksand.className} mt-4 text-2xl font-bold leading-tight text-zinc-950`}
                >
                  <Link href={post.href} className="transition hover:text-red-700">
                    {post.title}
                  </Link>
                </h3>

                <p className="mt-4 text-sm leading-7 text-zinc-600">
                  {post.excerpt}
                </p>

                <Link
                  href={post.href}
                  className={`${quicksand.className} mt-6 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 transition duration-300 hover:translate-x-1 hover:text-red-700`}
                >
                  Read article
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/blog"
            className={`${quicksand.className} inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#6f0910] to-[#8f0c15] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(111,9,16,0.20)] transition duration-300 hover:-translate-y-[1px] hover:from-[#5c070d] hover:to-[#7b0a12]`}
          >
            View All Articles
          </Link>
        </div>
      </Container>
    </section>
  );
}
