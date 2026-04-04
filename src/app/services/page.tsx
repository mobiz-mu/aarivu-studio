import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import {
  ArrowRight,
  BadgeCheck,
  Code2,
  Globe,
  LayoutDashboard,
  Megaphone,
  Palette,
  PenTool,
  Search,
  Smartphone,
  Sparkles,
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
  title: "Services",
  description:
    "Explore Aarivu Studio services including web design, website development, app development, SaaS app development, graphic design, and digital marketing in Puducherry and Chennai.",
  keywords: [
    "Web design Puducherry",
    "Website development Chennai",
    "App development Puducherry",
    "Digital marketing Chennai",
    "Graphic design Puducherry",
    "SaaS app development Chennai",
    "Aarivu Studio services",
  ],
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services | Aarivu Studio",
    description:
      "Premium digital services for businesses in Puducherry and Chennai including websites, apps, SaaS, branding, and digital marketing.",
    url: `${siteConfig.url}/services`,
    type: "website",
  },
};

type Service = {
  id:
    | "app-development"
    | "web-design-development"
    | "web-design"
    | "digital-marketing"
    | "saas-app-development"
    | "graphic-design";
  icon: LucideIcon;
  title: string;
  short: string;
  description: string;
  bullets: string[];
  seoText: string;
  accent: string;
};

const services: Service[] = [
  {
    id: "app-development",
    icon: Smartphone,
    title: "App Development",
    short: "Custom mobile and business applications built for usability and growth.",
    description:
      "We develop premium app solutions for businesses that want streamlined user experiences, smart workflows, and scalable digital products. Our app development services are tailored for brands that need modern mobile-ready solutions with clean structure and long-term flexibility.",
    bullets: [
      "Android-friendly business apps",
      "Internal workflow and operations apps",
      "Scalable architecture for future growth",
      "Clean user experience and responsive flows",
    ],
    seoText:
      "Our app development services in Puducherry and Chennai help businesses launch practical, modern, and growth-focused digital products with premium UX and structured development.",
    accent: "from-[#4b0c12] to-[#7f1018]",
  },
  {
    id: "web-design-development",
    icon: Globe,
    title: "Web Design & Development",
    short: "Premium websites built for trust, performance, and stronger business conversions.",
    description:
      "We create professional websites that combine executive design, responsive development, SEO-aware structure, and clean performance. Every website is built to help your business look credible, modern, and ready to convert visitors into real inquiries.",
    bullets: [
      "Custom responsive websites",
      "Performance-focused development",
      "SEO-ready structure and clean layout",
      "Conversion-focused page architecture",
    ],
    seoText:
      "Our web design and development services in Puducherry and Chennai are built for businesses that want premium digital presentation, faster websites, and stronger online trust.",
    accent: "from-[#4a0a10] to-[#821019]",
  },
  {
    id: "web-design",
    icon: PenTool,
    title: "Web Design",
    short: "Modern design systems that make your brand look premium and trustworthy.",
    description:
      "Our web design service focuses on visual hierarchy, interface clarity, user trust, and premium presentation. We design websites and landing pages that help businesses communicate more effectively and stand out with cleaner, stronger digital branding.",
    bullets: [
      "Premium UI and UX direction",
      "Landing page design",
      "Brand-led website layouts",
      "Trust-focused visual presentation",
    ],
    seoText:
      "Our web design services help businesses in Puducherry and Chennai build premium digital branding with elegant layouts, better usability, and stronger visual credibility.",
    accent: "from-[#471016] to-[#751118]",
  },
  {
    id: "digital-marketing",
    icon: Megaphone,
    title: "Digital Marketing",
    short: "Search, visibility, and growth strategies designed for modern businesses.",
    description:
      "We help businesses improve online reach through SEO-focused content, campaign support, performance thinking, and digital visibility strategy. Our marketing approach is designed for brands that want stronger lead flow, better reach, and more consistent digital growth.",
    bullets: [
      "SEO and search visibility strategy",
      "Campaign support and ad direction",
      "Social media creative support",
      "Lead-focused digital planning",
    ],
    seoText:
      "Our digital marketing services in Puducherry and Chennai help businesses improve discoverability, lead generation, and online growth through premium strategy and cleaner execution.",
    accent: "from-[#4f0b11] to-[#8a121c]",
  },
  {
    id: "saas-app-development",
    icon: LayoutDashboard,
    title: "SaaS App Development",
    short: "Scalable SaaS platforms for startups and service businesses that need automation.",
    description:
      "We build premium SaaS products and custom systems for businesses that need dashboards, workflows, user roles, and scalable digital operations. Our SaaS development approach focuses on clarity, usability, and long-term business value.",
    bullets: [
      "Admin dashboards and user systems",
      "Workflow-based product architecture",
      "Scalable SaaS planning and structure",
      "Business-oriented UX for software products",
    ],
    seoText:
      "Our SaaS app development services in Puducherry and Chennai help businesses and startups launch cleaner software systems with premium UX and scalable architecture.",
    accent: "from-[#490c13] to-[#78111a]",
  },
  {
    id: "graphic-design",
    icon: Palette,
    title: "Graphic Design",
    short: "Professional visuals that elevate your brand identity and communication.",
    description:
      "We create premium graphic design assets that help brands look consistent, polished, and more memorable across digital channels. From brand visuals to campaign creatives, we focus on design that communicates quality and business value.",
    bullets: [
      "Brand visuals and design systems",
      "Social media graphics",
      "Marketing creatives and campaigns",
      "Cleaner visual identity presentation",
    ],
    seoText:
      "Our graphic design services in Puducherry and Chennai help brands improve visual consistency, communication quality, and premium digital presentation.",
    accent: "from-[#4d0b12] to-[#83111a]",
  },
];

