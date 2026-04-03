import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

export default function ContactSection() {
  return (
    <section className="section-shell">
      <Container className="py-20 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Contact Us"
              title="Let’s create a website or digital solution that moves your business forward."
              description="Tell us what you need and we’ll help shape the right digital direction for your brand."
            />

            <div className="mt-8 glass-card rounded-[28px] p-7">
              <div className="space-y-5 text-zinc-300">
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">Address</p>
                  <p className="mt-2">{siteConfig.address}</p>
                </div>

                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">Phone</p>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                    className="mt-2 block hover:text-white"
                  >
                    {siteConfig.phone}
                  </a>
                </div>

                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-2 block hover:text-white"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <form className="glass-card rounded-[28px] p-6 sm:p-8" aria-label="Homepage contact form">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="home-name" className="mb-2 block text-sm font-medium text-zinc-200">
                  Name
                </label>
                <input
                  id="home-name"
                  name="name"
                  type="text"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-500"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="home-email" className="mb-2 block text-sm font-medium text-zinc-200">
                  Email
                </label>
                <input
                  id="home-email"
                  name="email"
                  type="email"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-500"
                  placeholder="Your email"
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="home-service" className="mb-2 block text-sm font-medium text-zinc-200">
                Service
              </label>
              <select
                id="home-service"
                name="service"
                defaultValue=""
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              >
                <option value="" disabled>
                  Select a service
                </option>
                <option>App Development</option>
                <option>Web Design & Development</option>
                <option>Web Design</option>
                <option>Digital Marketing</option>
                <option>SaaS App Development</option>
                <option>Graphic Design</option>
              </select>
            </div>

            <div className="mt-5">
              <label htmlFor="home-message" className="mb-2 block text-sm font-medium text-zinc-200">
                Message
              </label>
              <textarea
                id="home-message"
                name="message"
                rows={5}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-500"
                placeholder="Tell us about your project"
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex rounded-full bg-red-700 px-6 py-3 text-sm font-semibold text-white hover:bg-red-600"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}