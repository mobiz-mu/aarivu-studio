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
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold",
        variant === "primary"
          ? "bg-red-700 text-white hover:bg-red-600"
          : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
      )}
    >
      {children}
    </Link>
  );
}