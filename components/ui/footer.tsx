"use client";

import { type LucideIcon, ArrowUp, ArrowUpRight, CircleHelp, Mail } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

type FooterLink = {
  label: string;
  href: string;
};

type FooterSection = {
  title: string;
  links: FooterLink[];
};

type FooterSocial = {
  href: string;
  label: string;
  icon: LucideIcon;
};

type StickyFooterProps = {
  sections?: FooterSection[];
  social?: FooterSocial[];
  title?: string;
  subtitle?: string;
  copyright?: string;
};

const defaultSections: FooterSection[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "#top" },
      { label: "Features", href: "#features" },
      { label: "Workflow", href: "#workflow" },
      { label: "Results", href: "#proof" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Lead Routing", href: "#features" },
      { label: "Broadcast Campaigns", href: "#features" },
      { label: "Team Handoffs", href: "#workflow" },
      { label: "Live Analytics", href: "#proof" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Strategy Call", href: "#cta" },
      { label: "Integrations", href: "#proof" },
      { label: "Back to Top", href: "#top" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Book a Demo", href: "#cta" },
      { label: "Email Team", href: "mailto:hello@example.com" },
      { label: "Sales Workflow", href: "#workflow" },
      { label: "Support Automation", href: "#features" },
    ],
  },
];

const defaultSocial: FooterSocial[] = [
  { href: "mailto:hello@example.com", label: "Email team", icon: Mail },
  { href: "#proof", label: "See results", icon: ArrowUpRight },
  { href: "#top", label: "Back to top", icon: ArrowUp },
  { href: "#faq", label: "Read FAQ", icon: CircleHelp },
];

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -18 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const linkVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const socialVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 220,
      damping: 16,
    },
  },
};

function NavSection({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) {
  return (
    <motion.div variants={itemVariants} className="flex flex-col gap-3">
      <h3 className="border-b border-white/12 pb-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/58">
        {title}
      </h3>

      {links.map((link) => (
        <motion.a
          key={`${title}-${link.label}`}
          variants={linkVariants}
          href={link.href}
          whileHover={{
            x: 6,
            transition: { type: "spring", stiffness: 280, damping: 22 },
          }}
          className="group relative w-fit text-sm text-white/72 transition-colors duration-200 hover:text-white"
        >
          <span className="relative">
            {link.label}
            <motion.span
              className="absolute bottom-[-3px] left-0 h-px bg-[var(--accent)]"
              initial={{ width: 0 }}
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.22 }}
            />
          </span>
        </motion.a>
      ))}
    </motion.div>
  );
}

function SocialLink({
  href,
  label,
  icon: Icon,
}: FooterSocial) {
  return (
    <motion.a
      variants={socialVariants}
      href={href}
      whileHover={{
        scale: 1.08,
        rotate: 6,
        transition: { type: "spring", stiffness: 260, damping: 16 },
      }}
      whileTap={{ scale: 0.94 }}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/8 text-white/72 transition-colors duration-200 hover:border-[var(--accent)]/45 hover:bg-[var(--accent)] hover:text-[var(--ink)]"
      aria-label={label}
      title={label}
    >
      <Icon className="h-[18px] w-[18px]" strokeWidth={2.1} />
    </motion.a>
  );
}

export default function StickyFooter({
  sections = defaultSections,
  social = defaultSocial,
  title = "WhatsApp Automation",
  subtitle = "Sales, support, and lifecycle workflows that keep conversations fast, personal, and measurable.",
  copyright = "(c) 2026 WhatsApp Automation. Built for responsive growth teams.",
}: StickyFooterProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="px-4 pb-6 pt-10 md:px-6 md:pt-14">
      <motion.footer
        id="contact"
        initial={prefersReducedMotion ? false : "hidden"}
        whileInView={prefersReducedMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.15 }}
        variants={containerVariants}
        className="relative mx-auto flex w-full max-w-[1240px] flex-col justify-between overflow-hidden rounded-[32px] border border-[var(--line)] bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.18),transparent_28%),radial-gradient(circle_at_top_right,rgba(18,140,126,0.2),transparent_34%),linear-gradient(180deg,#103b34_0%,#0d2f2a_58%,#0a2320_100%)] px-5 py-8 text-white shadow-[0_28px_80px_rgba(11,111,99,0.18)] md:px-10 md:py-12 lg:px-14"
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_28%,rgba(255,255,255,0.03)_100%)]" />

        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  scale: [1, 1.08, 1],
                  opacity: [0.22, 0.42, 0.22],
                }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: 4.6,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }
          }
          className="absolute right-[-72px] top-[-72px] h-64 w-64 rounded-full bg-[var(--accent)]/20 blur-3xl md:h-96 md:w-96"
        />

        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  scale: [1, 1.12, 1],
                  opacity: [0.12, 0.3, 0.12],
                }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: 5.3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 0.8,
                }
          }
          className="absolute bottom-[-88px] left-[-88px] h-64 w-64 rounded-full bg-[var(--primary)]/30 blur-3xl md:h-96 md:w-96"
        />

        <div className="relative z-10 flex flex-1 flex-col justify-between">
          <motion.div variants={containerVariants} className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-10 lg:gap-14">
            {sections.map((section) => (
              <NavSection key={section.title} title={section.title} links={section.links} />
            ))}
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col gap-8 border-t border-white/12 pt-8 md:mt-12 md:flex-row md:items-end md:justify-between"
          >
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]/80">
                Conversation-first growth stack
              </p>
              <h2 className="mt-4 text-[15vw] font-semibold leading-[0.82] tracking-[-0.06em] text-white sm:text-[12vw] md:text-[9vw] lg:text-[6vw]">
                {title}
              </h2>

              <div className="mt-5 flex items-center gap-4">
                <motion.div
                  className="h-px w-14 bg-[linear-gradient(90deg,var(--accent),rgba(255,255,255,0.12))] md:w-20"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          scaleX: [1, 1.18, 1],
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : {
                          duration: 2,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "easeInOut",
                        }
                  }
                />
                <p className="max-w-xl text-sm leading-7 text-white/68 md:text-base">{subtitle}</p>
              </div>
            </div>

            <div className="md:text-right">
              <p className="max-w-sm text-sm leading-7 text-white/60 md:ml-auto">{copyright}</p>
              <motion.div
                variants={containerVariants}
                initial={prefersReducedMotion ? false : "hidden"}
                whileInView={prefersReducedMotion ? undefined : "visible"}
                viewport={{ once: true, amount: 0.4 }}
                className="mt-5 flex gap-3 md:justify-end"
              >
                {social.map((item) => (
                  <SocialLink key={item.label} {...item} />
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.footer>
    </section>
  );
}
