import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Quicksand } from "next/font/google";
import {
  ArrowLeft,
  ArrowRight,
  Globe,
  LayoutDashboard,
  Megaphone,
  Palette,
  PenTool,
  Smartphone,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "WhatsApp Us",
  description:
    "Contact Aarivu Studio on WhatsApp and choose the service you need, including websites, ecommerce, app development, SaaS, graphic design, and digital marketing.",
  alternates: {
    canonical: "/whatsapp",
  },
  openGraph: {
    title: "WhatsApp Us | Aarivu Studio",
    description:
      "Choose your service and contact Aarivu Studio directly on WhatsApp.",
    url: `${siteConfig.url}/whatsapp`,
    type: "website",
  },
};

const cleanPhone = siteConfig.phone.replace(/[^\d]/g, "");

const services = [
  {
    title: "App Development",
    icon: Smartphone,
    text: "Mobile and business app solutions for modern brands.",
  },
  {
    title: "Web Design & Development",
    icon: Globe,
    text: "Premium responsive websites built for trust and growth.",
  },
  {
    title: "Web Design",
    icon: PenTool,
    text: "Elegant UI and UX design for premium online presentation.",
  },
  {
    title: "Digital Marketing",
    icon: Megaphone,
    text: "SEO, campaigns, and digital visibility support.",
  },
  {
    title: "SaaS App Development",
    icon: LayoutDashboard,
    text: "Custom SaaS systems and workflow-driven software.",
  },
  {
    title: "Graphic Design",
    icon: Palette,
    text: "Brand visuals, social creatives, and marketing design.",
  },
];

function whatsappHref(service: string) {
  const text = [
    "Hello Aarivu Studio,",
    "",
    "I would like to know more about your services.",
    "",
    `Selected Service: ${service}`,
    "",
    "Please share:",
    "- Pricing details",
    "- Timeline",
    "- What is included",
    "- Next steps",
  ].join("\n");

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

export default function WhatsAppPage() {
  return (
    <main className="bg-white text-zinc-950">
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#ffffff_0%,#fff7f7_38%,#fff_68%,#fafafa_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(127,29,29,0.08),transparent_24%)]" />

        <Container className="relative py-20 sm:py-24 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <Link
                href="/contact"
                className={`${quicksand.className} inline-flex items-center gap-2 text-sm font-semibold text-red-700 transition hover:translate-x-[-2px] hover:text-red-800`}
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Contact
              </Link>

              <p
                className={`${quicksand.className} mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-red-700`}
              >
                WhatsApp Us
              </p>

              <h1
                className={`${quicksand.className} mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl`}
              >
                Choose your service and chat with Aarivu Studio instantly.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg">
                Select the service you need and we’ll open WhatsApp with a ready
                message so you can contact us faster and more clearly.
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full border border-black/6 bg-white shadow-[0_12px_28px_rgba(0,0,0,0.08)]">
                  <Image
                    src="/social icons/whatsapp.png"
                    alt="WhatsApp"
                    width={40}
                    height={40}
                    priority
                    className="h-10 w-10 object-contain"
                  />
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-red-700">
                    Fast Communication
                  </p>
                  <p className="mt-1 text-sm leading-7 text-zinc-600">
                    Direct WhatsApp support for websites, apps, SaaS, design, and
                    digital marketing.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[34px] border border-black/6 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:p-8">
              <WhatsAppHeroIllustration />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <QuickStat value="6" label="Core Services" />
                <QuickStat value="Fast" label="WhatsApp Replies" />
                <QuickStat value="Clear" label="Service Selection" />
                <QuickStat value="Premium" label="Business Support" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <p
              className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-red-700`}
            >
              Service Selection
            </p>

            <h2
              className={`${quicksand.className} mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl`}
            >
              Select the service you need
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-zinc-600 sm:text-lg">
              Each option below opens WhatsApp with a prepared message so you can
              quickly ask about pricing, timelines, inclusions, and next steps.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="rounded-[30px] border border-black/6 bg-white p-7 shadow-[0_18px_50px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(0,0,0,0.10)]"
                >
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-[20px] bg-red-50">
                    <Icon className="h-8 w-8 text-red-700" />
                  </div>

                  <h3
                    className={`${quicksand.className} mt-6 text-2xl font-bold text-zinc-950`}
                  >
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-zinc-600">
                    {service.text}
                  </p>

                  <a
                    href={whatsappHref(service.title)}
                    target="_blank"
                    rel="noreferrer"
                    className={`${quicksand.className} mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6f0910] to-[#8f0c15] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(111,9,16,0.20)] transition duration-300 hover:-translate-y-[1px] hover:from-[#5c070d] hover:to-[#7b0a12]`}
                  >
                    Continue on WhatsApp
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </article>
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

function WhatsAppHeroIllustration() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-black/6 bg-[linear-gradient(135deg,#ffffff_0%,#fff4f4_38%,#ffffff_68%,#fafafa_100%)] p-6">
      <svg
        viewBox="0 0 520 320"
        className="h-auto w-full"
        role="img"
        aria-label="Premium WhatsApp service illustration"
      >
        <defs>
          <linearGradient id="waLine" x1="0" x2="1">
            <stop offset="0%" stopColor="#7f1018" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <rect x="40" y="42" width="440" height="236" rx="28" fill="#ffffff" stroke="rgba(0,0,0,0.08)" />
        <rect x="76" y="78" width="160" height="142" rx="22" fill="#fafafa" stroke="rgba(0,0,0,0.07)" />
        <rect x="260" y="78" width="180" height="28" rx="14" fill="#4b0c12" />
        <rect x="260" y="124" width="154" height="16" rx="8" fill="rgba(0,0,0,0.09)" />
        <rect x="260" y="154" width="168" height="16" rx="8" fill="rgba(0,0,0,0.08)" />
        <rect x="260" y="186" width="110" height="22" rx="11" fill="#fff4f4" />

        <circle cx="156" cy="138" r="28" fill="#25D366" />
        <path
          d="M110 212 C144 184, 170 176, 202 148 S246 110, 284 108"
          fill="none"
          stroke="url(#waLine)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="202" cy="148" r="8" fill="#f59e0b" />
        <circle cx="284" cy="108" r="9" fill="#7f1018" />
      </svg>
    </div>
  );
}