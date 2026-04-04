
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Quicksand } from "next/font/google";
import { ArrowRight, CalendarDays, MapPin, Search } from "lucide-react";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read premium insights from Aarivu Studio on web design, website development, digital marketing, SEO, ecommerce, and business growth for Puducherry and Chennai.",
  keywords: [
    "Blog Aarivu Studio",
    "Web design blog Puducherry",
    "Digital marketing blog Chennai",
    "Website SEO blog Puducherry",
    "Business website insights Chennai",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog | Aarivu Studio",
    description:
      "Premium articles on websites, SEO, digital marketing, and online growth for businesses in Puducherry and Chennai.",
    url: `${siteConfig.url}/blog`,
    type: "website",
  },
};

const posts = [
  {
    title: "Why Every Business in Puducherry Needs a Professional Website",
    slug: "why-every-business-in-puducherry-needs-a-professional-website",
    category: "Web Design",
    location: "Puducherry",
    date: "January 2026",
    image: "/blog/blog-01.jpg",
    excerpt:
      "A professional website helps businesses in Puducherry build trust, improve visibility, and create a stronger first impression for local and online customers.",
    content:
      "For many businesses in Puducherry, the website is now the first place where customers judge credibility. A premium website creates confidence before a customer ever makes contact. It helps your business look established, organized, and trustworthy. Beyond appearance, a strong website also improves discoverability in search engines, supports mobile visitors, and creates a cleaner journey for inquiries. Businesses that invest in professional web design often see stronger brand perception, better conversion confidence, and a more serious digital presence. In a market where people compare businesses quickly, a refined website is no longer optional for growth-minded brands.",
  },
  {
    title: "How Digital Marketing Helps Local Businesses Grow in Chennai",
    slug: "how-digital-marketing-helps-local-businesses-grow-in-chennai",
    category: "Digital Marketing",
    location: "Chennai",
    date: "February 2026",
    image: "/blog/blog-02.jpg",
    excerpt:
      "SEO, content strategy, visibility campaigns, and digital marketing help Chennai businesses reach the right audience and generate stronger leads online.",
    content:
      "Local businesses in Chennai face a fast-moving digital environment where customers search, compare, and decide quickly. Digital marketing helps brands stay visible during that decision process. Search engine optimization improves discoverability, content builds authority, and campaigns increase awareness among the right audience. A strong digital marketing system does more than bring traffic. It helps attract better visitors, build trust through consistent messaging, and support long-term business growth. Whether the business is service-based, product-led, or location-focused, digital marketing creates a stronger online presence and a more reliable path to inquiries, leads, and conversions.",
  },
  {
    title: "What Makes a Website Look Premium and Trustworthy",
    slug: "what-makes-a-website-look-premium-and-trustworthy",
    category: "Website Strategy",
    location: "Puducherry & Chennai",
    date: "March 2026",
    image: "/blog/blog-03.jpg",
    excerpt:
      "Design quality, typography, structure, speed, responsiveness, and clarity all contribute to a website that feels premium and earns customer trust.",
    content:
      "A premium website is not defined by decoration alone. It is shaped by clarity, structure, consistency, and confidence. Strong typography creates authority. Good spacing improves readability. Responsive layouts help users feel comfortable across devices. Fast performance increases trust, while a clean content structure makes the brand feel more professional. A premium website also avoids clutter, communicates clearly, and guides users toward the right action with confidence. When these details work together, the result feels refined and trustworthy. Businesses that invest in these fundamentals build stronger first impressions and increase the likelihood that visitors will stay, explore, and inquire.",
  },
];