export default function ServicesPage() {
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
                Our Services
              </p>

              <h1
                className={`${quicksand.className} mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl`}
              >
                Full-service digital solutions tailored for modern businesses in
                Puducherry and Chennai.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg">
                Aarivu Studio provides premium web design, website development,
                app development, SaaS systems, graphic design, and digital
                marketing services that help businesses build stronger trust,
                visibility, and growth online.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {services.map((service) => (
                  <a
                    key={service.id}
                    href={`#${service.id}`}
                    className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800 transition hover:border-red-300 hover:bg-red-100"
                  >
                    {service.title}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-[34px] border border-black/6 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:p-8">
              <ServicesHeroIllustration />
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <QuickStat value="6" label="Core Premium Services" />
                <QuickStat value="SEO" label="Search-Focused Structure" />
                <QuickStat value="Mobile" label="Responsive Delivery" />
                <QuickStat value="Modern" label="Business-Ready Execution" />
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
              Premium Service Areas
            </p>
            <h2
              className={`${quicksand.className} mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl`}
            >
              Designed for brands that want stronger trust, cleaner execution,
              and better digital growth.
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-zinc-600 sm:text-lg">
              Every service is crafted to help businesses present themselves more
              professionally online with better usability, stronger visual
              quality, and a premium business-first digital experience.
            </p>
          </div>
        </Container>
      </section>

      {/* Anchored service sections */}
      <section className="pb-20 sm:pb-24">
        <Container>
          <div className="space-y-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              const reverse = index % 2 === 1;

              return (
                <section
                  id={service.id}
                  key={service.id}
                  className="scroll-mt-28 rounded-[34px] border border-black/6 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.05)]"
                >
                  <div
                    className={`grid items-stretch gap-0 lg:grid-cols-[1.02fr_0.98fr] ${
                      reverse ? "lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1" : ""
                    }`}
                  >
                    <div className="p-8 sm:p-10 lg:p-12">
                      <div className="inline-flex h-16 w-16 items-center justify-center rounded-[20px] bg-red-50">
                        <Icon className="h-8 w-8 text-red-700" />
                      </div>

                      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.24em] text-red-700">
                        Premium Service
                      </p>

                      <h2
                        className={`${quicksand.className} mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl`}
                      >
                        {service.title}
                      </h2>

                      <p className="mt-4 text-lg font-medium leading-8 text-zinc-700">
                        {service.short}
                      </p>

                      <p className="mt-5 text-sm leading-8 text-zinc-600 sm:text-base">
                        {service.description}
                      </p>

                      <ul className="mt-6 space-y-3">
                        {service.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-3 text-zinc-700">
                            <span className="mt-2.5 h-2.5 w-2.5 rounded-full bg-red-700" />
                            <span className="leading-7">{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 rounded-[24px] border border-red-100 bg-red-50 p-5">
                        <p
                          className={`${quicksand.className} text-sm font-semibold uppercase tracking-[0.18em] text-red-700`}
                        >
                          SEO Value
                        </p>
                        <p className="mt-3 text-sm leading-7 text-zinc-700">
                          {service.seoText}
                        </p>
                      </div>

                      <div className="mt-7">
                        <a
                          href="/contact"
                          className={`${quicksand.className} inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6f0910] to-[#8f0c15] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(111,9,16,0.20)] transition duration-300 hover:-translate-y-[1px] hover:from-[#5c070d] hover:to-[#7b0a12]`}
                        >
                          Start This Service
                          <ArrowRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>

                    <div className={`bg-gradient-to-br ${service.accent} p-8 sm:p-10 lg:p-12`}>
                      <div className="rounded-[28px] border border-white/14 bg-white/10 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.10)] backdrop-blur">
                        <ServiceIllustration type={service.id} />
                      </div>

                      <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        <DarkStat label="Premium Delivery" value="Yes" />
                        <DarkStat label="Responsive Ready" value="100%" />
                        <DarkStat label="SEO-Aware" value="Built In" />
                        <DarkStat label="Business Focus" value="Strong" />
                      </div>
                    </div>
                  </div>
                </section>
              );
            })}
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

function DarkStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-[22px] border border-white/14 bg-white/10 p-4 text-center text-white backdrop-blur">
      <p className={`${quicksand.className} text-2xl font-bold text-white`}>
        {value}
      </p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
        {label}
      </p>
    </div>
  );
}

