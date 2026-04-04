import Container from "@/components/ui/Container";

export default function Loading() {
  return (
    <section className="section-shell">
      <Container className="py-24 sm:py-32">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-red-700 border-t-transparent" />
          <p className="mt-6 text-sm uppercase tracking-[0.22em] text-zinc-400">
            Loading Aarivu Studio
          </p>
        </div>
      </Container>
    </section>
  );
}