export default function BlogPage() {
  return (
    <main className="bg-white text-zinc-950">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#ffffff_0%,#fff7f7_38%,#fff_68%,#fafafa_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(127,29,29,0.08),transparent_24%)]" />
        <Container className="relative py-20 sm:py-24 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <p
                className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-red-700`}
              >
                Blog
              </p>

              <h1
                className={`${quicksand.className} mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl`}
              >
                Insights, ideas, and digital growth guidance for modern businesses.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg">
                Explore premium articles from Aarivu Studio on web design, SEO,
                digital marketing, and business websites for Puducherry, Chennai,
                and beyond.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800">
                  Web Design
                </span>
                <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800">
                  SEO
                </span>
                <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800">
                  Digital Marketing
                </span>
                <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800">
                  Business Growth
                </span>
              </div>
            </div>

            <div className="rounded-[34px] border border-black/6 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:p-8">
              <BlogHeroIllustration />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <QuickStat value="3" label="Featured Articles" />
                <QuickStat value="SEO" label="Search-Focused Topics" />
                <QuickStat value="1:1" label="Square Blog Images" />
                <QuickStat value="Premium" label="Executive Content Style" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Blog intro */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <p
              className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-red-700`}
            >
              Featured Articles
            </p>
            <h2
              className={`${quicksand.className} mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl`}
            >
              Useful content that supports authority, trust, and long-term SEO growth
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-zinc-600 sm:text-lg">
              These articles are written to help businesses understand the value of
              better websites, stronger branding, and digital growth strategy.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group overflow-hidden rounded-[30px] border border-black/6 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(0,0,0,0.10)]"
              >
                <Link href={`/blog/${post.slug}`} aria-label={post.title} className="block">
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
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-zinc-500">
                    <span className="rounded-full bg-red-50 px-3 py-1 text-red-700">
                      {post.category}
                    </span>

                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {post.location}
                    </span>

                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                  </div>

                  <h2
                    className={`${quicksand.className} mt-5 text-2xl font-bold leading-tight text-zinc-950`}
                  >
                    <Link href={`/blog/${post.slug}`} className="transition hover:text-red-700">
                      {post.title}
                    </Link>
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-zinc-600">
                    {post.excerpt}
                  </p>

                  <div className="mt-5 border-t border-zinc-200 pt-5">
                    <p className="text-sm leading-7 text-zinc-700">
                      {post.content}
                    </p>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className={`${quicksand.className} mt-6 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 transition duration-300 hover:translate-x-1 hover:text-red-700`}
                  >
                    Read Full Article
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* SEO note */}
      <section className="bg-[#fafafa] py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p
                className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-red-700`}
              >
                SEO Content Value
              </p>
              <h2
                className={`${quicksand.className} mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl`}
              >
                A blog helps your business rank, educate, and build trust over time
              </h2>
            </div>

            <div className="grid gap-5">
              <article className="rounded-[28px] border border-black/6 bg-white p-7 shadow-[0_16px_40px_rgba(0,0,0,0.05)]">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-[16px] bg-red-50">
                  <Search className="h-6 w-6 text-red-700" />
                </div>
                <p className="mt-4 text-sm leading-7 text-zinc-700">
                  Publishing articles around web design, digital marketing, and
                  business growth gives your site more opportunities to rank for
                  location-based and service-based search terms in Puducherry and Chennai.
                </p>
              </article>

              <article className="rounded-[28px] border border-black/6 bg-white p-7 shadow-[0_16px_40px_rgba(0,0,0,0.05)]">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-[16px] bg-red-50">
                  <ArrowRight className="h-6 w-6 text-red-700" />
                </div>
                <p className="mt-4 text-sm leading-7 text-zinc-700">
                  Strong articles also help customers understand your value more
                  clearly, which supports trust, authority, and better conversions.
                </p>
              </article>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

function QuickStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-[22px] border border-black/6 bg-[#fafafa] p-4 text-center">
      <p className={`${quicksand.className} text-2xl font-bold text-zinc-950`}>
        {value}
      </p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
        {label}
      </p>
    </div>
  );
}

function BlogHeroIllustration() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-black/6 bg-[linear-gradient(135deg,#ffffff_0%,#fff4f4_38%,#ffffff_68%,#fafafa_100%)] p-6">
      <svg
        viewBox="0 0 520 320"
        className="h-auto w-full"
        role="img"
        aria-label="Premium blog illustration"
      >
        <defs>
          <linearGradient id="blogLine" x1="0" x2="1">
            <stop offset="0%" stopColor="#7f1018" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect x="40" y="40" width="440" height="240" rx="28" fill="#ffffff" stroke="rgba(0,0,0,0.08)" />
        <rect x="72" y="74" width="132" height="132" rx="20" fill="#fafafa" stroke="rgba(0,0,0,0.07)" />
        <rect x="226" y="76" width="196" height="28" rx="14" fill="#4b0c12" />
        <rect x="226" y="122" width="170" height="16" rx="8" fill="rgba(0,0,0,0.09)" />
        <rect x="226" y="152" width="184" height="16" rx="8" fill="rgba(0,0,0,0.08)" />
        <rect x="226" y="182" width="100" height="22" rx="11" fill="#fff4f4" />

        <path
          d="M86 194 C118 166, 138 160, 168 132 S212 92, 256 98"
          fill="none"
          stroke="url(#blogLine)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="168" cy="132" r="8" fill="#f59e0b" />
        <circle cx="256" cy="98" r="9" fill="#7f1018" />
      </svg>
    </div>
  );
}