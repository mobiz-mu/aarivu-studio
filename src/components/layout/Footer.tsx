import Image from "next/image";
import Link from "next/link";
import { Quicksand } from "next/font/google";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export default function Footer() {
  return (
    <footer className="w-full">
      <div className="relative overflow-hidden bg-[linear-gradient(135deg,#2b0508_0%,#6d0a12_38%,#4b070d_68%,#1a0304_100%)] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.05),transparent_18%)]" />
        <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:42px_42px]" />

        <Container className="relative py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.7fr_0.8fr_1.15fr]">
            {/* Brand */}
            <div>
              <Link
                href="/"
                className="inline-flex items-center"
                aria-label="Aarivu Studio Home"
              >
                <div className="flex h-[96px] w-[96px] items-center justify-center rounded-full bg-white shadow-[0_14px_30px_rgba(0,0,0,0.16)]">
                  <Image
                    src="/aarivustudio-logo.png"
                    alt="Aarivu Studio logo"
                    width={72}
                    height={72}
                    className="h-auto w-[72px] object-contain" loading="eager" />
                </div>
              </Link>

              <h3
                className={`${quicksand.className} mt-6 text-2xl font-bold text-white`}
              >
                Aarivu Studio
              </h3>

              <p className="mt-4 max-w-sm text-sm leading-7 text-white/85">
                Premium websites, apps, SaaS solutions, branding, and digital
                marketing services for modern businesses in Puducherry, Chennai,
                and beyond.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4
                className={`${quicksand.className} text-sm font-semibold uppercase tracking-[0.22em] text-white`}
              >
                Navigation
              </h4>

              <ul className="mt-5 space-y-3">
                {siteConfig.nav.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 text-sm text-white/82 transition hover:text-white"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4
                className={`${quicksand.className} text-sm font-semibold uppercase tracking-[0.22em] text-white`}
              >
                Services
              </h4>

              <ul className="mt-5 space-y-3">
                {siteConfig.services.map((item) => (
                  <li key={item.title} className="text-sm text-white/82">
                    {item.title}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact + Map */}
            <div>
              <h4
                className={`${quicksand.className} text-sm font-semibold uppercase tracking-[0.22em] text-white`}
              >
                Contact Us
              </h4>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3 text-sm text-white/85">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-black">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>Aarivu Studio - White Town, 605001, Puducherry</span>
                </div>

                <div className="flex items-start gap-3 text-sm text-white/85">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-black">
                    <Phone className="h-4 w-4" />
                  </span>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                    className="hover:text-white"
                  >
                    {siteConfig.phone}
                  </a>
                </div>

                <div className="flex items-start gap-3 text-sm text-white/85">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-black">
                    <Mail className="h-4 w-4" />
                  </span>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="hover:text-white"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="mt-6 overflow-hidden rounded-[24px] border border-white/12 bg-white/10 shadow-[0_14px_32px_rgba(0,0,0,0.12)] backdrop-blur">
                <iframe
                  title="Aarivu Studio map"
                  src="https://maps.google.com/maps?q=White%20Town%2C%20605001%2C%20Puducherry&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="h-[220px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </Container>
      </div>

      <div className="bg-black py-5">
        <Container>
          <div className="flex flex-col items-center justify-center gap-2 text-center">
            <p className="text-sm text-white/78">
              Â© {new Date().getFullYear()} Aarivu Studio. All rights reserved.
            </p>

            <p
              className={`${quicksand.className} flex items-center justify-center gap-2 text-sm font-medium text-white`}
            >
              Built with Love
              <span className="footer-heart inline-block text-red-500">â™¥</span>
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
