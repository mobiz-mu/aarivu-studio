"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Globe, Smartphone, Megaphone } from "lucide-react";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

const messages = [
  {
    icon: Globe,
    text: "Premium websites designed to make your business look professional and trustworthy.",
  },
  {
    icon: Smartphone,
    text: "Custom apps and SaaS solutions built for modern brands and growing businesses.",
  },
  {
    icon: Megaphone,
    text: "Digital marketing strategies that help you reach more people and generate better leads.",
  },
];

export default function AnnouncementBar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setVisible(false);

      window.setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % messages.length);
        setVisible(true);
      }, 220);
    }, 10000);

    return () => window.clearInterval(interval);
  }, []);

  const ActiveIcon = messages[activeIndex].icon;

  return (
    <div className="border-b border-red-900/50 bg-gradient-to-r from-red-950 via-red-900 to-red-950 text-white">
      <Container className="py-1.5">
        <div className="grid min-h-[34px] grid-cols-1 items-center gap-2 md:grid-cols-[1fr_auto_1fr]">
          <div className="hidden items-center justify-start gap-3 md:flex">
            <Link
              href="#"
              aria-label="Instagram"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full transition hover:bg-white/10"
            >
              <Image
                src="/social icons/instagram.png"
                alt="Instagram"
                width={14}
                height={14}
                className="h-[14px] w-[14px] object-contain"
              />
            </Link>

            <Link
              href="#"
              aria-label="LinkedIn"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full transition hover:bg-white/10"
            >
              <Image
                src="/social icons/linkedin.png"
                alt="LinkedIn"
                width={14}
                height={14}
                className="h-[14px] w-[14px] object-contain"
              />
            </Link>

            <Link
              href="#"
              aria-label="Facebook"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full transition hover:bg-white/10"
            >
              <Image
                src="/social icons/facebook.png"
                alt="Facebook"
                width={14}
                height={14}
                className="h-[14px] w-[14px] object-contain"
              />
            </Link>
          </div>

          <div className="flex min-w-0 items-center justify-center gap-2 text-center">
            <ActiveIcon className="hidden h-3.5 w-3.5 shrink-0 text-amber-300 sm:block" />

            <div className="relative min-h-[18px] overflow-hidden">
              <p
                aria-live="polite"
                className={[
                  "text-[11px] font-medium leading-5 text-white/95 sm:text-xs",
                  "transition-all duration-300 ease-out",
                  visible ? "translate-y-0 opacity-100" : "translate-y-[6px] opacity-0",
                ].join(" ")}
              >
                {messages[activeIndex].text}
              </p>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-200 transition hover:text-white sm:text-xs"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-amber-200"
                  aria-hidden="true"
                >
                  <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.56 3.58.56a1 1 0 011 1V20a1 1 0 01-1 1C10.3 21 3 13.7 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.19 2.46.56 3.58a1 1 0 01-.24 1.01l-2.2 2.2z" />
                </svg>
              </span>
              <span>{siteConfig.phone}</span>
            </a>
          </div>
        </div>

        <div className="mt-1 flex items-center justify-center gap-2 md:hidden">
          <Link
            href="#"
            aria-label="Instagram"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full transition hover:bg-white/10"
          >
            <Image
              src="/social icons/instagram.png"
              alt="Instagram"
              width={13}
              height={13}
              className="h-[13px] w-[13px] object-contain"
            />
          </Link>

          <Link
            href="#"
            aria-label="LinkedIn"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full transition hover:bg-white/10"
          >
            <Image
              src="/social icons/linkedin.png"
              alt="LinkedIn"
              width={13}
              height={13}
              className="h-[13px] w-[13px] object-contain"
            />
          </Link>

          <Link
            href="#"
            aria-label="Facebook"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full transition hover:bg-white/10"
          >
            <Image
              src="/social icons/facebook.png"
              alt="Facebook"
              width={13}
              height={13}
              className="h-[13px] w-[13px] object-contain"
            />
          </Link>
        </div>
      </Container>
    </div>
  );
}
