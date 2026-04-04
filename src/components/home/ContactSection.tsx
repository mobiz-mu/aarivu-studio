"use client";

import { useMemo, useState } from "react";
import { Quicksand } from "next/font/google";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const services = [
  "App Development",
  "Web Design & Development",
  "Web Design",
  "Digital Marketing",
  "SaaS App Development",
  "Graphic Design",
];

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  const whatsappHref = useMemo(() => {
    const cleanPhone = siteConfig.phone.replace(/[^\d]/g, "");

    const lines = [
      "Hello Aarivu Studio,",
      "",
      `Name: ${name || "Not provided"}`,
      `Email: ${email || "Not provided"}`,
      `Service: ${service || "Not selected"}`,
      "",
      "Project details:",
      message || "I would like to know more about your services.",
    ];

    const encoded = encodeURIComponent(lines.join("\n"));
    return `https://wa.me/${cleanPhone}?text=${encoded}`;
  }, [name, email, service, message]);

  return (
    <section
      className="relative overflow-hidden bg-white py-20 sm:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(127,29,29,0.05),transparent_24%),linear-gradient(180deg,#ffffff_0%,#fafafa_100%)]" />

      <Container className="relative">
        <div className="mx-auto max-w-4xl text-center">
          <p
            className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.28em] text-red-700`}
          >
            Contact Us
          </p>

          <h2
            id="contact-heading"
            className={`${quicksand.className} mt-4 text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl`}
          >
            Letâ€™s build something premium for your business
          </h2>

          <p
            className={`${quicksand.className} mx-auto mt-4 max-w-3xl text-base font-medium leading-8 text-zinc-600 sm:text-lg`}
          >
            Tell us about your website, app, SaaS, branding, or digital marketing
            requirement and weâ€™ll help shape the right direction for your business.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          {/* Left info panel */}
          <div className="rounded-[30px] border border-black/6 bg-gradient-to-br from-[#4f0b11] to-[#8a121c] p-7 text-white shadow-[0_18px_50px_rgba(0,0,0,0.08)] sm:p-8">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-[20px] bg-white shadow-[0_12px_24px_rgba(0,0,0,0.14)]">
              <MessageCircle className="h-8 w-8 text-black" />
            </div>

            <h3
              className={`${quicksand.className} mt-6 text-3xl font-bold leading-tight text-white`}
            >
              Start your project with confidence
            </h3>

            <p className="mt-4 text-sm leading-7 text-white/88">
              We create premium websites, digital systems, and marketing solutions
              for businesses in Puducherry and Chennai that want stronger trust,
              better presentation, and real growth online.
            </p>

            <div className="mt-8 space-y-4">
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
            </div>

            <div className="mt-8 rounded-[24px] border border-white/12 bg-white/[0.08] p-5 backdrop-blur">
              <p
                className={`${quicksand.className} text-sm font-semibold uppercase tracking-[0.18em] text-white/85`}
              >
                Why Contact Us
              </p>

              <ul className="mt-4 space-y-3 text-sm leading-7 text-white/88">
                <li>â€¢ Premium website and brand presentation</li>
                <li>â€¢ Mobile-friendly and SEO-ready execution</li>
                <li>â€¢ Fast communication through WhatsApp</li>
                <li>â€¢ Services tailored for Puducherry and Chennai businesses</li>
              </ul>
            </div>
          </div>

          {/* Right form panel */}
          <div className="rounded-[30px] border border-black/6 bg-white p-6 shadow-[0_18px_50px_rgba(0,0,0,0.06)] sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="home-name"
                  className={`${quicksand.className} mb-2 block text-sm font-semibold text-zinc-800`}
                >
                  Name
                </label>
                <input
                  id="home-name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-red-700"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="home-email"
                  className={`${quicksand.className} mb-2 block text-sm font-semibold text-zinc-800`}
                >
                  Email
                </label>
                <input
                  id="home-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-red-700"
                  placeholder="Your email"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="home-service"
                className={`${quicksand.className} mb-2 block text-sm font-semibold text-zinc-800`}
              >
                Service
              </label>
              <select
                id="home-service"
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-red-700"
              >
                <option value="">Select a service</option>
                {services.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label
                htmlFor="home-message"
                className={`${quicksand.className} mb-2 block text-sm font-semibold text-zinc-800`}
              >
                Message
              </label>
              <textarea
                id="home-message"
                name="message"
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-red-700"
                placeholder="Tell us about your project"
              />
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className={`${quicksand.className} group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#6f0910] to-[#8f0c15] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(111,9,16,0.20)] transition duration-300 hover:-translate-y-[1px] hover:from-[#5c070d] hover:to-[#7b0a12]`}
              >
                Send Inquiry on WhatsApp
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className={`${quicksand.className} inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:border-red-700 hover:text-red-700`}
              >
                Email Us Instead
              </a>
            </div>

            <p className="mt-4 text-xs leading-6 text-zinc-500">
              Quick Response within 24 hours.
            </p>
          </div>
        </div>
      </Container>
    </section>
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
    <div className="flex items-start gap-4 rounded-[24px] border border-white/12 bg-white/[0.08] p-4 backdrop-blur transition hover:bg-white/[0.11]">
      <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-white">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
          {label}
        </p>
        <p className="mt-1 text-sm leading-7 text-white">{value}</p>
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
