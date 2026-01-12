import Link from "next/link";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Play,
  Sparkles,
} from "lucide-react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#degrees", label: "Degrees/Certifications" },
  { href: "#resume", label: "Resume" },
  { href: "#faq", label: "FAQ" },
];

const expertise = [
  "Supply chain management",
  "Inventory strategy",
  "Automation / AI",
  "Data analytics",
  "Mechanical engineering",
  "Continuous improvement",
];

export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      {/* Ambient glow effects */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-1/4 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#1C7ED6]/[0.06] blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-[#2EC4B6]/[0.05] blur-[140px]" />
      </div>

      {/* ════════════════════════════════════════════════════════════
          HEADER / NAVBAR
          ════════════════════════════════════════════════════════════ */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#EAEAEA]/[0.08] bg-[#0B132B]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          {/* Logo / Brand */}
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1C7ED6]/50 bg-[#1C7ED6]/15 text-sm font-bold text-[#1C7ED6]">
              MA
            </div>
            <div className="leading-tight">
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#ADB5BD]">
                AI-driven performance
              </p>
              <p className="text-base font-semibold text-[#EAEAEA]">
                Mayomi Ajiboye
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden items-center gap-6 text-sm font-medium text-[#ADB5BD] md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors duration-200 hover:text-[#2EC4B6]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Location */}
          <div className="flex items-center gap-4">
            <Link
              href="#projects"
              className="hidden items-center gap-2 rounded-full bg-[#1C7ED6] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#EAEAEA] shadow-lg shadow-[#1C7ED6]/25 transition-all duration-200 hover:bg-[#2EC4B6] hover:shadow-[#2EC4B6]/30 md:flex"
            >
              View work
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <div className="hidden items-center gap-2 text-[#ADB5BD] lg:flex">
              <span className="text-[10px] uppercase tracking-[0.14em]">
                Based in
              </span>
              <span className="text-sm font-semibold text-[#EAEAEA]">
                Global / Remote
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ════════════════════════════════════════════════════════════
          MAIN CONTENT
          ════════════════════════════════════════════════════════════ */}
      <main className="relative z-10 mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-20 pt-28 md:pt-32">
        {/* ─────────────────────────────────────────────────────────
            HERO SECTION
            ───────────────────────────────────────────────────────── */}
        <section
          id="home"
          className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#EAEAEA]/10 bg-[#1F2937] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2EC4B6] shadow-inner">
              <Sparkles className="h-4 w-4" />
              AI-driven supply chain optimization
            </div>

            {/* Headline */}
            <div className="space-y-5">
              <h1 className="text-4xl font-semibold leading-[1.15] tracking-tight text-[#EAEAEA] md:text-5xl">
                Engineering discipline. Supply chain expertise. Data- and
                AI-driven execution.
              </h1>
              <p className="text-lg leading-8 text-[#ADB5BD] md:text-xl">
                I improve procurement, inventory, and operations through
                analytics, automation, and continuous improvement.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#1C7ED6] px-6 py-3 text-sm font-semibold text-[#EAEAEA] shadow-lg shadow-[#1C7ED6]/25 transition-all duration-200 hover:bg-[#2EC4B6] hover:shadow-[#2EC4B6]/30 hover:-translate-y-0.5"
              >
                Explore projects
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="#resume"
                className="inline-flex items-center gap-2 rounded-full border border-[#EAEAEA]/10 px-6 py-3 text-sm font-semibold text-[#EAEAEA] transition-all duration-200 hover:border-[#2EC4B6]/50 hover:bg-[#2EC4B6]/10 hover:text-[#2EC4B6]"
              >
                View resume
              </Link>
            </div>

            {/* Expertise Tags */}
            <div className="flex flex-wrap gap-3">
              {expertise.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#EAEAEA]/10 bg-[#1F2937] px-4 py-2 text-sm text-[#ADB5BD]"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Tagline */}
            <div className="flex items-center gap-4 text-sm text-[#ADB5BD]">
              <span className="h-px w-12 bg-gradient-to-r from-[#1C7ED6] to-[#2EC4B6]" />
              <span>
                Resilient systems, data-backed decisions, and intelligent
                automation for operations that perform under pressure.
              </span>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-[#1C7ED6]/5 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-[#EAEAEA]/10 bg-[#1F2937] p-5 shadow-2xl shadow-black/40">
              <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#EAEAEA]/10 bg-gradient-to-br from-[#0B132B] via-[#1F2937] to-[#0B132B]">
                <div className="flex h-full items-center justify-center">
                  <div className="relative flex h-32 w-32 items-center justify-center">
                    <div className="absolute inset-0 animate-pulse rounded-full bg-[#1C7ED6]/20 blur-xl" />
                    <div className="absolute inset-0 rounded-full border border-[#1C7ED6]/40" />
                    <div className="absolute inset-5 rounded-full border border-[#2EC4B6]/40" />
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#1C7ED6] to-[#2EC4B6] text-[#0B132B] shadow-lg shadow-[#1C7ED6]/40">
                      <Play className="h-7 w-7" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-xl border border-[#EAEAEA]/8 bg-[#0B132B]/60 px-4 py-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#1C7ED6]">
                    Operational intelligence
                  </p>
                  <p className="text-sm text-[#ADB5BD]">
                    Data visualization, automation, and control loops
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1C7ED6]/30 bg-[#1C7ED6]/10 text-[#1C7ED6]">
                  <Sparkles className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────
            ABOUT SECTION
            ───────────────────────────────────────────────────────── */}
        <section
          id="about"
          className="rounded-3xl border border-[#EAEAEA]/10 bg-[#1F2937] p-8 shadow-2xl shadow-black/40 md:p-10"
        >
          {/* Section Header */}
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#1C7ED6]/40 bg-[#1C7ED6]/15 text-[#1C7ED6]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#1C7ED6]">
                About
              </p>
              <p className="text-lg font-semibold text-[#EAEAEA]">
                Mayomi Ajiboye | Engineering × Supply Chain × AI
              </p>
            </div>
          </div>

          {/* Content Grid */}
          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            {/* Main Copy */}
            <div className="space-y-5 text-base leading-7 text-[#ADB5BD] lg:col-span-2">
              <p>
                I am an engineer by training and a supply chain professional by
                practice—someone who operates comfortably at the intersection of
                technical rigor, operational execution, data analytics, and
                intelligent automation.
              </p>
              <p>
                My academic foundation in mechanical and aerospace engineering
                shaped how I think: systems first, constraints second, and
                solutions grounded in evidence. Over time, I extended that
                mindset beyond drawings and specifications into procurement,
                inventory management, and end-to-end supply chain operations—
                while increasingly leveraging data analytics and AI-enabled
                tools to improve visibility, decision-making, and execution.
              </p>
              <p>
                Professionally, I have led and supported procurement, logistics,
                and materials management functions in fast-paced manufacturing
                and consumer goods environments. My work has spanned supplier
                engagement, material planning, ERP data governance, and
                performance reporting. More recently, I have focused on building
                automation workflows, analytics-driven tools, and front-end
                applications that simplify processes, reduce manual effort, and
                translate complex operational data into clear, actionable
                insights.
              </p>
              <p>
                I am comfortable working across functions, translating between
                engineering, operations, procurement, quality, and technology.
                Whether resolving supplier non-conformances, optimizing
                inventory policies, developing dashboards, or designing
                AI-powered workflows and portfolio-grade web applications, my
                focus remains consistent: enable better decisions and more
                resilient systems.
              </p>
              <p>
                Continuous improvement is not a side interest for me—it is a
                professional habit. I am driven by refining processes,
                strengthening controls, and applying analytics and automation to
                challenge assumptions and improve outcomes. I believe
                well-designed systems—technical or operational—should make the
                right actions easier, and my work consistently reflects that
                belief.
              </p>
              <p>
                This portfolio highlights selected projects that demonstrate how
                I approach problems, structure solutions, and deliver impact—
                combining engineering discipline, supply chain expertise, data
                analytics, and practical AI-driven automation.
              </p>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Core Expertise Card */}
              <div className="rounded-2xl border border-[#EAEAEA]/10 bg-[#0B132B]/60 p-5 shadow-lg shadow-black/30">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#1C7ED6]">
                  Core expertise
                </p>
                <div className="mt-4 grid grid-cols-1 gap-2">
                  {expertise.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-lg border border-[#EAEAEA]/8 bg-[#1F2937]/60 px-3 py-2.5 text-sm text-[#EAEAEA]"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#2EC4B6]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Operating Principles Card */}
              <div className="rounded-2xl border border-[#1C7ED6]/30 bg-[#1C7ED6]/10 p-5 text-sm shadow-lg shadow-[#1C7ED6]/10">
                <p className="font-semibold text-[#EAEAEA]">
                  Operating principles
                </p>
                <p className="mt-2 text-[#ADB5BD]">
                  Systems thinking, disciplined execution, measurable outcomes,
                  and user-centered design for tools and workflows that teams
                  actually adopt.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────
            PROJECTS SECTION
            ───────────────────────────────────────────────────────── */}
        <section id="projects" className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#1C7ED6]">
                Projects
              </p>
              <h2 className="text-2xl font-semibold text-[#EAEAEA] md:text-3xl">
                Selected work at the intersection of AI and operations
              </h2>
            </div>
            <Link
              href="#faq"
              className="hidden items-center gap-2 text-sm font-semibold text-[#1C7ED6] transition-colors duration-200 hover:text-[#2EC4B6] md:inline-flex"
            >
              Why these projects?
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {[
              {
                title: "Predictive inventory + replenishment policy",
                description:
                  "Built analytics and automation to surface reorder points, lead-time variability, and supplier risk to stabilize availability.",
              },
              {
                title: "Procurement workflow automation",
                description:
                  "Designed front-end + API automations that reduce manual PO touches, improve data quality, and elevate exception handling.",
              },
              {
                title: "Operations intelligence dashboard",
                description:
                  "Translated ERP and IoT data into real-time visibility, highlighting throughput constraints and service-level risk.",
              },
              {
                title: "AI-assisted supplier quality triage",
                description:
                  "Applied ML-driven prioritization and templated responses to streamline NCR routing and corrective actions.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-[#EAEAEA]/10 bg-[#1F2937] p-6 shadow-lg shadow-black/30 transition-all duration-200 hover:-translate-y-1 hover:border-[#2EC4B6]/40 hover:shadow-xl"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-[#EAEAEA]">{item.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#ADB5BD]">
                      {item.description}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-[#1C7ED6] transition-colors duration-200 group-hover:text-[#2EC4B6]" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────
            DEGREES / CERTIFICATIONS SECTION
            ───────────────────────────────────────────────────────── */}
        <section
          id="degrees"
          className="grid gap-6 rounded-3xl border border-[#EAEAEA]/10 bg-[#1F2937] p-8 shadow-2xl shadow-black/40 md:grid-cols-2"
        >
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#1C7ED6]">
              Degrees / Certifications
            </p>
            <h3 className="text-xl font-semibold text-[#EAEAEA]">
              Engineering foundation with applied operations rigor
            </h3>
            <ul className="space-y-2 text-sm text-[#ADB5BD]">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2EC4B6]" />
                Mechanical & Aerospace Engineering (core discipline)
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2EC4B6]" />
                Advanced supply chain and procurement practice
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2EC4B6]" />
                Data analytics, automation, and AI/ML enablement
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-[#EAEAEA]/10 bg-[#0B132B]/60 p-5 text-sm shadow-lg shadow-black/30">
            <p className="font-semibold text-[#1C7ED6]">Applied learning</p>
            <p className="mt-2 text-[#ADB5BD]">
              Translating formal engineering rigor into pragmatic operations:
              modeling constraints, designing feedback loops, and building
              software that makes execution faster and more reliable.
            </p>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────
            RESUME SECTION
            ───────────────────────────────────────────────────────── */}
        <section
          id="resume"
          className="grid gap-6 rounded-3xl border border-[#1C7ED6]/30 bg-[#1C7ED6]/10 p-8 shadow-xl shadow-[#1C7ED6]/10 md:grid-cols-[1fr_auto]"
        >
          <div className="space-y-3">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#2EC4B6]">
              Resume
            </p>
            <h3 className="text-xl font-semibold text-[#EAEAEA]">
              The throughline: systems thinking, operational execution, and
              automation.
            </h3>
            <p className="text-sm text-[#ADB5BD]">
              Procurement | Inventory | Logistics | Analytics | Automation |
              Front-end tools for visibility and control
            </p>
          </div>
          <Link
            href="mailto:hello@example.com"
            className="inline-flex h-fit items-center gap-2 rounded-full bg-[#0B132B] px-5 py-3 text-sm font-semibold text-[#EAEAEA] shadow-lg shadow-black/40 transition-all duration-200 hover:bg-[#1F2937]"
          >
            Request full resume
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </section>

        {/* ─────────────────────────────────────────────────────────
            FAQ SECTION
            ───────────────────────────────────────────────────────── */}
        <section
          id="faq"
          className="rounded-3xl border border-[#EAEAEA]/10 bg-[#1F2937] p-8 shadow-2xl shadow-black/40"
        >
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#1C7ED6]">
                FAQ
              </p>
              <h3 className="text-xl font-semibold text-[#EAEAEA]">
                How I partner with teams
              </h3>
            </div>
            <div className="grid gap-4 md:max-w-[60%]">
              {[
                {
                  q: "Engagement style?",
                  a: "Collaborative and delivery-focused. I map constraints, design experiments, and move quickly from prototype to reliable rollout.",
                },
                {
                  q: "Technology stack?",
                  a: "Modern web (Next.js + React), analytics stacks, workflow automation, and integrations with ERP/PLM/SCM systems.",
                },
                {
                  q: "How do you measure success?",
                  a: "Service levels, lead-time stability, process cycle-time, automation adoption, and user satisfaction with the tools delivered.",
                },
              ].map((item) => (
                <div
                  key={item.q}
                  className="rounded-xl border border-[#EAEAEA]/10 bg-[#0B132B]/60 p-5 transition-all duration-200 hover:border-[#2EC4B6]/30"
                >
                  <p className="font-semibold text-[#EAEAEA]">{item.q}</p>
                  <p className="mt-2 text-sm text-[#ADB5BD]">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ════════════════════════════════════════════════════════════
          FOOTER
          ════════════════════════════════════════════════════════════ */}
      <footer className="border-t border-[#EAEAEA]/8 bg-[#0B132B]/90 py-12 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="text-sm text-[#ADB5BD]">
              If you think I am the guy for your next project, let&apos;s{" "}
              <Link
                href="mailto:hello@example.com"
                className="font-semibold text-[#1C7ED6] transition-colors duration-200 hover:text-[#2EC4B6]"
              >
                CONNECT
              </Link>
            </p>
            <p className="text-xs text-[#ADB5BD]/70">
              <span className="text-[#F4C430]">Disclaimer!</span> Keep in mind
              that I am a proponent of the Kaizen philosophy, hence, this site
              is always under construction.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="https://github.com/"
              target="_blank"
              className="flex items-center gap-2 rounded-full border border-[#EAEAEA]/10 bg-[#1F2937] px-4 py-2.5 text-sm text-[#ADB5BD] transition-all duration-200 hover:border-[#2EC4B6]/40 hover:text-[#2EC4B6]"
            >
              <Github className="h-4 w-4" />
              GitHub
            </Link>
            <Link
              href="https://www.linkedin.com/in/mayomiajiboye/"
              target="_blank"
              className="flex items-center gap-2 rounded-full border border-[#EAEAEA]/10 bg-[#1F2937] px-4 py-2.5 text-sm text-[#ADB5BD] transition-all duration-200 hover:border-[#2EC4B6]/40 hover:text-[#2EC4B6]"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
