"use client";

import { motion, useReducedMotion } from "framer-motion";
import StickyFooter from "@/components/ui/footer";

const stats = [
  { value: "2.4M+", label: "messages automated every month" },
  { value: "91%", label: "faster first-response time" },
  { value: "34%", label: "lift in qualified lead conversion" },
  { value: "24/7", label: "availability across sales and support" },
];

const featureCards = [
  {
    title: "Instant lead qualification",
    body: "Capture intent, enrich profiles, and send hot leads to the right rep before momentum disappears.",
    icon: SignalIcon,
  },
  {
    title: "Broadcasts with guardrails",
    body: "Launch targeted campaigns, throttle delivery, and keep conversations personal with dynamic message blocks.",
    icon: MegaphoneIcon,
  },
  {
    title: "AI + human routing",
    body: "Let automation handle repetitive questions while complex chats move to your team with full context.",
    icon: RouteIcon,
  },
  {
    title: "CRM and webhook sync",
    body: "Push every opt-in, reply, and booked demo into your existing stack without manual copy-paste work.",
    icon: StackIcon,
  },
  {
    title: "Live analytics",
    body: "Track campaign ROI, operator performance, and bottlenecks from a single operational timeline.",
    icon: ChartIcon,
  },
  {
    title: "Compliance-first controls",
    body: "Templates, consent records, cooldown rules, and approval flows help teams move fast without overstepping.",
    icon: ShieldIcon,
  },
];

const steps = [
  {
    title: "Connect your WhatsApp number",
    body: "Bring your number online, map your inboxes, and define exactly which conversations should be automated.",
  },
  {
    title: "Design journeys that convert",
    body: "Set up welcome flows, lead triage, reminders, reactivation sequences, and escalation rules in one place.",
  },
  {
    title: "Scale with full visibility",
    body: "Measure every touchpoint, optimize low-performing branches, and keep your team focused on high-intent chats.",
  },
];

const testimonials = [
  {
    quote:
      "We replaced scattered manual replies with a single automation layer and doubled our demo volume in six weeks.",
    name: "Anika Rao",
    role: "Growth Lead, Velocity Clinics",
  },
  {
    quote:
      "Support deflection went up immediately, but the bigger win was routing VIP conversations to the right team instantly.",
    name: "Marcus Ibeh",
    role: "Operations Director, Cargoline Pro",
  },
  {
    quote:
      "Broadcasts finally feel measurable. We can see who engaged, who booked, and which flows deserve more spend.",
    name: "Sarah Benton",
    role: "Revenue Ops, Atlas Commerce",
  },
];

const faqs = [
  {
    question: "Is this only for support teams?",
    answer:
      "No. The page is positioned for sales, support, onboarding, retention, and campaign automation across one WhatsApp number.",
  },
  {
    question: "Can teams still jump into live conversations?",
    answer:
      "Yes. Automation handles repetitive stages, then hands off with chat history, lead details, and the triggering event attached.",
  },
  {
    question: "What kind of workflows can we automate?",
    answer:
      "Lead capture, FAQs, appointment reminders, abandoned checkout nudges, order updates, escalation paths, and post-purchase follow-ups.",
  },
  {
    question: "Does the page work well on mobile?",
    answer:
      "Yes. The layout, card sizing, spacing, and CTA treatments are tuned for small screens first and expand cleanly for larger viewports.",
  },
];

const integrations = ["HubSpot", "Pipedrive", "Zoho CRM", "Google Sheets", "Stripe", "Slack"];

