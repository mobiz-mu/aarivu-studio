import Link from "next/link";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="section-shell">
      <Container className="py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-400">
            404 Error
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Page not found
          </h1>
          <p className="mt-6 text-base leading-8 text-zinc-400">
            The page you are looking for does not exist or may have been moved.
          </p>

          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex rounded-full bg-red-700 px-6 py-3 text-sm font-semibold text-white hover:bg-red-600"
            >
              Back to home
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
