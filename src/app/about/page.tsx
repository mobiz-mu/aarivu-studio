
import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import {
  BadgeCheck,
  Compass,
  Gem,
  Globe,
  HeartHandshake,
  Lightbulb,
  MonitorSmartphone,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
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
  title: "About Us",
  description:
    "Learn about Aarivu Studio, a premium web design, website development, app development, SaaS, branding, and digital marketing company in Puducherry serving Chennai and beyond.",
  keywords: [
    "About Aarivu Studio",
    "Website company in Puducherry",
    "Web design company Chennai",
    "Digital marketing agency Puducherry",
    "App development company Chennai",
    "SaaS development Puducherry",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Aarivu Studio",
    description:
      "A premium digital agency in Puducherry helping businesses grow through websites, apps, branding, SaaS, and digital marketing.",
    url: `${siteConfig.url}/about`,
    type: "website",
  },
};

const ICONS = {
  gem: Gem,
  search: Search,
  mobile: MonitorSmartphone,
  shield: ShieldCheck,
  target: Target,
  globe: Globe,
  lightbulb: Lightbulb,
  compass: Compass,
  sparkles: Sparkles,
  handshake: HeartHandshake,
  badge: BadgeCheck,
  zap: Zap,
} satisfies Record<string, LucideIcon>;

const chooseUs = [
  {
    icon: "gem",
    title: "Premium Presentation",
    text: "We design digital experiences that make brands look polished, trustworthy, and high value from the first impression.",
  },
  {
    icon: "search",
    title: "SEO-Focused Thinking",
    text: "Every page is structured to support visibility, discoverability, and stronger long-term search performance.",
  },
  {
    icon: "mobile",
    title: "Mobile-First Execution",
    text: "We build with mobile responsiveness in mind so your brand performs beautifully across Android, iPhone, tablet, and desktop.",
  },
  {
    icon: "shield",
    title: "Business-Ready Quality",
    text: "Our work is built for real businesses that need stronger trust, better lead generation, and cleaner digital communication.",
  },
] as const;

const workSteps = [
  {
    icon: "lightbulb",
    title: "Understand",
    text: "We begin by understanding your business, goals, audience, and the image you want your brand to project.",
  },
  {
    icon: "compass",
    title: "Strategize",
    text: "We shape the right digital direction through structure, messaging, user flow, design priorities, and SEO planning.",
  },
  {
    icon: "sparkles",
    title: "Design & Build",
    text: "We create a refined visual system and develop the website, app, or digital solution with premium execution.",
  },
  {
    icon: "handshake",
    title: "Refine & Support",
    text: "We improve details, optimize performance, and help you move forward with confidence after launch.",
  },
] as const;