export function LandingPage() {
  const prefersReducedMotion = useReducedMotion();
  const easeOut = [0.22, 1, 0.36, 1] as const;
  const easeInOut = [0.4, 0, 0.2, 1] as const;

  const fadeUp = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.25 },
        transition: { duration: 0.55, ease: easeOut },
      };

  const heroFloat = prefersReducedMotion
    ? {}
    : {
        animate: { y: [0, -10, 0] },
        transition: { duration: 5.5, repeat: Number.POSITIVE_INFINITY, ease: easeInOut },
      };

  return (
    <main className="overflow-x-hidden pb-16">
      <div className="shell">
        <motion.header
          className="section-card mt-4 flex items-center justify-between rounded-full px-4 py-3 md:mt-6 md:px-6"
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: -18 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: easeOut }}
        >
          <a href="#top" className="flex items-center gap-3 text-sm font-semibold tracking-tight">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary)] text-white">
              WA
            </span>
            <span>WhatsApp Automation</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-[var(--muted)] md:flex">
            <a href="#features" className="transition-colors duration-200 hover:text-[var(--ink)]">
              Features
            </a>
            <a href="#workflow" className="transition-colors duration-200 hover:text-[var(--ink)]">
              Workflow
            </a>
            <a href="#proof" className="transition-colors duration-200 hover:text-[var(--ink)]">
              Results
            </a>
            <a href="#faq" className="transition-colors duration-200 hover:text-[var(--ink)]">
              FAQ
            </a>
          </nav>

          <a
            href="#cta"
            className="cursor-pointer rounded-full bg-[var(--ink)] px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--primary-strong)]"
          >
            Book a demo
          </a>
        </motion.header>
      </div>

      <section id="top" className="relative pt-8 md:pt-10">
        <div className="shell noise-overlay hero-grid relative overflow-hidden rounded-[32px] border border-[var(--line)] px-5 py-10 md:px-10 md:py-14 lg:px-14 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div {...fadeUp} className="relative z-10">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/85 px-4 py-2 text-sm font-medium text-[var(--muted)]">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                Built for sales, support, and lifecycle teams
              </div>
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-[var(--ink)] sm:text-5xl lg:text-6xl">
                Turn every <span className="text-5xl sm:text-6xl lg:text-7xl text-[#16a44a]">WhatsApp</span>  Conversation into an Automated Revenue Workflow.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] md:text-lg">
                Qualify leads, answer repetitive questions, trigger campaigns, and route high-intent chats to your team
                without losing the human feel customers expect on WhatsApp.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#cta"
                  className="cursor-pointer rounded-full bg-[var(--primary)] px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--primary-strong)]"
                >
                  Start automating today
                </a>
                <a
                  href="#features"
                  className="cursor-pointer rounded-full border border-[var(--line)] bg-white/85 px-6 py-3.5 text-center text-sm font-semibold text-[var(--ink)] transition-colors duration-200 hover:bg-white"
                >
                  Explore the platform
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-[var(--muted)]">
                <span className="rounded-full bg-white/75 px-4 py-2">No-code automation builder</span>
                <span className="rounded-full bg-white/75 px-4 py-2">Agent handoff in one click</span>
                <span className="rounded-full bg-white/75 px-4 py-2">Campaigns, routing, analytics</span>
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="relative z-10">
              <div className="relative mx-auto w-full max-w-[520px]">
                <motion.div
                  {...heroFloat}
                  className="section-card relative overflow-hidden rounded-[28px] p-5 md:p-6"
                >
                  <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(135deg,rgba(34,197,94,0.18),rgba(18,140,126,0.18))]" />
                  <div className="relative">
                    <div className="flex items-center justify-between rounded-2xl border border-[var(--line)] bg-white/85 px-4 py-3">
                      <div>
                        <p className="text-sm font-semibold text-[var(--ink)]">Conversation orchestrator</p>
                        <p className="text-xs text-[var(--muted)]">Live lead capture + support triage</p>
                      </div>
                      <div className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--primary-strong)]">
                        Active now
                      </div>
                    </div>

                    <div className="mt-4 rounded-[24px] border border-[var(--line)] bg-[var(--ink)] p-4 text-white">
                      <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-white/60">
                        <span>Workflow</span>
                        <span>00:42 avg reply</span>
                      </div>

                      <div className="mt-5 space-y-3">
                        <FlowBubble
                          tone="bg-white text-[var(--ink)]"
                          title="Lead says"
                          body="I want pricing for 120+ orders a day."
                        />
                        <FlowBubble
                          tone="bg-[rgba(34,197,94,0.18)] text-white"
                          title="Automation does"
                          body="Qualifies volume, tags sales-ready, books a callback, and alerts the AE."
                        />
                        <FlowBubble
                          tone="bg-[rgba(255,255,255,0.08)] text-white"
                          title="Team sees"
                          body="Intent score, source, order size, and previous message context."
                        />
                      </div>
                    </div>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <MiniMetric
                        label="Qualified chats"
                        value="+138%"
                        helper="Since switching on routing rules"
                      />
                      <MiniMetric
                        label="Agent workload"
                        value="-41%"
                        helper="Repetitive questions handled automatically"
                      />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  {...heroFloat}
                  transition={{ duration: 6.2, repeat: Number.POSITIVE_INFINITY, ease: easeInOut, delay: 0.6 }}
                  className="section-card absolute -left-4 top-8 hidden w-48 rounded-3xl p-4 md:block"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">Campaign pulse</p>
                  <div className="mt-3 flex items-end gap-2">
                    {[42, 68, 51, 82, 74].map((height, index) => (
                      <span
                        key={index}
                        className="w-full rounded-full bg-[var(--primary)]/85"
                        style={{ height: `${height}px` }}
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm font-medium text-[var(--ink)]">Reply rate trending up across reactivation sequences.</p>
                </motion.div>

                <motion.div
                  {...heroFloat}
                  transition={{ duration: 5.8, repeat: Number.POSITIVE_INFINITY, ease: easeInOut, delay: 1.1 }}
                  className="section-card absolute -right-3 bottom-6 hidden w-52 rounded-3xl p-4 lg:block"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-[var(--ink)]">Escalation</p>
                    <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--primary-strong)]">
                      Routed
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                    Enterprise pricing request moved to sales with conversation history attached.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="shell pt-8 md:pt-10">
        <motion.div
          {...fadeUp}
          className="grid gap-4 rounded-[28px] border border-[var(--line)] bg-white/80 p-5 md:grid-cols-4 md:p-7"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-3xl bg-[var(--surface-alt)] p-5">
              <p className="text-3xl font-semibold tracking-[-0.04em] text-[var(--ink)]">{stat.value}</p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      <section id="features" className="shell pt-18 md:pt-24">
        <motion.div {...fadeUp} className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary-strong)]">What teams unlock</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[var(--ink)] md:text-5xl">
            Automation that feels operational, not robotic.
          </h2>
          <p className="mt-5 text-base leading-8 text-[var(--muted)]">
            The page focuses on practical outcomes: faster replies, smarter routing, richer campaigns, and fewer manual
            handoffs between your GTM and support teams.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featureCards.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.article
                key={feature.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : index * 0.05 }}
                className="section-card rounded-[28px] p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--primary-strong)]">
                  <Icon />
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-[var(--ink)]">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{feature.body}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="workflow" className="shell pt-18 md:pt-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div {...fadeUp} className="section-card rounded-[30px] p-6 md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary-strong)]">Built for momentum</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[var(--ink)] md:text-4xl">
              From one-off replies to a scalable messaging engine.
            </h2>
            <p className="mt-5 text-base leading-8 text-[var(--muted)]">
              Use the same layer to qualify inbound demand, deflect repetitive support, reactivate silent users, and keep
              every team aligned around one conversation history.
            </p>

            <div className="mt-8 rounded-[28px] bg-[var(--ink)] p-5 text-white">
              <p className="text-sm font-semibold">Why this layout converts</p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-white/75">
                <li>Social proof appears before the final CTA to reinforce trust.</li>
                <li>Problem-to-solution copy stays specific instead of promising vague “AI magic”.</li>
                <li>Every section anchors to operational outcomes users can immediately picture.</li>
              </ul>
            </div>
          </motion.div>

          <div className="space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : index * 0.06 }}
                className="section-card rounded-[30px] p-6 md:flex md:items-start md:gap-6 md:p-7"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface-alt)] text-lg font-semibold text-[var(--primary-strong)]">
                  0{index + 1}
                </div>
                <div className="mt-5 md:mt-0">
                  <h3 className="text-xl font-semibold tracking-[-0.03em] text-[var(--ink)]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{step.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="proof" className="shell pt-18 md:pt-24">
        <motion.div
          {...fadeUp}
          className="rounded-[32px] border border-[var(--line)] bg-[linear-gradient(135deg,rgba(255,255,255,0.95),rgba(200,245,221,0.9))] p-6 md:p-8 lg:p-10"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary-strong)]">Trusted workflow stack</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[var(--ink)] md:text-5xl">
                Ready to plug into the systems your team already runs on.
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-7 text-[var(--muted)]">
              Positioning integration names as proof points keeps the page grounded in real operational adoption.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {integrations.map((integration) => (
              <div
                key={integration}
                className="rounded-2xl border border-white/70 bg-white/80 px-4 py-4 text-center text-sm font-semibold text-[var(--ink)]"
              >
                {integration}
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.blockquote
                key={testimonial.name}
                {...fadeUp}
                transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : index * 0.07 }}
                className="section-card rounded-[28px] p-6"
              >
                <p className="text-base leading-8 text-[var(--ink)]">&ldquo;{testimonial.quote}&rdquo;</p>
                <footer className="mt-6">
                  <p className="font-semibold text-[var(--ink)]">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{testimonial.role}</p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="faq" className="shell pt-18 md:pt-24">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <motion.div {...fadeUp}>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary-strong)]">FAQ</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[var(--ink)] md:text-5xl">
              The details buyers usually ask before booking a demo.
            </h2>
            <p className="mt-5 text-base leading-8 text-[var(--muted)]">
              These answers are intentionally broad until you provide product-specific constraints, pricing, or compliance
              details we should include.
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.details
                key={faq.question}
                {...fadeUp}
                transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : index * 0.05 }}
                className="section-card rounded-[24px] p-5 open:bg-white"
              >
                <summary className="cursor-pointer list-none text-lg font-semibold text-[var(--ink)]">
                  {faq.question}
                </summary>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)]">{faq.answer}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      <section id="cta" className="shell pt-18 md:pt-24">
        <motion.div
          {...fadeUp}
          className="rounded-[34px] bg-[var(--ink)] px-6 py-10 text-white md:px-10 md:py-12 lg:flex lg:items-center lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/60">Final CTA</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] md:text-5xl">
              Launch your WhatsApp automation layer before another lead slips through the cracks.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/72">
              This page is ready for product-specific proof, pricing, case studies, or screenshots whenever you want to
              tighten the messaging around your exact offer.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 lg:mt-0 lg:min-w-[250px]">
            <a
              href="mailto:hello@example.com"
              className="cursor-pointer rounded-full bg-[var(--accent)] px-6 py-3.5 text-center text-sm font-semibold text-[var(--ink)] transition-colors duration-200 hover:bg-white"
            >
              Request a strategy call
            </a>
            <a
              href="#top"
              className="cursor-pointer rounded-full border border-white/15 px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/8"
            >
              Back to top
            </a>
          </div>
        </motion.div>
      </section>

      <StickyFooter />
    </main>
  );
}