function ServicesHeroIllustration() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-black/6 bg-[linear-gradient(135deg,#ffffff_0%,#fff4f4_38%,#ffffff_68%,#fafafa_100%)] p-6">
      <svg
        viewBox="0 0 520 320"
        className="h-auto w-full"
        role="img"
        aria-label="Premium services illustration"
      >
        <defs>
          <linearGradient id="servicesHeroLine" x1="0" x2="1">
            <stop offset="0%" stopColor="#7f1018" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect x="40" y="40" width="440" height="240" rx="28" fill="#ffffff" stroke="rgba(0,0,0,0.08)" />
        <rect x="72" y="72" width="180" height="110" rx="18" fill="#fafafa" stroke="rgba(0,0,0,0.07)" />
        <rect x="272" y="72" width="176" height="52" rx="18" fill="#4b0c12" />
        <rect x="272" y="142" width="176" height="76" rx="18" fill="#fafafa" stroke="rgba(0,0,0,0.07)" />
        <rect x="72" y="204" width="176" height="22" rx="11" fill="#fff4f4" />
        <path
          d="M98 166 C132 138, 150 144, 182 118 S228 92, 248 100"
          fill="none"
          stroke="url(#servicesHeroLine)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="182" cy="118" r="8" fill="#f59e0b" />
        <circle cx="248" cy="100" r="10" fill="#7f1018" />
      </svg>
    </div>
  );
}

