import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import {
  ArrowRight,
  BadgeCheck,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShoppingBag,
  Sparkles,
  Store,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Explore Aarivu Studio pricing for premium website design and development services in Puducherry and Chennai, including Starter, Business, and Ecommerce packages.",
  keywords: [
    "Website pricing Puducherry",
    "Web design pricing Chennai",
    "Ecommerce website cost Puducherry",
    "Business website pricing Chennai",
    "Aarivu Studio pricing",
  ],
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Pricing | Aarivu Studio",
    description:
      "Premium website pricing plans for businesses in Puducherry and Chennai including Starter, Business, and Ecommerce packages.",
    url: `${siteConfig.url}/pricing`,
    type: "website",
  },
};

type Plan = {
  name: string;
  price: string;
  icon: LucideIcon;
  short: string;
  description: string;
  features: string[];
  idealFor: string;
  accent: string;
  type: "starter" | "business" | "ecommerce";
};

const plans: Plan[] = [
  {
    name: "Starter",
    price: "From Rs 10,000",
    icon: Sparkles,
    short: "A premium starting package for businesses that need a clean and professional online presence.",
    description:
      "The Starter package is ideal for personal brands, startups, consultants, and small businesses that want a high-quality website with a refined design, responsive layout, and a strong digital first impression. It is built for businesses that want to launch quickly with premium presentation and clear structure.",
    features: [
      "Premium responsive website design",
      "Essential business pages",
      "Mobile-friendly layout",
      "Basic SEO-friendly structure",
      "Contact and inquiry section",
      "Clean premium user experience",
    ],
    idealFor:
      "Best for startups, personal brands, service businesses, and professionals who want a premium website at an accessible starting price.",
    accent: "from-[#4b0c12] to-[#7f1018]",
    type: "starter",
  },
  {
    name: "Business",
    price: "From Rs 15,000",
    icon: Globe,
    short: "A stronger business package designed for companies that need a more complete and conversion-focused web presence.",
    description:
      "The Business package is designed for growing brands that need a more established website with premium layout sections, stronger content structure, better conversion flow, and a more polished business presence. It is perfect for businesses ready to position themselves more seriously online.",
    features: [
      "Custom design and development",
      "Expanded page structure",
      "Premium layout sections",
      "SEO-aware content structure",
      "Lead-focused calls-to-action",
      "Improved trust and brand presentation",
    ],
    idealFor:
      "Best for companies, local businesses, agencies, and service brands that want a more complete professional website with stronger credibility.",
    accent: "from-[#4a0a10] to-[#821019]",
    type: "business",
  },
  {
    name: "Ecommerce",
    price: "From Rs 22,000",
    icon: ShoppingBag,
    short: "A premium ecommerce package for businesses that want to sell products with a professional and mobile-friendly storefront.",
    description:
      "The Ecommerce package is ideal for product-based businesses that need a premium online store with product presentation, shopping flow, clear structure, and better trust. It is designed to help businesses sell more professionally while maintaining a strong premium brand image.",
    features: [
      "Premium ecommerce storefront",
      "Product listing structure",
      "Mobile-friendly shopping experience",
      "Trust-focused product presentation",
      "Clean cart and inquiry flow",
      "Scalable structure for store growth",
    ],
    idealFor:
      "Best for businesses selling products online and brands that want an ecommerce website with premium visual quality and user trust.",
    accent: "from-[#4f0b11] to-[#8a121c]",
    type: "ecommerce",
  },
];

const notes = [
  "Final pricing may vary depending on pages, features, integrations, and custom functionality.",
  "SEO depth, content writing, branding, product uploads, and advanced features can be added as custom upgrades.",
  "All packages are designed with a premium business presentation and mobile responsiveness in mind.",
];

