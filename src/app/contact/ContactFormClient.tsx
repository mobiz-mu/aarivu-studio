"use client";

import { useMemo, useState } from "react";
import { Quicksand } from "next/font/google";
import { ArrowRight } from "lucide-react";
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

export default function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneValue, setPhoneValue] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  const whatsappHref = useMemo(() => {
    const cleanPhone = siteConfig.phone.replace(/[^\d]/g, "");

    const lines = [
      "Hello Aarivu Studio,",
      "",
      `Name: ${name || "Not provided"}`,
      `Email: ${email || "Not provided"}`,
      `Phone: ${phoneValue || "Not provided"}`,
      `Service: ${service || "Not selected"}`,
      "",
      "Project details:",
      message || "I would like to know more about your services.",
    ];

    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [name, email, phoneValue, service, message]);

  return (
    <div className="rounded-[30px] border border-black/6 bg-white p-6 shadow-[0_18px_50px_rgba(0,0,0,0.06)] sm:p-8">
      <div className="mb-6">
        <p
          className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.24em] text-red-700`}
        >
          Send Inquiry
        </p>

        <h2
          className={`${quicksand.className} mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl`}
        >
          Tell us what you need
        </h2>

        <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
          Share your project goals and we’ll help guide you toward the right
          digital solution for your business.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className={`${quicksand.className} mb-2 block text-sm font-semibold text-zinc-800`}
          >
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-red-700"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className={`${quicksand.className} mb-2 block text-sm font-semibold text-zinc-800`}
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-red-700"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="phone"
          className={`${quicksand.className} mb-2 block text-sm font-semibold text-zinc-800`}
        >
          Phone Number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={phoneValue}
          onChange={(e) => setPhoneValue(e.target.value)}
          placeholder="Your phone number"
          className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-red-700"
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="service"
          className={`${quicksand.className} mb-2 block text-sm font-semibold text-zinc-800`}
        >
          Service Needed
        </label>
        <select
          id="service"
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
          htmlFor="message"
          className={`${quicksand.className} mb-2 block text-sm font-semibold text-zinc-800`}
        >
          Project Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your requirement"
          className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-red-700"
        />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className={`${quicksand.className} group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#6f0910] to-[#8f0c15] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(111,9,16,0.20)] transition duration-300 hover:-translate-y-[1px] hover:from-[#5c070d] hover:to-[#7b0a12]`}
        >
          Send on WhatsApp
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </a>

        <a
          href={`mailto:${siteConfig.email}`}
          className={`${quicksand.className} inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:border-red-700 hover:text-red-700`}
        >
          Email Instead
        </a>
      </div>

      <p className="mt-4 text-xs leading-6 text-zinc-500">
        WhatsApp opens with your name, email, phone, service, and project
        details already filled in.
      </p>
    </div>
  );
}