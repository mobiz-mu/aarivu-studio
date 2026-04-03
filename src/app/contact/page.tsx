import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Aarivu Studio for web design, app development, SaaS app development, graphic design, and digital marketing services.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let’s talk about your next digital project."
        description="Whether you need a professional business website, branding, app development, or digital marketing support, we’re ready to help."
      />

      <section className="section-shell">
        <Container className="py-20">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold text-white">Contact Information</h2>
              <div className="mt-6 space-y-5 text-zinc-300">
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

            <form className="glass-card p-6 sm:p-8" aria-label="Contact form">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-zinc-200">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-500"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-200">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Your email"
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-500"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="phone" className="mb-2 block text-sm font-medium text-zinc-200">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Your phone number"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-500"
                />
              </div>

              <div className="mt-5">
                <label htmlFor="service" className="mb-2 block text-sm font-medium text-zinc-200">
                  Service Needed
                </label>
                <select
                  id="service"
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
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-zinc-200">
                  Project Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Tell us about your requirement"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-500"
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex rounded-full bg-red-700 px-6 py-3 text-sm font-semibold text-white hover:bg-red-600"
              >
                Send Message
              </button>
            </form>
          </div>
        </Container>
      </section>
    </>
  );
}