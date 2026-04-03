import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/ButtonLink";
import { siteConfig } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.22),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent)]" />
      <Container className="relative py-20 sm:py-24 lg:py-32">
        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-red-400">
            Web Design • App Development • Digital Marketing
          </p>
          <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
            We build bold digital experiences that help businesses grow faster.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
            Aarivu Studio creates conversion-focused websites, custom apps, SaaS products,
            and digital marketing systems for ambitious brands in Puducherry and beyond.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/contact">Start Your Project</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              Explore Services
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="glass-card p-5">
              <p className="text-2xl font-bold text-white">100%</p>
              <p className="mt-1 text-sm text-zinc-400">Responsive and mobile-first layouts</p>
            </div>
            <div className="glass-card p-5">
              <p className="text-2xl font-bold text-white">SEO</p>
              <p className="mt-1 text-sm text-zinc-400">Structured metadata and semantic pages</p>
            </div>
            <div className="glass-card p-5">
              <p className="text-2xl font-bold text-white">Fast</p>
              <p className="mt-1 text-sm text-zinc-400">Performance-focused modern build architecture</p>
            </div>
          </div>

          <div className="mt-10 text-sm text-zinc-400">
            Based in {siteConfig.address}
          </div>
        </div>
      </Container>
    </section>
  );
}