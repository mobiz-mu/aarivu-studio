
import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import {
  ArrowRight,
  BadgeHelp,
  Globe,
  Lightbulb,
  MonitorSmartphone,
  Search,
  Sparkles,
  MessageCircle,
  Phone,
  Mail,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Aarivu Studio services, website pricing, timelines, SEO, app development, and digital projects in Puducherry and Chennai.",
  keywords: [
    "Aarivu Studio FAQ",
    "Website design FAQ Puducherry",
    "Web development FAQ Chennai",
    "SEO website questions",
    "Digital marketing FAQ Puducherry",
    "App development FAQ Chennai",
  ],
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "FAQ | Aarivu Studio",
    description:
      "Find answers about Aarivu Studio services, process, pricing, SEO, timelines, and digital project delivery.",
    url: `${siteConfig.url}/faq`,
    type: "website",
  },
};

const faqs = [
  {
    q: "What services does Aarivu Studio provide?",
    a: "Aarivu Studio provides premium web design, website development, app development, SaaS app development, digital marketing, branding support, and graphic design services for businesses in Puducherry, Chennai, and beyond.",
  },
  {
    q: "Do you create mobile-friendly websites?",
    a: "Yes. Every website is built with a mobile-first and responsive approach so it performs smoothly across Android phones, iPhones, tablets, laptops, and desktop screens.",
  },
  {
    q: "Is SEO included in the website build?",
    a: "Yes. We build websites with SEO-friendly structure, clean heading hierarchy, page metadata, readable content flow, and performance-conscious implementation to support visibility in search engines.",
  },
  {
    q: "Do you work only with businesses in Puducherry?",
    a: "No. While Aarivu Studio is based in Puducherry, we work with businesses across Chennai, other parts of India, and clients beyond local regions as well.",
  },
  {
    q: "How do I get a quote for my project?",
    a: "You can contact us through the Contact page, WhatsApp, phone, or email and share your project requirements. Based on your goals, features, and scope, we will guide you toward the right package or custom quote.",
  },
  {
    q: "Can you redesign an existing website?",
    a: "Yes. We can redesign outdated websites to improve presentation, mobile responsiveness, structure, trust, and overall premium business appearance.",
  },
  {
    q: "How long does a website project usually take?",
    a: "The timeline depends on the project scope, number of pages, content readiness, and custom features. Simpler websites can move faster, while larger business websites and custom systems take more time to refine properly.",
  },
  {
    q: "Do you build ecommerce websites too?",
    a: "Yes. We build premium ecommerce websites with product structure, trust-focused layouts, mobile-friendly shopping flows, and scalable presentation for businesses that want to sell online professionally.",
  },
  {
    q: "Can you help with both design and development?",
    a: "Yes. Aarivu Studio handles both design and development so your project feels more cohesive, premium, and strategically aligned from visual direction to final implementation.",
  },
  {
    q: "Why should I choose a premium website instead of a basic one?",
    a: "A premium website creates stronger first impressions, better trust, cleaner user experience, and a more professional brand image. It supports long-term business growth more effectively than a low-quality or generic website.",
  },
];

const quickPoints = [
  {
    icon: Sparkles,
    title: "Premium Execution",
    text: "Clean, refined, and business-focused digital delivery.",
  },
  {
    icon: Search,
    title: "SEO-Aware Structure",
    text: "Built with search visibility and discoverability in mind.",
  },
  {
    icon: MonitorSmartphone,
    title: "Responsive by Default",
    text: "Designed to work beautifully on all major devices.",
  },
  {
    icon: Globe,
    title: "Growth-Ready",
    text: "Structured for trust, conversions, and long-term digital use.",
  },
];

