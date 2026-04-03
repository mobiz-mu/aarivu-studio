import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

export default function Footer() {
  return (
    <footer className="section-shell bg-black/40">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center" aria-label="Aarivu Studio Home">
              <Image
                src="/aarivustudio-logo.png"
                alt="Aarivu Studio logo"
                width={180}
                height={52}
                className="h-auto w-[170px]"
              />
            </Link>

            <p className="mt-4 text-sm leading-7 text-zinc-400">
              Professional websites, apps, SaaS products, branding, and digital
              marketing solutions for modern businesses in Puducherry and beyond.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-300">
              Navigation
            </h4>
            <ul className="mt-4 space-y-3">
              {siteConfig.nav.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-zinc-400 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-300">
              Services
            </h4>
            <ul className="mt-4 space-y-3">
              {siteConfig.services.map((item) => (
                <li key={item.title} className="text-sm text-zinc-400">
                  {item.title}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-300">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li>{siteConfig.address}</li>
              <li>
                <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="hover:text-white">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-zinc-500">
          © {new Date().getFullYear()} Aarivu Studio. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}