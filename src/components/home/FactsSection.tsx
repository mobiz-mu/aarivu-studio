import Container from "@/components/ui/Container";

const facts = [
  { value: "6+", label: "Core service offerings" },
  { value: "100%", label: "Responsive design approach" },
  { value: "SEO", label: "Ready page structure" },
  { value: "Modern", label: "Design-first development" },
];

export default function FactsSection() {
  return (
    <section className="section-shell">
      <Container className="py-20 sm:py-24">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-r from-red-950/60 via-neutral-950 to-black p-6 shadow-[0_20px_60px_rgba(0,0,0,0.3)] sm:p-8 lg:p-10">
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-[24px] border border-white/10 bg-white/[0.04] p-7 text-center"
              >
                <p className="text-4xl font-black tracking-tight text-white">{fact.value}</p>
                <p className="mt-3 text-sm uppercase tracking-[0.18em] text-zinc-400">
                  {fact.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}