export default function FaqPage() {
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
                FAQ
              </p>

              <h1
                className={`${quicksand.className} mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl`}
              >
                Answers to common questions about our services and process.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg">
                Explore quick answers about our websites, app development, SEO,
                digital marketing, project timelines, pricing approach, and how
                Aarivu Studio works with businesses in Puducherry and Chennai.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800">
                  Websites
                </span>
                <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800">
                  SEO
                </span>
                <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800">
                  Apps
                </span>
                <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800">
                  Digital Marketing
                </span>
              </div>
            </div>

            <div className="rounded-[34px] border border-black/6 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:p-8">
              <FaqHeroIllustration />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {quickPoints.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-[22px] border border-black/6 bg-[#fafafa] p-4"
                    >
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-red-50">
                        <Icon className="h-5 w-5 text-red-700" />
                      </div>
                      <h3
                        className={`${quicksand.className} mt-4 text-lg font-bold text-zinc-950`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-zinc-600">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Intro */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <p
              className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-red-700`}
            >
              Frequently Asked Questions
            </p>

            <h2
              className={`${quicksand.className} mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl`}
            >
              Clear answers for businesses planning their next digital move
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-zinc-600 sm:text-lg">
              These answers are designed to help you understand how we approach
              premium websites, apps, SEO, design, and digital growth for modern
              businesses.
            </p>
          </div>
        </Container>
      </section>

      {/* FAQ list */}
      <section className="pb-20 sm:pb-24">
        <Container>
          <div className="mx-auto grid max-w-5xl gap-5">
            {faqs.map((faq, index) => (
              <details
                key={faq.q}
                className="group rounded-[30px] border border-black/6 bg-white p-6 shadow-[0_16px_40px_rgba(0,0,0,0.05)] transition hover:shadow-[0_20px_48px_rgba(0,0,0,0.08)] sm:p-7"
              >
                <summary className="flex cursor-pointer list-none items-start gap-4">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-red-50">
                    <BadgeHelp className="h-6 w-6 text-red-700" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-700">
                      Question {index + 1}
                    </p>
                    <h3
                      className={`${quicksand.className} mt-2 text-xl font-bold leading-tight text-zinc-950 sm:text-2xl`}
                    >
                      {faq.q}
                    </h3>
                  </div>

                  <div className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/8 bg-white text-zinc-700 transition group-open:rotate-90">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </summary>

                <div className="pl-16 pt-5 sm:pl-16">
                  <p className="max-w-3xl text-sm leading-8 text-zinc-600 sm:text-base">
                    {faq.a}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#fafafa] py-16 sm:py-20">
        <Container>
          <div className="rounded-[36px] border border-black/6 bg-gradient-to-br from-[#4b0c12] to-[#7f1018] p-8 text-white shadow-[0_18px_50px_rgba(0,0,0,0.08)] sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <p
                  className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-white/80`}
                >
                  Need More Help?
                </p>

                <h2
                  className={`${quicksand.className} mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl`}
                >
                  Let’s talk about your website or digital project
                </h2>

                <p className="mt-5 max-w-2xl text-base leading-8 text-white/88 sm:text-lg">
                  If your question is not listed here, contact Aarivu Studio and
                  we’ll guide you based on your project goals, scope, and business
                  direction.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <ContactCard
                  icon={<Phone className="h-5 w-5 text-black" />}
                  title="Call Us"
                  text={siteConfig.phone}
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                />
                <ContactCard
                  icon={<Mail className="h-5 w-5 text-black" />}
                  title="Email Us"
                  text={siteConfig.email}
                  href={`mailto:${siteConfig.email}`}
                />
                <ContactCard
                  icon={<MessageCircle className="h-5 w-5 text-black" />}
                  title="WhatsApp"
                  text="Send your project details directly on WhatsApp"
                  href={`https://wa.me/${siteConfig.phone.replace(/[^\d]/g, "")}`}
                />
                <ContactCard
                  icon={<Lightbulb className="h-5 w-5 text-black" />}
                  title="Project Advice"
                  text="Get guidance on websites, apps, SEO, and digital growth"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

function ContactCard({
  icon,
  title,
  text,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  href?: string;
}) {
  const card = (
    <article className="rounded-[24px] border border-white/14 bg-white/10 p-5 backdrop-blur transition hover:bg-white/14">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-[16px] bg-white">
        {icon}
      </div>

      <h3
        className={`${quicksand.className} mt-4 text-xl font-bold text-white`}
      >
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-white/85">{text}</p>
    </article>
  );

  if (href) {
    return (
      <a href={href} className="block">
        {card}
      </a>
    );
  }

  return card;
}

function FaqHeroIllustration() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-black/6 bg-[linear-gradient(135deg,#ffffff_0%,#fff4f4_38%,#ffffff_68%,#fafafa_100%)] p-6">
      <svg
        viewBox="0 0 520 320"
        className="h-auto w-full"
        role="img"
        aria-label="Premium FAQ illustration"
      >
        <defs>
          <linearGradient id="faqLine" x1="0" x2="1">
            <stop offset="0%" stopColor="#7f1018" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect
          x="40"
          y="42"
          width="440"
          height="236"
          rx="28"
          fill="#ffffff"
          stroke="rgba(0,0,0,0.08)"
        />
        <rect
          x="76"
          y="78"
          width="160"
          height="142"
          rx="22"
          fill="#fafafa"
          stroke="rgba(0,0,0,0.07)"
        />
        <rect x="260" y="78" width="180" height="28" rx="14" fill="#4b0c12" />
        <rect
          x="260"
          y="124"
          width="154"
          height="16"
          rx="8"
          fill="rgba(0,0,0,0.09)"
        />
        <rect
          x="260"
          y="154"
          width="168"
          height="16"
          rx="8"
          fill="rgba(0,0,0,0.08)"
        />
        <rect
          x="260"
          y="186"
          width="100"
          height="22"
          rx="11"
          fill="#fff4f4"
        />
        <circle cx="156" cy="148" r="36" fill="#7f1018" />
        <path
          d="M318 212 C344 188, 366 176, 392 146 S434 108, 454 96"
          fill="none"
          stroke="url(#faqLine)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="392" cy="146" r="8" fill="#f59e0b" />
        <circle cx="454" cy="96" r="9" fill="#7f1018" />
        <text
          x="156"
          y="158"
          textAnchor="middle"
          fontSize="42"
          fontWeight="700"
          fill="#ffffff"
        >
          ?
        </text>
      </svg>
    </div>
  );
}