const team = [
  {
    title: "Strategy & Planning",
    text: "We focus on business goals first so every design and development decision supports growth, trust, and clarity.",
  },
  {
    title: "Design & User Experience",
    text: "We create clean, modern, and executive-grade interfaces that help your brand look more established and premium.",
  },
  {
    title: "Development & Delivery",
    text: "We use modern tools and structured workflows to build responsive, scalable, and SEO-aware digital solutions.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white text-zinc-950">
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#ffffff_0%,#fff7f7_38%,#fff_68%,#fafafa_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(127,29,29,0.08),transparent_24%)]" />
        <Container className="relative py-20 sm:py-24 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p
                className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-red-700`}
              >
                About Aarivu Studio
              </p>

              <h1
                className={`${quicksand.className} mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl`}
              >
                We build premium digital experiences for ambitious businesses in
                Puducherry, Chennai, and beyond.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg">
                Aarivu Studio is a premium digital company focused on web design,
                website development, app development, SaaS platforms, branding,
                and digital marketing. We help businesses present themselves more
                professionally online with trust, clarity, and modern execution.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800">
                  Web Design
                </span>
                <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800">
                  App Development
                </span>
                <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800">
                  SaaS Solutions
                </span>
                <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800">
                  Digital Marketing
                </span>
              </div>
            </div>

            <div className="rounded-[34px] border border-black/6 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:p-8">
              <AboutHeroIllustration />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <QuickStat value="Premium" label="Brand Presentation" />
                <QuickStat value="SEO" label="Search-Focused Structure" />
                <QuickStat value="Mobile" label="Responsive Execution" />
                <QuickStat value="Modern" label="Business-Ready Builds" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:items-start">
            <div>
              <SectionLabel text="Who We Are" />
              <h2
                className={`${quicksand.className} mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl`}
              >
                A Tamil-rooted digital brand with a modern business mindset.
              </h2>

              <div className="mt-8 space-y-5 text-zinc-600">
                <p className="leading-8">
                  Our name reflects intelligence, clarity, and thoughtful
                  creation. We believe every business deserves a digital presence
                  that looks credible, performs well, and communicates value with
                  confidence.
                </p>
                <p className="leading-8">
                  Whether you are a startup, service company, local business, or
                  growing brand, we help you build digital assets that support
                  trust, visibility, and long-term business growth.
                </p>
                <p className="leading-8">
                  We are based at {siteConfig.address} and work with businesses
                  that want refined websites, stronger branding, and premium
                  digital systems that feel modern and executive.
                </p>
              </div>
            </div>

            <div className="grid gap-5">
              <InfoCard
                icon="target"
                title="Our Mission"
                text="To help businesses build a stronger online presence through premium websites, strategic design, modern development, and digital marketing that supports real growth."
              />
              <InfoCard
                icon="globe"
                title="Our Vision"
                text="To become a trusted premium digital brand for businesses in Puducherry, Chennai, and beyond by delivering work that feels modern, elegant, and business-focused."
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[#fafafa] py-20 sm:py-24">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <SectionLabel text="How We Work" centered />
            <h2
              className={`${quicksand.className} mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl`}
            >
              A clear process built around clarity, quality, and execution.
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-zinc-600 sm:text-lg">
              We follow a structured approach so every project feels strategic,
              premium, and aligned with your business goals from start to finish.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {workSteps.map((step, index) => {
              const Icon = ICONS[step.icon];
              return (
                <article
                  key={step.title}
                  className="rounded-[30px] border border-black/6 bg-white p-7 shadow-[0_18px_50px_rgba(0,0,0,0.06)]"
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-[18px] bg-red-50">
                    <Icon className="h-7 w-7 text-red-700" />
                  </div>

                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-red-700">
                    Step {index + 1}
                  </p>

                  <h3
                    className={`${quicksand.className} mt-3 text-2xl font-bold text-zinc-950`}
                  >
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-zinc-600">
                    {step.text}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <SectionLabel text="Why Choose Us" centered />
            <h2
              className={`${quicksand.className} mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl`}
            >
              Why businesses choose Aarivu Studio
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-zinc-600 sm:text-lg">
              Our work is designed to make brands look more premium, more
              trustworthy, and more ready for digital growth.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {chooseUs.map((item) => {
              const Icon = ICONS[item.icon];
              return (
                <article
                  key={item.title}
                  className="rounded-[30px] border border-black/6 bg-gradient-to-br from-[#4b0c12] to-[#7f1018] p-7 text-white shadow-[0_18px_50px_rgba(0,0,0,0.08)]"
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-[18px] bg-white">
                    <Icon className="h-7 w-7 text-black" />
                  </div>

                  <h3
                    className={`${quicksand.className} mt-6 text-2xl font-bold text-white`}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/88">
                    {item.text}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-[#fafafa] py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <SectionLabel text="Our Team" />
              <h2
                className={`${quicksand.className} mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl`}
              >
                A focused team built around strategy, design, and delivery.
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg">
                We work as a digital team that combines strategic thinking,
                premium design direction, clean development execution, and
                business-focused problem solving.
              </p>

              <div className="mt-8">
                <TeamIllustration />
              </div>
            </div>

            <div className="grid gap-5">
              {team.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[28px] border border-black/6 bg-white p-7 shadow-[0_16px_40px_rgba(0,0,0,0.05)]"
                >
                  <h3
                    className={`${quicksand.className} text-2xl font-bold text-zinc-950`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-zinc-600">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

function SectionLabel({
  text,
  centered = false,
}: {
  text: string;
  centered?: boolean;
}) {
  return (
    <p
      className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-red-700 ${
        centered ? "text-center" : ""
      }`}
    >
      {text}
    </p>
  );
}

