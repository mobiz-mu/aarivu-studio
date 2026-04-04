import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Code2,
  Globe,
  MonitorSmartphone,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
  BarChart3,
} from "lucide-react";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";

const keywords = [
  "Web Design",
  "Web Development",
  "App Development",
  "Digital Marketing",
  "SEO",
  "Branding",
];

const trustBadges = [
  {
    icon: ShieldCheck,
    title: "Professional",
    text: "Executive-grade presentation",
  },
  {
    icon: Zap,
    title: "Fast",
    text: "Performance-first builds",
  },
  {
    icon: Search,
    title: "SEO Ready",
    text: "Optimized for visibility",
  },
  {
    icon: BadgeCheck,
    title: "Responsive",
    text: "Android, iPhone, tablet, desktop",
  },
];

const codeLines = [
  {
    indent: 0,
    segments: [
      { text: "const", cls: "text-red-300" },
      { text: " project", cls: "text-white" },
      { text: " = ", cls: "text-zinc-500" },
      { text: '"Aarivu Studio"', cls: "text-emerald-300" },
    ],
  },
  {
    indent: 0,
    segments: [
      { text: "const", cls: "text-red-300" },
      { text: " city", cls: "text-white" },
      { text: " = ", cls: "text-zinc-500" },
      { text: '"Puducherry + Chennai"', cls: "text-emerald-300" },
    ],
  },
  {
    indent: 0,
    segments: [
      { text: "export default function", cls: "text-red-300" },
      { text: " Hero", cls: "text-white" },
      { text: "() {", cls: "text-zinc-400" },
    ],
  },
  {
    indent: 1,
    segments: [
      { text: "return", cls: "text-red-300" },
      { text: " (", cls: "text-zinc-400" },
    ],
  },
  {
    indent: 2,
    segments: [
      { text: "<section", cls: "text-red-300" },
      { text: ' className=', cls: "text-zinc-400" },
      { text: '"premium-hero"', cls: "text-emerald-300" },
      { text: ">", cls: "text-red-300" },
    ],
  },
  {
    indent: 3,
    segments: [
      { text: "<h1>", cls: "text-red-300" },
      { text: "Premium Digital Presence", cls: "text-white" },
      { text: "</h1>", cls: "text-red-300" },
    ],
  },
  {
    indent: 3,
    segments: [
      { text: "<SEO", cls: "text-red-300" },
      { text: ' title=', cls: "text-zinc-400" },
      { text: '"Web Design in Puducherry"', cls: "text-emerald-300" },
      { text: " />", cls: "text-red-300" },
    ],
  },
  {
    indent: 3,
    segments: [
      { text: "<CTA", cls: "text-red-300" },
      { text: ' variant=', cls: "text-zinc-400" },
      { text: '"dark-red"', cls: "text-emerald-300" },
      { text: " />", cls: "text-red-300" },
    ],
  },
  {
    indent: 2,
    segments: [{ text: "</section>", cls: "text-red-300" }],
  },
  {
    indent: 1,
    segments: [{ text: ");", cls: "text-zinc-400" }],
  },
  {
    indent: 0,
    segments: [{ text: "}", cls: "text-zinc-400" }],
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#050505]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(127,29,29,0.26),transparent_24%),radial-gradient(circle_at_82%_18%,rgba(153,27,27,0.15),transparent_22%),linear-gradient(135deg,#070707_0%,#140607_28%,#210809_52%,#080808_100%)]" />
      <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:42px_42px]" />

      <Container className="relative py-10 sm:py-12 lg:py-14">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_0.94fr] xl:gap-10">
          {/* Left */}
          <div className="max-w-3xl self-start pt-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-red-200 shadow-[0_10px_30px_rgba(127,29,29,0.12)] sm:text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Premium Web & Marketing Agency
            </div>

            <h1 className="mt-5 max-w-4xl text-4xl font-black leading-[1.03] tracking-tight text-white sm:text-5xl lg:text-[48px] xl:text-[56px]">
              Build a premium digital presence for your business in{" "}
              <span className="bg-gradient-to-r from-white via-red-100 to-amber-200 bg-clip-text text-transparent">
                Puducherry and Chennai
              </span>
              .
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
              Aarivu Studio provides premium web design, website development,
              SEO-ready business websites, app development, and digital marketing
              services for businesses in Puducherry and Chennai.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {keywords.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 backdrop-blur"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/contact">Start Your Project</ButtonLink>

              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-[1px] hover:border-white/20 hover:bg-white/[0.1]"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {trustBadges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.title}
                    className="rounded-[20px] border border-white/10 bg-white/[0.05] p-4 shadow-[0_14px_30px_rgba(0,0,0,0.15)] backdrop-blur"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-red-900/40 text-red-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-white">{badge.title}</p>
                    <p className="mt-1 text-xs leading-5 text-zinc-400">{badge.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right */}
          <div className="relative self-start">
            <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-red-800/16 via-transparent to-amber-300/8 blur-2xl" />

            <div className="hero-float relative overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.07),rgba(255,255,255,0.025))] p-4 shadow-[0_22px_60px_rgba(0,0,0,0.30)] backdrop-blur sm:p-5">
              <div className="rounded-[22px] border border-white/10 bg-[#0a0a0a]/94 p-4">
                <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                  </div>
                  <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                    Premium Project View
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.02fr_0.98fr]">
                  {/* Code side */}
                  <div className="flex flex-col gap-4 rounded-[20px] border border-white/10 bg-gradient-to-br from-[#131313] to-[#090909] p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-zinc-300">
                        <Code2 className="h-4 w-4 text-red-300" />
                        <span className="text-sm font-semibold">Website Build</span>
                      </div>
                      <span className="rounded-full border border-red-500/20 bg-red-900/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-red-200">
                        Deploying
                      </span>
                    </div>

                    <div className="overflow-hidden rounded-[18px] border border-white/8 bg-black/75">
                      <div className="flex items-center justify-between border-b border-white/8 px-4 py-2.5 text-xs text-zinc-500">
                        <span>hero.tsx</span>
                        <span>Next.js + SEO</span>
                      </div>

                      <div className="relative h-[200px] overflow-hidden px-4 py-4 font-mono text-[11px] sm:text-xs">
                        <div className="code-scroll space-y-2 leading-6">
                          {Array.from({ length: 4 }).map((_, group) => (
                            <div key={group} className="space-y-2">
                              {codeLines.map((line, index) => (
                                <CodeLine
                                  key={`${group}-${index}`}
                                  indent={line.indent}
                                  segments={line.segments}
                                />
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-3">
                      <MiniStat label="Performance" value="Fast" />
                      <MiniStat label="SEO" value="Ready" />
                      <MiniStat label="Responsive" value="100%" />
                    </div>
                  </div>

                  {/* Side cards */}
                  <div className="grid content-start gap-4">
                    <div className="hero-glow rounded-[20px] border border-white/10 bg-gradient-to-br from-red-950/70 to-black p-4">
                      <div className="flex items-center gap-2 text-zinc-200">
                        <TrendingUp className="h-4 w-4 text-amber-300" />
                        <span className="text-sm font-semibold">Digital Marketing</span>
                      </div>

                      <div className="mt-4 space-y-3">
                        <MetricRow label="SEO Visibility" value="+220%" />
                        <MetricRow label="Lead Quality" value="High" />
                        <MetricRow label="Campaign Reach" value="Scaled" />
                      </div>
                    </div>

                    <div className="rounded-[20px] border border-white/10 bg-white/[0.04] p-4">
                      <div className="mb-3 flex items-center gap-2 text-zinc-200">
                        <MonitorSmartphone className="h-4 w-4 text-red-300" />
                        <span className="text-sm font-semibold">Social Presence</span>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                       <SocialBadge label="Instagram" tone="pink" />
                       <SocialBadge label="LinkedIn" tone="blue" />
                       <SocialBadge label="Meta Ads" tone="violet" />
                       <SocialBadge
                          label="SEO"
                          tone="amber"
                          icon={<Globe className="h-4 w-4" />}
                      />
                     </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* right */}
        </div>
      </Container>
    </section>
  );
}

function CodeLine({
  indent,
  segments,
}: {
  indent: number;
  segments: { text: string; cls: string }[];
}) {
  return (
    <div style={{ paddingLeft: `${indent * 16}px` }}>
      {segments.map((segment, index) => (
        <span key={index} className={segment.cls}>
          {segment.text}
        </span>
      ))}
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
      <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-500">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3">
      <span className="min-w-0 text-sm leading-6 text-zinc-300">{label}</span>
      <span className="shrink-0 text-sm font-semibold text-white">{value}</span>
    </div>
  );
}

function SocialBadge({
  label,
  tone,
  icon,
}: {
  label: string;
  tone: "pink" | "blue" | "violet" | "amber";
  icon?: React.ReactNode;
}) {
  const toneClasses =
    tone === "pink"
      ? "bg-pink-500/12 text-pink-200 border-pink-400/20"
      : tone === "blue"
      ? "bg-sky-500/12 text-sky-200 border-sky-400/20"
      : tone === "violet"
      ? "bg-violet-500/12 text-violet-200 border-violet-400/20"
      : "bg-amber-500/12 text-amber-200 border-amber-400/20";

  return (
    <div
      className={`flex min-h-[108px] flex-col items-center justify-center rounded-2xl border px-4 py-4 text-center ${toneClasses}`}
    >
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/20">
        {icon ?? <BarChart3 className="h-4 w-4" />}
      </span>

      <span className="mt-3 text-xs font-semibold leading-5">
        {label}
      </span>
    </div>
  );
}
