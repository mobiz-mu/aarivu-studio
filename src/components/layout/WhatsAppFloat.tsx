import Image from "next/image";
import Link from "next/link";

export default function WhatsAppFloat() {
  return (
    <Link
      href="/whatsapp"
      aria-label="Open WhatsApp options"
      className="whatsapp-float fixed bottom-5 right-5 z-[80] flex flex-col items-center sm:bottom-6 sm:right-6"
    >
      <span className="mb-1 text-[10px] font-semibold tracking-[0.14em] text-[#1f1f1f]">
        WhatsApp us
      </span>

      <Image
        src="/social icons/whatsapp.png"
        alt="WhatsApp"
        width={58}
        height={58}
        priority
        className="h-[54px] w-[54px] object-contain sm:h-[58px] sm:w-[58px]"
      />
    </Link>
  );
}