function InfoCard({
  icon,
  title,
  text,
}: {
  icon: keyof typeof ICONS;
  title: string;
  text: string;
}) {
  const Icon = ICONS[icon];

  return (
    <article className="rounded-[30px] border border-black/6 bg-gradient-to-br from-[#4b0c12] to-[#7f1018] p-7 text-white shadow-[0_18px_50px_rgba(0,0,0,0.08)]">
      <div className="inline-flex h-14 w-14 items-center justify-center rounded-[18px] bg-white">
        <Icon className="h-7 w-7 text-black" />
      </div>

      <h3
        className={`${quicksand.className} mt-6 text-2xl font-bold text-white`}
      >
        {title}
      </h3>

      <p className="mt-4 text-sm leading-7 text-white/88">{text}</p>
    </article>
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

function AboutHeroIllustration() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-black/6 bg-[linear-gradient(135deg,#ffffff_0%,#fff4f4_38%,#ffffff_68%,#fafafa_100%)] p-6">
      <svg
        viewBox="0 0 520 320"
        className="h-auto w-full"
        role="img"
        aria-label="Premium digital agency illustration"
      >
        <defs>
          <linearGradient id="aboutLine" x1="0" x2="1">
            <stop offset="0%" stopColor="#7f1018" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect x="40" y="40" width="440" height="240" rx="28" fill="#ffffff" stroke="rgba(0,0,0,0.08)" />
        <rect x="72" y="72" width="220" height="136" rx="18" fill="#fafafa" stroke="rgba(0,0,0,0.07)" />
        <rect x="320" y="72" width="128" height="52" rx="18" fill="#4b0c12" />
        <rect x="320" y="144" width="128" height="64" rx="18" fill="#fafafa" stroke="rgba(0,0,0,0.07)" />
        <rect x="72" y="228" width="376" height="24" rx="12" fill="#fafafa" stroke="rgba(0,0,0,0.06)" />

        <path
          d="M92 184 C128 150, 152 162, 182 132 S244 92, 282 102"
          fill="none"
          stroke="url(#aboutLine)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="182" cy="132" r="8" fill="#f59e0b" />
        <circle cx="282" cy="102" r="10" fill="#7f1018" />
      </svg>
    </div>
  );
}

function TeamIllustration() {
  return (
    <div className="overflow-hidden rounded-[30px] border border-black/6 bg-white p-6 shadow-[0_16px_40px_rgba(0,0,0,0.05)]">
      <svg
        viewBox="0 0 520 260"
        className="h-auto w-full"
        role="img"
        aria-label="Our team illustration"
      >
        <rect x="34" y="40" width="452" height="180" rx="28" fill="#fff7f7" stroke="rgba(0,0,0,0.06)" />
        <circle cx="150" cy="118" r="34" fill="#7f1018" />
        <circle cx="260" cy="118" r="34" fill="#a4141f" />
        <circle cx="370" cy="118" r="34" fill="#c21b2c" />

        <rect x="112" y="166" width="76" height="18" rx="9" fill="#ffffff" />
        <rect x="222" y="166" width="76" height="18" rx="9" fill="#ffffff" />
        <rect x="332" y="166" width="76" height="18" rx="9" fill="#ffffff" />

        <rect x="118" y="94" width="64" height="10" rx="5" fill="#fff" />
        <rect x="228" y="94" width="64" height="10" rx="5" fill="#fff" />
        <rect x="338" y="94" width="64" height="10" rx="5" fill="#fff" />
      </svg>
    </div>
  );
}