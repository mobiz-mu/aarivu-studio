import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-5 py-3 text-sm font-semibold transition duration-300",
        variant === "primary"
          ? "bg-gradient-to-r from-[#6f0910] to-[#8f0c15] text-white shadow-[0_14px_32px_rgba(111,9,16,0.22)] hover:-translate-y-[1px] hover:from-[#5c070d] hover:to-[#7b0a12]"
          : "border border-white/12 bg-white/[0.06] text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] hover:-translate-y-[1px] hover:border-white/20 hover:bg-white/[0.1]"
      )}
    >
      {variant === "primary" ? (
        <span className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />
      ) : null}
      <span className="relative">{children}</span>
    </Link>
  );
}
