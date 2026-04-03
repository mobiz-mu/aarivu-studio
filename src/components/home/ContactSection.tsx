import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

export default function ContactSection() {
  return (
    <section className="section-shell">
      <Container className="py-20">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Contact Us"
              title="Let’s build something powerful for your business."
              description="Tell us about your website, app, SaaS, or marketing requirement and we’ll help you move forward."
            />
            <div className="mt-8 space-y-3 text-zinc-300">
              <p>{siteConfig.address}</p>
              <p>
                <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="hover:text-white">
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </div>

          <form className="glass-card p-6 sm:p-8" aria-label="Contact form">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-zinc-200">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-500"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-200">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-500"
                  placeholder="Your email"
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="service" className="mb-2 block text-sm font-medium text-zinc-200">
                Service
              </label>
              <select
                id="service"
                name="service"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                defaultValue=""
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
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-zinc-200">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-500"
                placeholder="Tell us about your project"
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex rounded-full bg-red-700 px-5 py-3 text-sm font-semibold text-white hover:bg-red-600"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}