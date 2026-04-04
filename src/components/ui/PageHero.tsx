import Container from "@/components/ui/Container";

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.18),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent)]" />
      <Container className="relative py-20 sm:py-24">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-red-400">
          {eyebrow}
        </p>
        <h1 className="max-w-4xl text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-300 sm:text-lg">
          {description}
        </p>
      </Container>
    </section>
  );
}