function FlowBubble({
  title,
  body,
  tone,
}: {
  title: string;
  body: string;
  tone: string;
}) {
  return (
    <div className={`rounded-2xl px-4 py-3 ${tone}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] opacity-65">{title}</p>
      <p className="mt-2 text-sm leading-6">{body}</p>
    </div>
  );
}

function MiniMetric({
  label,
  value,
  helper,
}: {
  label: string;
  value: string;
  helper: string;
}) {
  return (
    <div className="rounded-[24px] border border-[var(--line)] bg-white/85 p-4">
      <p className="text-sm text-[var(--muted)]">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-[var(--ink)]">{value}</p>
      <p className="mt-2 text-xs leading-6 text-[var(--muted)]">{helper}</p>
    </div>
  );
}

function iconProps() {
  return {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
}

function SignalIcon() {
  return (
    <svg {...iconProps()}>
      <path d="M4 18h4v2H4z" />
      <path d="M10 14h4v6h-4z" />
      <path d="M16 10h4v10h-4z" />
    </svg>
  );
}

function MegaphoneIcon() {
  return (
    <svg {...iconProps()}>
      <path d="M4 11v2a2 2 0 0 0 2 2h1l2 4h2l-1.4-4H10l6-3V8l-6-3H6a2 2 0 0 0-2 2v4Z" />
      <path d="M18 9a3 3 0 0 1 0 6" />
    </svg>
  );
}

function RouteIcon() {
  return (
    <svg {...iconProps()}>
      <path d="M5 5h5v5H5z" />
      <path d="M14 14h5v5h-5z" />
      <path d="M10 7h4a3 3 0 0 1 3 3v4" />
      <path d="m14 12 3 3 3-3" />
    </svg>
  );
}

function StackIcon() {
  return (
    <svg {...iconProps()}>
      <path d="m12 4 8 4-8 4-8-4 8-4Z" />
      <path d="m4 12 8 4 8-4" />
      <path d="m4 16 8 4 8-4" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg {...iconProps()}>
      <path d="M4 19h16" />
      <path d="m6 15 4-4 3 3 5-6" />
      <path d="m18 8 0 4h-4" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg {...iconProps()}>
      <path d="M12 3 5 6v6c0 4.2 2.8 8.1 7 9 4.2-.9 7-4.8 7-9V6l-7-3Z" />
      <path d="m9.5 12 1.8 1.8 3.2-3.6" />
    </svg>
  );
}
