"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/ButtonLink";
import MegaMenu from "@/components/layout/MegaMenu";
import { siteConfig } from "@/data/site";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/85 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link href="/" className="text-xl font-extrabold tracking-wide text-white">
          <span className="text-red-500">Aarivu</span> Studio
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          <Link href="/" className="text-sm font-medium text-zinc-200 hover:text-white">
            Home
          </Link>
          <Link href="/about" className="text-sm font-medium text-zinc-200 hover:text-white">
            About Us
          </Link>

          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 text-sm font-medium text-zinc-200 hover:text-white"
              aria-expanded="false"
            >
              Services <ChevronDown className="h-4 w-4" />
            </button>
            <div className="pointer-events-none opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
              <MegaMenu />
            </div>
          </div>

          <Link href="/pricing" className="text-sm font-medium text-zinc-200 hover:text-white">
            Pricing
          </Link>
          <Link href="/blog" className="text-sm font-medium text-zinc-200 hover:text-white">
            Blog
          </Link>
          <Link href="/faq" className="text-sm font-medium text-zinc-200 hover:text-white">
            FAQ
          </Link>
          <Link href="/contact" className="text-sm font-medium text-zinc-200 hover:text-white">
            Contact Us
          </Link>
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="/contact">Get a Quote</ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl border border-white/10 p-2 text-white lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {mobileOpen ? (
        <div className="border-t border-white/10 bg-neutral-950 lg:hidden">
          <Container className="py-4">
            <nav className="flex flex-col gap-3" aria-label="Mobile">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-xl px-3 py-3 text-sm font-medium text-zinc-100 hover:bg-white/5"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-4 grid gap-3">
              {siteConfig.services.map((service) => (
                <Link
                  key={service.title}
                  href={service.href}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  onClick={() => setMobileOpen(false)}
                >
                  <p className="font-semibold text-white">{service.title}</p>
                  <p className="mt-1 text-sm text-zinc-400">{service.description}</p>
                </Link>
              ))}
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}