"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import MegaMenu from "@/components/layout/MegaMenu";
import { siteConfig } from "@/data/site";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!mobileOpen) setServicesOpen(false);
  }, [mobileOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
        setServicesOpen(false);
      } else {
        setDesktopServicesOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openDesktopMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setDesktopServicesOpen(true);
  };

  const closeDesktopMenu = () => {
    closeTimerRef.current = setTimeout(() => {
      setDesktopServicesOpen(false);
    }, 180);
  };

  return (
    <>
      <div className="sticky top-0 z-[80] h-[2px] bg-gradient-to-r from-red-800 via-amber-400 to-red-800" />

      <header className="sticky top-[2px] z-[75] border-b border-zinc-200/80 bg-white/96 backdrop-blur-xl">
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-zinc-200 to-transparent" />

        <Container className="flex h-[82px] items-center justify-between gap-4 sm:h-[86px] lg:h-[90px]">
          <Link
            href="/"
            aria-label="Aarivu Studio Home"
            className="group flex shrink-0 items-center rounded-2xl py-2"
            onClick={() => setMobileOpen(false)}
          >
            <div className="relative">
              <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-red-50 via-white to-amber-50 blur-xl opacity-70" />
              <Image
                src="/aarivustudio-logo.png"
                alt="Aarivu Studio logo"
                width={132}
                height={48}
                priority
                className="h-auto w-[72px] sm:w-[80px] lg:w-[96px]" loading="eager" />
            </div>
          </Link>

          <nav
            className="hidden flex-1 items-center justify-center gap-8 xl:gap-10 lg:flex"
            aria-label="Primary"
          >
            <NavLink href="/">Home</NavLink>
            <NavLink href="/about">About Us</NavLink>

            <div
              className="relative"
              onMouseEnter={openDesktopMenu}
              onMouseLeave={closeDesktopMenu}
            >
              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-zinc-800 transition hover:text-red-700"
                aria-expanded={desktopServicesOpen}
                aria-haspopup="true"
                onClick={() => setDesktopServicesOpen((v) => !v)}
              >
                <span className="relative">
                  Services
                  <span
                    className={[
                      "absolute -bottom-1 left-0 h-[2px] rounded-full bg-gradient-to-r from-red-700 to-amber-400 transition-all duration-300",
                      desktopServicesOpen ? "w-full" : "w-0",
                    ].join(" ")}
                  />
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    desktopServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={[
                  "absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 transition duration-200",
                  desktopServicesOpen
                    ? "pointer-events-auto opacity-100 visible"
                    : "pointer-events-none opacity-0 invisible",
                ].join(" ")}
              >
                <MegaMenu />
              </div>
            </div>

            <NavLink href="/pricing">Pricing</NavLink>
            <NavLink href="/blog">Blog</NavLink>
            <NavLink href="/faq">FAQ</NavLink>
            <NavLink href="/contact">Contact Us</NavLink>
          </nav>

          <div className="hidden shrink-0 lg:block">
            <Link
              href="/contact"
              className="group relative inline-flex min-h-[46px] items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-[#6f0910] to-[#8f0c15] px-7 py-3 text-[15px] font-semibold text-white shadow-[0_14px_32px_rgba(111,9,16,0.22)] transition duration-300 hover:-translate-y-[1px] hover:from-[#5c070d] hover:to-[#7b0a12]"
            >
              <span className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />
              <span className="relative">Get a Quote</span>
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-[0_8px_18px_rgba(0,0,0,0.05)] transition hover:bg-zinc-50 lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </Container>

        <div
          className={[
            "overflow-hidden border-t border-zinc-200 bg-white transition-all duration-300 lg:hidden",
            mobileOpen ? "max-h-[85vh] opacity-100" : "max-h-0 border-t-0 opacity-0",
          ].join(" ")}
        >
          <Container className="py-4">
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              <MobileLink href="/" onClick={() => setMobileOpen(false)}>
                Home
              </MobileLink>

              <MobileLink href="/about" onClick={() => setMobileOpen(false)}>
                About Us
              </MobileLink>

              <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/70">
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-semibold text-zinc-900"
                  aria-expanded={servicesOpen}
                  onClick={() => setServicesOpen((v) => !v)}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={[
                    "grid transition-all duration-300",
                    servicesOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  ].join(" ")}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-zinc-200 bg-white px-3 py-3">
                      <div className="grid gap-2">
                        {siteConfig.services.map((service) => (
                          <Link
                            key={service.title}
                            href={service.href}
                            className="rounded-xl px-3 py-3 text-sm transition hover:bg-red-50"
                            onClick={() => setMobileOpen(false)}
                          >
                            <span className="block font-semibold text-zinc-900">
                              {service.title}
                            </span>
                            <span className="mt-1 block text-xs leading-5 text-zinc-500">
                              {service.description}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <MobileLink href="/pricing" onClick={() => setMobileOpen(false)}>
                Pricing
              </MobileLink>

              <MobileLink href="/blog" onClick={() => setMobileOpen(false)}>
                Blog
              </MobileLink>

              <MobileLink href="/faq" onClick={() => setMobileOpen(false)}>
                FAQ
              </MobileLink>

              <MobileLink href="/contact" onClick={() => setMobileOpen(false)}>
                Contact Us
              </MobileLink>
            </nav>

            <Link
              href="/contact"
              className="group relative mt-4 inline-flex min-h-[48px] w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-[#6f0910] to-[#8f0c15] px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:from-[#5c070d] hover:to-[#7b0a12]"
              onClick={() => setMobileOpen(false)}
            >
              <span className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />
              <span className="relative">Get a Quote</span>
            </Link>
          </Container>
        </div>
      </header>
    </>
  );
}

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group relative text-[15px] font-semibold text-zinc-800 transition hover:text-red-700"
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-gradient-to-r from-red-700 to-amber-400 transition-all duration-300 group-hover:w-full" />
      </span>
    </Link>
  );
}

function MobileLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="rounded-2xl px-4 py-3.5 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50"
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
