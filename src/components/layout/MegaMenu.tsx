import Link from "next/link";
import {
  Smartphone,
  Globe,
  PenTool,
  Megaphone,
  LayoutDashboard,
  Palette,
} from "lucide-react";

const services = [
  {
    title: "App Development",
    description: "Custom mobile and business apps.",
    href: "/services",
    icon: Smartphone,
  },
  {
    title: "Web Design & Development",
    description: "Premium websites built for growth.",
    href: "/services",
    icon: Globe,
  },
  {
    title: "Web Design",
    description: "Elegant UI and UX design.",
    href: "/services",
    icon: PenTool,
  },
  {
    title: "Digital Marketing",
    description: "SEO and campaign-driven visibility.",
    href: "/services",
    icon: Megaphone,
  },
  {
    title: "SaaS App Development",
    description: "Scalable software products and systems.",
    href: "/services",
    icon: LayoutDashboard,
  },
  {
    title: "Graphic Design",
    description: "Brand visuals and digital creatives.",
    href: "/services",
    icon: Palette,
  },
];

export default function MegaMenu() {
  return (
    <div className="w-[660px] rounded-[26px] border border-zinc-200 bg-white p-4 shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
      <div className="mb-4 border-b border-zinc-200 pb-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-red-600">
          Our Services
        </p>
        <p className="mt-1 text-xs text-zinc-600">
          Premium digital solutions for modern brands.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <Link
              key={service.title}
              href={service.href}
              className="group rounded-[18px] border border-zinc-200 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-red-200 hover:bg-red-50/40"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600">
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="mt-3 text-sm font-semibold text-zinc-900 group-hover:text-red-700">
                {service.title}
              </h3>

              <p className="mt-1 text-xs leading-5 text-zinc-600">
                {service.description}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
