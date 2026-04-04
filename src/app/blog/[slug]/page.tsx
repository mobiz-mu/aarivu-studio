import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Quicksand } from "next/font/google";
import { ArrowLeft, ArrowRight, CalendarDays, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  location: string;
  date: string;
  image: string;
  imageAlt: string;
  intro: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
};

const articles: Article[] = [
  {
    slug: "why-every-business-in-puducherry-needs-a-professional-website",
    title: "Why Every Business in Puducherry Needs a Professional Website",
    description:
      "Learn why businesses in Puducherry need a professional website to build trust, improve SEO visibility, and create a stronger first impression online.",
    category: "Web Design",
    location: "Puducherry",
    date: "January 2026",
    image: "/blog/blog-01.jpg",
    imageAlt: "Professional website design setup for a business in Puducherry",
    intro:
      "For many businesses in Puducherry, the website is now the first place where customers judge credibility. Before someone calls, visits, or sends an inquiry, they often search online and make a decision based on what they see in the first few seconds. A professional website helps shape that first impression in a stronger and more trusted way.",
    sections: [
      {
        heading: "A website is often your first business impression",
        paragraphs: [
          "Customers today compare businesses quickly. They check design quality, clarity, mobile experience, and how trustworthy the brand feels. A business with a premium website instantly looks more established than one with no website or an outdated digital presence.",
          "In Puducherry, where local businesses are growing in both offline and online competition, this first impression matters even more. A website should not only look attractive. It should also help customers feel that your business is serious, reliable, and ready to serve them professionally.",
        ],
      },
      {
        heading: "Trust and credibility are built visually",
        paragraphs: [
          "A professional website creates trust through layout, spacing, typography, image quality, responsiveness, and content clarity. These design details seem small, but together they tell customers whether your business feels polished or unprepared.",
          "When a website feels premium, visitors become more comfortable exploring your services, reading your information, and taking the next step. That trust directly affects inquiries, leads, and how your brand is remembered.",
        ],
      },
      {
        heading: "A strong website supports SEO and discoverability",
        paragraphs: [
          "A well-built website also improves your visibility in search engines. Clean structure, proper headings, strong content, mobile responsiveness, and metadata all help search engines understand your pages more clearly.",
          "For businesses in Puducherry, this means better opportunities to appear for local searches, service-related terms, and location-based queries. A professional website is not just a visual asset. It is also a long-term search and visibility tool.",
        ],
      },
      {
        heading: "Professional presentation helps conversion confidence",
        paragraphs: [
          "Customers are more likely to call, message, or submit an inquiry when the website feels reliable. A premium digital presentation gives visitors confidence that your service quality may also be strong.",
          "This is especially important for consultants, agencies, service providers, and local business owners. When someone sees a modern, professional website, they feel more comfortable trusting the brand behind it.",
        ],
      },
      {
        heading: "Conclusion",
        paragraphs: [
          "A professional website is now one of the most important business assets for brands in Puducherry. It improves trust, supports discoverability, creates stronger first impressions, and helps your business look more established online.",
          "If your goal is to grow with a stronger digital presence, a premium website is not just a design choice. It is a business decision.",
        ],
      },
    ],
  },
  {
    slug: "how-digital-marketing-helps-local-businesses-grow-in-chennai",
    title: "How Digital Marketing Helps Local Businesses Grow in Chennai",
    description:
      "Discover how digital marketing helps Chennai businesses improve visibility, attract the right audience, and generate stronger leads through SEO and online campaigns.",
    category: "Digital Marketing",
    location: "Chennai",
    date: "February 2026",
    image: "/blog/blog-02.jpg",
    imageAlt: "Digital marketing dashboard and business growth strategy for Chennai",
    intro:
      "Local businesses in Chennai operate in a fast-moving digital environment where visibility matters more than ever. Customers search online before making decisions, and brands that appear clearly and consistently often gain an advantage. Digital marketing helps businesses stay visible, relevant, and competitive in that process.",
    sections: [
      {
        heading: "Visibility matters before customers make contact",
        paragraphs: [
          "Most buying journeys begin with a search, a social media post, a recommendation, or an online comparison. If a business is not visible during that journey, it may never enter the customerâ€™s shortlist.",
          "Digital marketing helps brands in Chennai appear where their audience is already spending time. Through search visibility, social media support, and campaign activity, businesses can remain more present during the decision-making stage.",
        ],
      },
      {
        heading: "SEO creates long-term discoverability",
        paragraphs: [
          "Search engine optimization helps businesses appear in relevant searches over time. It improves the likelihood that customers will find your services when they search for business categories, local solutions, or service-related questions.",
          "For Chennai businesses, SEO is especially useful because it supports local intent. Customers often search with both service needs and location in mind. A strong SEO structure helps a business capture that traffic in a more sustainable way.",
        ],
      },
      {
        heading: "Campaigns can accelerate lead flow",
        paragraphs: [
          "While SEO supports long-term growth, digital campaigns can help create more immediate visibility. Paid campaigns, promotional pushes, and targeted marketing efforts help businesses reach the right audience faster.",
          "Campaigns also give brands more control over visibility. This can be valuable when launching a new service, promoting an offer, or trying to grow awareness in a competitive category.",
        ],
      },
      {
        heading: "Consistent messaging builds trust",
        paragraphs: [
          "Digital marketing is not only about traffic. It is also about brand communication. When messaging is consistent across website content, social media, landing pages, and campaigns, customers gain a clearer understanding of what the business offers.",
          "That clarity builds trust. Businesses that communicate consistently often look more established, more professional, and easier to remember.",
        ],
      },
      {
        heading: "Conclusion",
        paragraphs: [
          "Digital marketing helps local businesses in Chennai become more visible, more credible, and more competitive online. It supports stronger discoverability, better brand communication, and a more reliable path to customer inquiries.",
          "For growth-minded businesses, digital marketing is not only promotional. It is a strategic part of building a stronger online presence.",
        ],
      },
    ],
  },
  {
    slug: "what-makes-a-website-look-premium-and-trustworthy",
    title: "What Makes a Website Look Premium and Trustworthy",
    description:
      "Understand the design, structure, speed, and clarity elements that make a website feel premium and build customer trust from the first visit.",
    category: "Website Strategy",
    location: "Puducherry & Chennai",
    date: "March 2026",
    image: "/blog/blog-03.jpg",
    imageAlt: "Premium business website interface showing trust-focused design",
    intro:
      "A premium website is not defined by decoration alone. It is shaped by discipline, clarity, consistency, and trust. When the right design and structural elements work together, the result feels more refined and gives customers confidence in the business behind it.",
    sections: [
      {
        heading: "Typography and spacing influence perception",
        paragraphs: [
          "Strong typography gives a brand authority. Poor typography makes a website feel less considered. Font hierarchy, readable spacing, and clean alignment all affect how premium a website feels to the user.",
          "Spacing is equally important. White space helps content breathe and makes the interface feel more deliberate. Premium websites rarely feel crowded or rushed.",
        ],
      },
      {
        heading: "Clarity builds confidence",
        paragraphs: [
          "A trustworthy website is easy to understand. Visitors should quickly know what the business does, what services are offered, and what action they should take next.",
          "Clear headlines, strong section hierarchy, concise messaging, and focused content structure all make a website feel more professional and easier to trust.",
        ],
      },
      {
        heading: "Responsiveness and speed matter",
        paragraphs: [
          "A website that performs well on mobile immediately feels more modern and serious. If the site breaks on smaller screens, feels slow, or becomes difficult to use, trust falls quickly.",
          "Speed is also part of quality perception. Fast-loading pages signal professionalism and improve the overall user experience. Premium brands rarely feel technically weak online.",
        ],
      },
      {
        heading: "Consistency strengthens the brand",
        paragraphs: [
          "Color discipline, button styling, icon style, image tone, and layout rhythm should all feel connected. Inconsistent design makes a website feel unfinished.",
          "Consistency creates the sense that the brand is organized and intentional. That directly influences trust and how users remember the business.",
        ],
      },
      {
        heading: "Conclusion",
        paragraphs: [
          "A premium and trustworthy website is built through design quality, clear messaging, responsiveness, speed, and consistency. These are the details that shape perception from the first few seconds.",
          "When those fundamentals are handled well, a website becomes more than a visual presence. It becomes a strong business asset that supports trust, credibility, and growth.",
        ],
      },
    ],
  },
];

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found",
      description: "The requested blog article could not be found.",
    };
  }

  return {
    title: article.title,
    description: article.description,
    keywords: [
      article.title,
      article.category,
      article.location,
      "Aarivu Studio blog",
      "Web design blog Puducherry",
      "Digital marketing blog Chennai",
    ],
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `${siteConfig.url}/blog/${article.slug}`,
      type: "article",
      images: [
        {
          url: article.image,
          alt: article.imageAlt,
        },
      ],
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = articles.filter((item) => item.slug !== article.slug);

  return (
    <main className="bg-white text-zinc-950">
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#ffffff_0%,#fff7f7_38%,#fff_68%,#fafafa_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(127,29,29,0.08),transparent_24%)]" />
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-4xl">
            <Link
              href="/blog"
              className={`${quicksand.className} inline-flex items-center gap-2 text-sm font-semibold text-red-700 transition hover:translate-x-[-2px] hover:text-red-800`}
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-medium text-zinc-500">
              <span className="rounded-full bg-red-50 px-3 py-1 text-red-700">
                {article.category}
              </span>

              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {article.location}
              </span>

              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" />
                {article.date}
              </span>
            </div>

            <h1
              className={`${quicksand.className} mt-5 text-4xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl`}
            >
              {article.title}
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-600 sm:text-lg">
              {article.description}
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-14">
        <Container>
          <div className="mx-auto max-w-5xl">
            <div className="relative aspect-square overflow-hidden rounded-[34px] border border-black/6 bg-zinc-100 shadow-[0_18px_50px_rgba(0,0,0,0.06)] sm:aspect-[16/8] lg:aspect-[16/7]">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 1200px"
                priority
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <article className="prose prose-zinc max-w-none">
              <p className="text-lg leading-9 text-zinc-700">{article.intro}</p>

              {article.sections.map((section) => (
                <section key={section.heading} className="mt-10">
                  <h2
                    className={`${quicksand.className} text-3xl font-bold tracking-tight text-zinc-950`}
                  >
                    {section.heading}
                  </h2>

                  <div className="mt-5 space-y-5">
                    {section.paragraphs.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-base leading-8 text-zinc-700 sm:text-[17px]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </article>
          </div>
        </Container>
      </section>

      <section className="bg-[#fafafa] py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-5xl">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p
                  className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-red-700`}
                >
                  Related Articles
                </p>
                <h2
                  className={`${quicksand.className} mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl`}
                >
                  Continue exploring more insights
                </h2>
              </div>

              <Link
                href="/blog"
                className={`${quicksand.className} hidden items-center gap-2 text-sm font-semibold text-zinc-900 transition hover:translate-x-1 hover:text-red-700 sm:inline-flex`}
              >
                View all articles
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {relatedArticles.map((item) => (
                <article
                  key={item.slug}
                  className="group overflow-hidden rounded-[30px] border border-black/6 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(0,0,0,0.10)]"
                >
                  <Link href={`/blog/${item.slug}`} className="block">
                    <div className="relative aspect-square overflow-hidden bg-zinc-100">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  </Link>

                  <div className="p-6 sm:p-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-red-700">
                      {item.category}
                    </p>

                    <h3
                      className={`${quicksand.className} mt-4 text-2xl font-bold leading-tight text-zinc-950`}
                    >
                      <Link
                        href={`/blog/${item.slug}`}
                        className="transition hover:text-red-700"
                      >
                        {item.title}
                      </Link>
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-zinc-600">
                      {item.description}
                    </p>

                    <Link
                      href={`/blog/${item.slug}`}
                      className={`${quicksand.className} mt-6 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 transition duration-300 hover:translate-x-1 hover:text-red-700`}
                    >
                      Read article
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