export default function PricingPage() {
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
                Pricing
              </p>

              <h1
                className={`${quicksand.className} mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl`}
              >
                Clear premium pricing for businesses at every stage.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg">
                Aarivu Studio offers premium website pricing for businesses in
                Puducherry and Chennai that want professional design, modern
                development, stronger credibility, and a more polished online
                presence.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {plans.map((plan) => (
                  <a
                    key={plan.name}
                    href={`#${plan.name.toLowerCase()}`}
                    className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800 transition hover:border-red-300 hover:bg-red-100"
                  >
                    {plan.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-[34px] border border-black/6 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:p-8">
              <PricingHeroIllustration />
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <QuickStat value="3" label="Core Pricing Plans" />
                <QuickStat value="Premium" label="Business Presentation" />
                <QuickStat value="Mobile" label="Responsive Delivery" />
                <QuickStat value="SEO" label="Search-Aware Structure" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Pricing cards */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <p
              className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-red-700`}
            >
              Packages
            </p>
            <h2
              className={`${quicksand.className} mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl`}
            >
              Choose the right website package for your business goals
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-zinc-600 sm:text-lg">
              Each pricing package is structured to give your business a more
              professional, modern, and growth-ready online presence.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => {
              const Icon = plan.icon;

              return (
                <article
                  id={plan.name.toLowerCase()}
                  key={plan.name}
                  className="rounded-[32px] border border-black/6 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.06)]"
                >
                  <div className={`rounded-t-[32px] bg-gradient-to-br ${plan.accent} p-8 text-white`}>
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-[20px] bg-white shadow-[0_12px_24px_rgba(0,0,0,0.14)]">
                      <Icon className="h-8 w-8 text-black" />
                    </div>

                    <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-white/78">
                      {plan.name} Package
                    </p>

                    <h2
                      className={`${quicksand.className} mt-3 text-3xl font-bold text-white`}
                    >
                      {plan.price}
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-white/88">
                      {plan.short}
                    </p>
                  </div>

                  <div className="p-8">
                    <p className="text-sm leading-8 text-zinc-600">
                      {plan.description}
                    </p>

                    <div className="mt-6 rounded-[24px] border border-red-100 bg-red-50 p-5">
                      <p
                        className={`${quicksand.className} text-sm font-semibold uppercase tracking-[0.18em] text-red-700`}
                      >
                        Ideal For
                      </p>
                      <p className="mt-3 text-sm leading-7 text-zinc-700">
                        {plan.idealFor}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-zinc-700">
                          <span className="mt-2.5 h-2.5 w-2.5 rounded-full bg-red-700" />
                          <span className="leading-7">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <a
                        href="/contact"
                        className={`${quicksand.className} inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6f0910] to-[#8f0c15] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(111,9,16,0.20)] transition duration-300 hover:-translate-y-[1px] hover:from-[#5c070d] hover:to-[#7b0a12]`}
                      >
                        Request Quote
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Notes */}
      <section className="bg-[#fafafa] py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p
                className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-red-700`}
              >
                Pricing Notes
              </p>
              <h2
                className={`${quicksand.className} mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl`}
              >
                Flexible pricing with room for premium upgrades
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg">
                Our packages give you a clear starting point, while allowing
                space for advanced design, content, features, and integrations
                depending on your business needs.
              </p>
            </div>

            <div className="grid gap-5">
              {notes.map((note, index) => (
                <article
                  key={index}
                  className="rounded-[28px] border border-black/6 bg-white p-7 shadow-[0_16px_40px_rgba(0,0,0,0.05)]"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-[16px] bg-red-50">
                    <BadgeCheck className="h-6 w-6 text-red-700" />
                  </div>
                  <p className="mt-4 text-sm leading-7 text-zinc-700">{note}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Contact section */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="rounded-[36px] border border-black/6 bg-gradient-to-br from-[#4b0c12] to-[#7f1018] p-8 text-white shadow-[0_18px_50px_rgba(0,0,0,0.08)] sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <p
                  className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-white/80`}
                >
                  Contact Us
                </p>
                <h2
                  className={`${quicksand.className} mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl`}
                >
                  Let’s find the right package for your business
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-white/88 sm:text-lg">
                  Tell us about your project and we’ll help you choose the most
                  suitable website package based on your goals, features, and
                  business growth plans.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
                  >
                    <Phone className="h-4 w-4" />
                    {siteConfig.phone}
                  </a>

                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-3 rounded-full border border-white/16 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/14"
                  >
                    <Mail className="h-4 w-4" />
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <ContactCard
                  icon={<Store className="h-5 w-5 text-black" />}
                  title="Starter"
                  text="A clean premium website to launch your digital presence professionally."
                />
                <ContactCard
                  icon={<Globe className="h-5 w-5 text-black" />}
                  title="Business"
                  text="A more complete business website built for credibility and lead generation."
                />
                <ContactCard
                  icon={<ShoppingBag className="h-5 w-5 text-black" />}
                  title="Ecommerce"
                  text="A product-focused website with a more structured and scalable online store experience."
                />
                <ContactCard
                  icon={<MapPin className="h-5 w-5 text-black" />}
                  title="Location"
                  text={siteConfig.address}
                />
              </div>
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

function ContactCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <article className="rounded-[24px] border border-white/14 bg-white/10 p-5 backdrop-blur">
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
}

function PricingHeroIllustration() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-black/6 bg-[linear-gradient(135deg,#ffffff_0%,#fff4f4_38%,#ffffff_68%,#fafafa_100%)] p-6">
      <svg
        viewBox="0 0 520 320"
        className="h-auto w-full"
        role="img"
        aria-label="Premium pricing illustration"
      >
        <defs>
          <linearGradient id="pricingLine" x1="0" x2="1">
            <stop offset="0%" stopColor="#7f1018" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect x="40" y="44" width="440" height="232" rx="28" fill="#ffffff" stroke="rgba(0,0,0,0.08)" />
        <rect x="72" y="78" width="110" height="150" rx="20" fill="#fafafa" stroke="rgba(0,0,0,0.07)" />
        <rect x="204" y="78" width="110" height="118" rx="20" fill="#4b0c12" />
        <rect x="336" y="78" width="110" height="170" rx="20" fill="#fafafa" stroke="rgba(0,0,0,0.07)" />

        <rect x="92" y="98" width="70" height="14" rx="7" fill="rgba(0,0,0,0.08)" />
        <rect x="224" y="98" width="70" height="14" rx="7" fill="rgba(255,255,255,0.40)" />
        <rect x="356" y="98" width="70" height="14" rx="7" fill="rgba(0,0,0,0.08)" />

        <path
          d="M92 208 C124 194, 150 188, 180 162 S238 120, 274 132 S334 122, 388 88"
          fill="none"
          stroke="url(#pricingLine)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="274" cy="132" r="8" fill="#f59e0b" />
        <circle cx="388" cy="88" r="9" fill="#7f1018" />
      </svg>
    </div>
  );
}
