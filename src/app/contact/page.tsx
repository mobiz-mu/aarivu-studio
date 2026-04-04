import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import {
  Building2,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/data/site";
import ContactFormClient from "./ContactFormClient";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Aarivu Studio for premium web design, website development, app development, SaaS, graphic design, and digital marketing services in Puducherry and Chennai.",
  keywords: [
    "Contact Aarivu Studio",
    "Website company Puducherry contact",
    "Web design Chennai contact",
    "Digital marketing agency Puducherry",
    "App development Chennai contact",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | Aarivu Studio",
    description:
      "Get in touch with Aarivu Studio for premium websites, apps, SaaS, branding, and digital marketing services.",
    url: `${siteConfig.url}/contact`,
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main className="bg-white text-zinc-950">
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#ffffff_0%,#fff7f7_38%,#fff_68%,#fafafa_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(127,29,29,0.08),transparent_24%)]" />

        <Container className="relative py-20 sm:py-24 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <p
                className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-red-700`}
              >
                Contact Us
              </p>

              <h1
                className={`${quicksand.className} mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl`}
              >
                Let’s talk about your next premium digital project.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg">
                Whether you need a professional website, app development, SaaS
                solution, branding support, or digital marketing strategy,
                Aarivu Studio is ready to help your business move forward with a
                stronger online presence.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800">
                  Websites
                </span>
                <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800">
                  Apps
                </span>
                <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800">
                  SaaS
                </span>
                <span className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800">
                  Digital Marketing
                </span>
              </div>
            </div>

            <div className="rounded-[34px] border border-black/6 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:p-8">
              <ContactHeroIllustration />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <QuickStat value="Fast" label="Response Approach" />
                <QuickStat value="Premium" label="Project Direction" />
                <QuickStat value="Mobile" label="Responsive Thinking" />
                <QuickStat value="Clear" label="Business Communication" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="space-y-6">
              <div className="rounded-[30px] border border-black/6 bg-gradient-to-br from-[#4f0b11] to-[#8a121c] p-7 text-white shadow-[0_18px_50px_rgba(0,0,0,0.08)] sm:p-8">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-[20px] bg-white shadow-[0_12px_24px_rgba(0,0,0,0.14)]">
                  <MessageCircle className="h-8 w-8 text-black" />
                </div>

                <h2
                  className={`${quicksand.className} mt-6 text-3xl font-bold leading-tight text-white`}
                >
                  Start your project with confidence
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/88">
                  We help businesses in Puducherry and Chennai build premium
                  websites, stronger branding, better digital visibility, and
                  modern systems that support long-term growth.
                </p>
              </div>

              <InfoCard
                icon={<MapPin className="h-5 w-5 text-black" />}
                label="Address"
                value={siteConfig.address}
              />

              <InfoCard
                icon={<Phone className="h-5 w-5 text-black" />}
                label="Phone"
                value={siteConfig.phone}
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
              />

              <InfoCard
                icon={<Mail className="h-5 w-5 text-black" />}
                label="Email"
                value={siteConfig.email}
                href={`mailto:${siteConfig.email}`}
              />

              <InfoCard
                icon={<Building2 className="h-5 w-5 text-black" />}
                label="Business Focus"
                value="Premium websites, apps, SaaS, graphic design, and digital marketing."
              />
            </div>

            <ContactFormClient />
          </div>
        </Container>
      </section>

      <section className="bg-[#fafafa] py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 text-center">
              <p
                className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-red-700`}
              >
                Location
              </p>

              <h2
                className={`${quicksand.className} mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl`}
              >
                Visit or find Aarivu Studio easily
              </h2>

              <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-zinc-600 sm:text-lg">
                We are based in Puducherry and available to support businesses
                locally and beyond with premium digital solutions.
              </p>
            </div>

            <div className="overflow-hidden rounded-[34px] border border-black/6 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.06)]">
              <div className="border-b border-zinc-200 px-6 py-5 sm:px-8">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-red-50">
                    <Globe className="h-6 w-6 text-red-700" />
                  </div>

                  <div>
                    <h3
                      className={`${quicksand.className} text-2xl font-bold text-zinc-950`}
                    >
                      Aarivu Studio
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-zinc-600">
                      White Town, 605001, Puducherry
                    </p>
                  </div>
                </div>
              </div>

              <iframe
                title="Aarivu Studio map"
                src="https://maps.google.com/maps?q=White%20Town%2C%20605001%2C%20Puducherry&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="h-[360px] w-full border-0 sm:h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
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

function InfoCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4 rounded-[24px] border border-black/6 bg-white p-5 shadow-[0_16px_40px_rgba(0,0,0,0.05)] transition hover:shadow-[0_20px_48px_rgba(0,0,0,0.08)]">
      <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-red-50">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-700">
          {label}
        </p>
        <p className="mt-2 text-sm leading-7 text-zinc-700">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block">
        {content}
      </a>
    );
  }

  return content;
}

function ContactHeroIllustration() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-black/6 bg-[linear-gradient(135deg,#ffffff_0%,#fff4f4_38%,#ffffff_68%,#fafafa_100%)] p-6">
      <svg
        viewBox="0 0 520 320"
        className="h-auto w-full"
        role="img"
        aria-label="Premium contact illustration"
      >
        <defs>
          <linearGradient id="contactLine" x1="0" x2="1">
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

        <circle cx="156" cy="138" r="28" fill="#7f1018" />
        <path
          d="M110 212 C144 184, 170 176, 202 148 S246 110, 284 108"
          fill="none"
          stroke="url(#contactLine)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="202" cy="148" r="8" fill="#f59e0b" />
        <circle cx="284" cy="108" r="9" fill="#7f1018" />

        <path d="M145 138 h22" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        <path d="M156 127 v22" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </div>
  );
}