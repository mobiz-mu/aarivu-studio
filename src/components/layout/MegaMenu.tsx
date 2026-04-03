import Link from "next/link";
import { siteConfig } from "@/data/site";

export default function MegaMenu() {
  return (
    <div className="absolute left-0 top-full hidden w-[760px] rounded-3xl border border-white/10 bg-neutral-950/95 p-6 shadow-2xl backdrop-blur lg:block">
      <div className="grid gap-4 md:grid-cols-2">
        {siteConfig.services.map((service) => (
          <Link
            key={service.title}
            href={service.href}
            className="glass-card p-5 hover:border-red-700/50 hover:bg-white/[0.07]"
          >
            <h3 className="text-lg font-semibold text-white">{service.title}</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              {service.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}