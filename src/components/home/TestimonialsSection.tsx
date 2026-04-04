"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Quicksand } from "next/font/google";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Container from "@/components/ui/Container";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

type Review = {
  id: number;
  name: string;
  location: string;
  yearsAgo: string;
  rating: number;
  text: string;
};

const reviews: Review[] = [
  {
    id: 1,
    name: "Anbuchelian Aravind",
    location: "Puducherry",
    yearsAgo: "5 years ago",
    rating: 5,
    text: "Aarivu Studio gave our business a much more professional website. The final result looked premium, modern, and very trustworthy.",
  },
  {
    id: 2,
    name: "Shrikanth Venkatesh",
    location: "Chennai",
    yearsAgo: "5 years ago",
    rating: 5,
    text: "Loved working with Aarivu Studio. The design quality, structure, and mobile responsiveness made our company look far more established online.",
  },
  {
    id: 3,
    name: "Seenu Ragu",
    location: "Puducherry",
    yearsAgo: "8 years ago",
    rating: 5,
    text: "The team delivered a very clean and premium website experience. It improved how clients see our business and gave us stronger digital credibility.",
  },
  {
    id: 4,
    name: "Kavya Priya",
    location: "Chennai",
    yearsAgo: "4 years ago",
    rating: 5,
    text: "Very elegant design direction and excellent execution. The website now feels premium, fast, and much more polished than before.",
  },
  {
    id: 5,
    name: "Suresh Raja",
    location: "Puducherry",
    yearsAgo: "6 years ago",
    rating: 5,
    text: "From structure to presentation, everything was handled professionally. The final website made our brand look more serious and trustworthy.",
  },
];

function getInitials(name: string) {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function avatarColor(seed: string) {
  const colors = [
    "bg-[#8a121c]",
    "bg-[#7f1018]",
    "bg-[#5f0b11]",
    "bg-[#8b1e2d]",
    "bg-[#701019]",
    "bg-[#5c0f16]",
  ];

  let total = 0;
  for (let i = 0; i < seed.length; i++) total += seed.charCodeAt(i);
  return colors[total % colors.length];
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${
            star <= rating
              ? "fill-[#f7931e] text-[#f7931e]"
              : "fill-transparent text-[#f7931e]"
          }`}
          strokeWidth={1.8}
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const stride = 336;
  const loopWidth = reviews.length * stride;
  const [offset, setOffset] = useState(0);
  const frameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const repeatedReviews = useMemo(() => [...reviews, ...reviews, ...reviews], []);

  useEffect(() => {
    const speed = 20; // px per second

    const animate = (time: number) => {
      if (lastTimeRef.current === null) lastTimeRef.current = time;
      const delta = time - lastTimeRef.current;
      lastTimeRef.current = time;

      setOffset((prev) => {
        let next = prev + (speed * delta) / 1000;
        if (next >= loopWidth) next -= loopWidth;
        return next;
      });

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [loopWidth]);

  const jumpPrev = () => {
    setOffset((prev) => {
      let next = prev - stride;
      if (next < 0) next += loopWidth;
      return next;
    });
  };

  const jumpNext = () => {
    setOffset((prev) => {
      let next = prev + stride;
      if (next >= loopWidth) next -= loopWidth;
      return next;
    });
  };

  return (
    <section className="w-full bg-white py-16 sm:py-20" aria-labelledby="testimonials-heading">
      <Container>
        <div className="mx-auto max-w-5xl text-center">
          <p
            className={`${quicksand.className} text-xs font-semibold uppercase tracking-[0.24em] text-zinc-700`}
          >
            Testimonial
          </p>

          <h2
            id="testimonials-heading"
            className={`${quicksand.className} mt-4 text-3xl font-semibold uppercase tracking-wide text-zinc-800 sm:text-4xl lg:text-5xl`}
          >
            Website Company in Puducherry
          </h2>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[250px_1fr] xl:grid-cols-[280px_1fr]">
          <aside className="flex flex-col items-center justify-center text-center lg:items-start lg:text-left">
            <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
              <Image
                src="/aarivustudio-logo.png"
                alt="Aarivu Studio logo"
                width={80}
                height={80}
                className="h-full w-full object-contain" loading="eager" />
            </div>

            <h3
              className={`${quicksand.className} mt-5 text-2xl font-bold leading-tight text-zinc-900`}
            >
              Aarivu Studio
            </h3>

            <div className="mt-3 flex items-center gap-2">
              <span className="text-[26px] font-bold text-[#f7931e]">4.8</span>
              <Stars rating={5} />
            </div>

            <p className="mt-3 text-lg font-medium text-zinc-600">
              powered by <span className="font-semibold text-zinc-900">Google</span>
            </p>

            <button
              type="button"
              className={`${quicksand.className} mt-5 inline-flex items-center justify-center rounded-full bg-[#3b78e7] px-5 py-2.5 text-base font-semibold text-white shadow-[0_12px_24px_rgba(59,120,231,0.18)] transition hover:bg-[#2f67cf]`}
            >
              review us on G
            </button>
          </aside>

          <div className="relative overflow-hidden">
            <button
              type="button"
              onClick={jumpPrev}
              aria-label="Previous reviews"
              className="absolute left-2 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-zinc-500 shadow-[0_8px_20px_rgba(0,0,0,0.08)] md:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={jumpNext}
              aria-label="Next reviews"
              className="absolute right-2 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-zinc-500 shadow-[0_8px_20px_rgba(0,0,0,0.08)] md:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent" />

            <div
              className="flex gap-4 will-change-transform"
              style={{ transform: `translate3d(-${offset}px, 0, 0)` }}
            >
              {repeatedReviews.map((review, index) => (
                <article
                  key={`${review.id}-${index}`}
                  className="w-[320px] shrink-0 rounded-[8px] bg-[#ececec] px-5 py-5 shadow-[0_8px_24px_rgba(0,0,0,0.04)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-4">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[15px] font-semibold text-white ${avatarColor(
                          review.name
                        )}`}
                      >
                        {getInitials(review.name)}
                      </div>

                      <div className="min-w-0">
                        <h3
                          className={`${quicksand.className} truncate text-[17px] font-bold text-[#1f57b8]`}
                        >
                          {review.name}
                        </h3>
                        <p className="mt-1.5 text-[14px] text-zinc-600">
                          {review.yearsAgo}
                        </p>
                        <p className="mt-1 text-[13px] text-zinc-500">
                          {review.location}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-[26px] font-bold leading-none text-[#4285f4]">
                      G
                    </div>
                  </div>

                  <div className="mt-4">
                    <Stars rating={review.rating} />
                  </div>

                  <p className="mt-4 text-[16px] leading-[1.65] text-zinc-700">
                    {review.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
