import Container from "@/components/ui/Container";

const facts = [
  { value: "6+", label: "Core service categories" },
  { value: "Mobile", label: "Fully responsive layouts" },
  { value: "SEO", label: "Technical on-page readiness" },
  { value: "24/7", label: "Strong digital brand presence goal" },
];

export default function FactsSection() {
  return (
    <section className="section-shell">
      <Container className="py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="glass-card p-8 text-center">
              <p className="text-4xl font-black text-white">{fact.value}</p>
              <p className="mt-3 text-sm uppercase tracking-[0.18em] text-zinc-400">
                {fact.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}