function ServiceIllustration({
  type,
}: {
  type:
    | "app-development"
    | "web-design-development"
    | "web-design"
    | "digital-marketing"
    | "saas-app-development"
    | "graphic-design";
}) {
  if (type === "app-development") {
    return (
      <svg viewBox="0 0 520 300" className="h-auto w-full" role="img" aria-label="App development illustration">
        <rect x="120" y="28" width="180" height="244" rx="28" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.22)" />
        <rect x="144" y="64" width="132" height="24" rx="12" fill="rgba(255,255,255,0.18)" />
        <rect x="144" y="102" width="132" height="94" rx="18" fill="rgba(255,255,255,0.10)" />
        <rect x="144" y="210" width="60" height="26" rx="13" fill="#ffffff" />
        <rect x="216" y="210" width="60" height="26" rx="13" fill="rgba(255,255,255,0.16)" />
        <circle cx="210" cy="48" r="6" fill="#ffffff" />
        <path d="M340 84 L404 116 L340 148 Z" fill="#ffffff" opacity="0.95" />
        <rect x="338" y="168" width="84" height="20" rx="10" fill="rgba(255,255,255,0.16)" />
      </svg>
    );
  }

  if (type === "web-design-development") {
    return (
      <svg viewBox="0 0 520 300" className="h-auto w-full" role="img" aria-label="Web design and development illustration">
        <rect x="52" y="42" width="416" height="210" rx="28" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.22)" />
        <rect x="52" y="42" width="416" height="34" rx="28" fill="rgba(255,255,255,0.16)" />
        <circle cx="82" cy="60" r="6" fill="#ffffff" />
        <circle cx="104" cy="60" r="6" fill="#ffffff" opacity="0.8" />
        <circle cx="126" cy="60" r="6" fill="#ffffff" opacity="0.6" />
        <rect x="86" y="98" width="132" height="112" rx="18" fill="rgba(255,255,255,0.10)" />
        <rect x="238" y="98" width="196" height="28" rx="14" fill="#ffffff" />
        <rect x="238" y="142" width="168" height="16" rx="8" fill="rgba(255,255,255,0.18)" />
        <rect x="238" y="172" width="144" height="16" rx="8" fill="rgba(255,255,255,0.14)" />
        <rect x="238" y="202" width="96" height="24" rx="12" fill="rgba(255,255,255,0.22)" />
      </svg>
    );
  }

  if (type === "web-design") {
    return (
      <svg viewBox="0 0 520 300" className="h-auto w-full" role="img" aria-label="Web design illustration">
        <rect x="60" y="42" width="400" height="210" rx="30" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.22)" />
        <rect x="88" y="76" width="136" height="136" rx="22" fill="#ffffff" />
        <rect x="246" y="78" width="178" height="28" rx="14" fill="rgba(255,255,255,0.20)" />
        <rect x="246" y="122" width="154" height="16" rx="8" fill="rgba(255,255,255,0.14)" />
        <rect x="246" y="152" width="166" height="16" rx="8" fill="rgba(255,255,255,0.14)" />
        <rect x="246" y="182" width="92" height="24" rx="12" fill="#ffffff" />
      </svg>
    );
  }

  if (type === "digital-marketing") {
    return (
      <svg viewBox="0 0 520 300" className="h-auto w-full" role="img" aria-label="Digital marketing illustration">
        <defs>
          <linearGradient id="marketingLine" x1="0" x2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <rect x="54" y="48" width="412" height="198" rx="28" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.22)" />
        <line x1="90" y1="206" x2="434" y2="206" stroke="rgba(255,255,255,0.18)" />
        <line x1="90" y1="86" x2="90" y2="206" stroke="rgba(255,255,255,0.18)" />
        <path
          d="M102 186 C140 168, 168 160, 202 136 S268 98, 314 112 S380 98, 430 66"
          fill="none"
          stroke="url(#marketingLine)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="202" cy="136" r="8" fill="#ffffff" />
        <circle cx="314" cy="112" r="8" fill="#f59e0b" />
        <circle cx="430" cy="66" r="10" fill="#ffffff" />
      </svg>
    );
  }

  if (type === "saas-app-development") {
    return (
      <svg viewBox="0 0 520 300" className="h-auto w-full" role="img" aria-label="SaaS development illustration">
        <rect x="48" y="42" width="424" height="216" rx="30" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.22)" />
        <rect x="80" y="76" width="110" height="150" rx="18" fill="rgba(255,255,255,0.12)" />
        <rect x="206" y="76" width="236" height="46" rx="18" fill="#ffffff" />
        <rect x="206" y="138" width="112" height="88" rx="18" fill="rgba(255,255,255,0.18)" />
        <rect x="330" y="138" width="112" height="88" rx="18" fill="rgba(255,255,255,0.10)" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 520 300" className="h-auto w-full" role="img" aria-label="Graphic design illustration">
      <circle cx="158" cy="146" r="70" fill="rgba(255,255,255,0.16)" />
      <circle cx="278" cy="116" r="54" fill="#ffffff" />
      <circle cx="362" cy="184" r="48" fill="rgba(255,255,255,0.18)" />
      <rect x="90" y="72" width="300" height="156" rx="28" fill="none" stroke="rgba(255,255,255,0.26)" />
    </svg>
  );
}
