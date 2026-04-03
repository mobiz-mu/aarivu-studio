import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(220,38,38,0.20),transparent_22%),radial-gradient(circle_at_85%_18%,rgba(185,28,28,0.16),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent)]" />
      <Container className="relative py-20 sm:py-24 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-red-400">
              Premium Web Design • App Development • Digital Marketing
            </p>

            <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
              Professional websites and digital solutions built to grow your brand.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
              Aarivu Studio helps businesses create a stronger online presence through
              premium web design, development, apps, SaaS systems, graphic design, and
              digital marketing services.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/contact">Start Your Project</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                View Services
              </ButtonLink>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="glass-card p-5">
                <p className="text-2xl font-bold text-white">Responsive</p>
                <p className="mt-1 text-sm text-zinc-400">
                  Built for all devices
                </p>
              </div>
              <div className="glass-card p-5">
                <p className="text-2xl font-bold text-white">SEO Ready</p>
                <p className="mt-1 text-sm text-zinc-400">
                  Structured for discoverability
                </p>
              </div>
              <div className="glass-card p-5">
                <p className="text-2xl font-bold text-white">Professional</p>
                <p className="mt-1 text-sm text-zinc-400">
                  Designed to build trust
                </p>
              </div>
            </div>

            <div className="mt-10 text-sm text-zinc-400">
              Based in {siteConfig.address}
            </div>
          </div>

          <div className="glass-card p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-red-400">
              Why Aarivu Studio
            </p>

            <div className="mt-6 space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-white">
                  Premium business presentation
                </h3>
                <p className="mt-2 text-sm leading-7 text-zinc-400">
                  We create websites that look refined, modern, and trustworthy.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white">
                  Strategy with execution
                </h3>
                <p className="mt-2 text-sm leading-7 text-zinc-400">
                  Design, performance, SEO, and structure all work together.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white">
                  Built for growth
                </h3>
                <p className="mt-2 text-sm leading-7 text-zinc-400">
                  Every section is designed to support inquiries, leads, and credibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}