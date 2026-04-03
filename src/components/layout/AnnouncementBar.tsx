import Container from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

export default function AnnouncementBar() {
  return (
    <div className="border-b border-red-900/40 bg-red-950/90 text-white">
      <Container className="flex min-h-11 flex-col items-center justify-between gap-2 py-2 text-center text-sm sm:flex-row sm:text-left">
        <p className="font-medium">
          Building premium websites, apps, and digital growth systems for modern businesses.
        </p>
        <a
          href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
          className="font-semibold text-red-300 hover:text-red-200"
        >
          Call us: {siteConfig.phone}
        </a>
      </Container>
    </div>
  );
}