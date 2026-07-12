import { useState } from "react";
import { ArrowLeft, Check, Star, Crown, Clock } from "lucide-react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Reveal } from "./motion-helpers";

const FORMS_URL = "https://forms.gle/pi5vQJp4fv1eMcz76";
const CALENDLY_URL = "https://calendly.com/designpope/product-strategy-consultation";
const EASE = [0.16, 1, 0.3, 1] as const;

const plans = [
  {
    name: "Starter Masterclass",
    price: "₦100,000",
    tagline: "Perfect for beginners who want to build a strong foundation.",
    duration: "1 Month",
    cta: "Register Now",
    includesLabel: "Includes",
    features: [
      "Weekly 1-on-1 mentorship",
      "Product Design Fundamentals",
      "Figma Essentials",
      "UX Research Basics",
      "AI Design Tools",
      "Hands-on Assignments",
      "Community Access",
      "Certificate of Completion",
    ],
    badge: null as null | { icon: typeof Star; label: string },
    featured: false,
  },
  {
    name: "Professional Masterclass",
    price: "₦150,000",
    tagline: "Designed for aspiring designers ready to build real-world projects.",
    duration: "2 Months",
    cta: "Choose Professional",
    includesLabel: "Everything in Starter plus:",
    features: [
      "Advanced UI/UX Design",
      "Design Systems",
      "Interactive Prototyping",
      "AI Workflows",
      "Vibe Coding Introduction",
      "Portfolio Case Study",
      "Weekly Project Reviews",
      "Priority Mentor Support",
    ],
    badge: { icon: Star, label: "Most Popular" },
    featured: true,
  },
  {
    name: "Complete Masterclass",
    price: "₦300,000",
    tagline: "Become a confident Product Designer and build your MVP from idea to launch.",
    duration: "3 Months",
    cta: "Enroll Now",
    includesLabel: "Everything in Professional plus:",
    features: [
      "Full Design-to-MVP Framework",
      "Product Strategy",
      "Startup Design Process",
      "Advanced Vibe Coding",
      "Personal Branding",
      "LinkedIn & Portfolio Optimization",
      "Mock Interviews",
      "Lifetime Community Access",
      "Founder Office Hours",
      "Graduation Certificate",
    ],
    badge: { icon: Crown, label: "Best Value" },
    featured: false,
  },
];

const faqs = [
  {
    q: "Can I pay in installments?",
    a: "Yes. Flexible payment options are available for eligible students.",
  },
  {
    q: "Is this beginner-friendly?",
    a: "Absolutely. No previous Product Design experience is required.",
  },
  {
    q: "Will I build a real project?",
    a: "Yes. Every student completes real projects, while the 3-month program includes building and launching an MVP.",
  },
];

function PlanCard({ plan, index }: { plan: (typeof plans)[number]; index: number }) {
  const Badge = plan.badge?.icon;
  return (
    <Reveal delay={index * 0.1} className="h-full">
      <motion.div
        whileHover={{ y: -10, boxShadow: "0 30px 70px rgba(87,42,105,0.55)" }}
        transition={{ duration: 0.3, ease: EASE }}
        className={`relative flex h-full flex-col rounded-[28px] border p-7 backdrop-blur-xl sm:p-8 ${
          plan.featured
            ? "border-[#e18141] bg-gradient-to-b from-[#572a69]/70 to-[#2b1533]/70 shadow-[0_0_50px_rgba(97,25,180,0.4)]"
            : "border-white/12 bg-white/[0.04]"
        }`}
      >
        {plan.badge && Badge && (
          <span
            className={`absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full px-4 py-1.5 font-['Inter:Medium',sans-serif] text-white ${
              plan.featured ? "bg-[#e18141]" : "bg-[#6119b4]"
            }`}
            style={{ fontSize: "13px" }}
          >
            <Badge size={14} /> {plan.badge.label}
          </span>
        )}

        <h3 className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "1.5rem" }}>
          {plan.name}
        </h3>

        <div className="mt-4 flex items-end gap-2">
          <span className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(2.25rem, 5vw, 3rem)", lineHeight: 1 }}>
            {plan.price}
          </span>
        </div>

        <p className="mt-4 font-['Satoshi:Regular',sans-serif] text-[#c2c2c2]" style={{ fontSize: "1rem", lineHeight: 1.6 }}>
          {plan.tagline}
        </p>

        <div className="mt-5 inline-flex w-max items-center gap-2 rounded-full bg-white/8 px-4 py-2 text-white">
          <Clock size={16} className="text-[#e18141]" />
          <span className="font-['Inter:Medium',sans-serif]" style={{ fontSize: "0.9rem" }}>
            Duration · {plan.duration}
          </span>
        </div>

        <p className="mt-6 font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "0.95rem" }}>
          {plan.includesLabel}
        </p>
        <ul className="mt-4 flex flex-1 flex-col gap-3">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-3">
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  plan.featured ? "bg-[#e18141]" : "bg-[#572a69]"
                } text-white`}
              >
                <Check size={13} />
              </span>
              <span className="font-['Inter:Regular',sans-serif] text-[#e3e3e3]" style={{ fontSize: "0.95rem", lineHeight: 1.5 }}>
                {f}
              </span>
            </li>
          ))}
        </ul>

        <motion.a
          href={FORMS_URL}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.03, boxShadow: "0 12px 34px rgba(225,129,65,0.5)" }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.25, ease: EASE }}
          className={`mt-8 rounded-[30px] px-6 py-4 text-center font-['Satoshi:Medium',sans-serif] text-white no-underline ${
            plan.featured ? "bg-[#e18141]" : "bg-[#6119b4]"
          }`}
          style={{ fontSize: "1.0625rem" }}
        >
          {plan.cta}
        </motion.a>
      </motion.div>
    </Reveal>
  );
}

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-white/12 bg-white/[0.04]">
      <button onClick={onToggle} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
        <span className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(1.05rem, 2.2vw, 1.25rem)" }}>
          {q}
        </span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.3, ease: EASE }} className="shrink-0 text-[#e18141]">
          <span className="block text-2xl leading-none">+</span>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <p className="px-6 pb-5 font-['Inter:Regular',sans-serif] text-[#c2c2c2]" style={{ fontSize: "1rem", lineHeight: 1.6 }}>
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MasterclassPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#0d0d12] text-white">
      {/* ambient gradient */}
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[#572a69]/40 blur-[140px]" />
        <div className="absolute -right-40 top-1/3 h-[420px] w-[420px] rounded-full bg-[#6119b4]/25 blur-[140px]" />
        <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#e18141]/12 blur-[140px]" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 sm:px-10">
          <Link to="/" className="group flex items-center gap-2 no-underline">
            <span className="inline-flex items-center gap-2 text-white">
              <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
              <span className="font-['Satoshi:Bold',sans-serif]">Quantum Nest Academy</span>
            </span>
          </Link>
          <motion.a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="hidden rounded-full bg-[#292929] px-6 py-2.5 font-['Satoshi:Medium',sans-serif] text-white no-underline sm:inline-block"
          >
            Book a Free Consultation
          </motion.a>
        </header>

        {/* Hero */}
        <section className="mx-auto max-w-[900px] px-6 pt-8 pb-14 text-center sm:pt-14">
          <Reveal>
            <span className="inline-block rounded-full bg-[#572a69] px-4 py-1.5 font-['Inter:Medium',sans-serif] text-white" style={{ fontSize: "14px" }}>
              Choose Your Plan
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(2.25rem, 6vw, 4rem)", lineHeight: 1.08 }}>
              Choose Your 1-on-1 Product Design Masterclass
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-[720px] font-['Satoshi:Regular',sans-serif] text-[#c2c2c2]" style={{ fontSize: "clamp(1rem, 2.4vw, 1.25rem)", lineHeight: 1.6 }}>
              Select the learning experience that best matches your goals. Every program includes personalized 1-on-1
              mentorship, hands-on projects, AI-powered workflows, Vibe Coding, and direct guidance from an experienced
              product designer.
            </p>
          </Reveal>
        </section>

        {/* Pricing cards */}
        <section className="mx-auto max-w-[1280px] px-6 pb-20 sm:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
            {plans.map((plan, i) => (
              <PlanCard key={plan.name} plan={plan} index={i} />
            ))}
          </div>
        </section>

        {/* FAQ preview */}
        <section className="mx-auto max-w-[820px] px-6 pb-20 sm:px-10">
          <Reveal>
            <h2 className="mb-8 text-center font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
              Frequently asked questions
            </h2>
          </Reveal>
          <div className="flex flex-col gap-4">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.06}>
                <FaqItem q={f.q} a={f.a} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? null : i)} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mx-auto max-w-[1000px] px-6 pb-24 sm:px-10">
          <Reveal>
            <div className="rounded-[32px] bg-gradient-to-r from-[#6119b4] to-[#572a69] p-8 text-center sm:p-14">
              <h2 className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", lineHeight: 1.15 }}>
                Ready to Start Your Product Design Journey?
              </h2>
              <p className="mx-auto mt-4 max-w-[620px] font-['Satoshi:Regular',sans-serif] text-white/85" style={{ fontSize: "1.0625rem", lineHeight: 1.6 }}>
                Choose your preferred masterclass and begin building real digital products with personalized 1-on-1
                mentorship.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <motion.a
                  href={FORMS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03, boxShadow: "0 12px 34px rgba(225,129,65,0.55)" }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="w-full rounded-[30px] bg-[#e18141] px-8 py-4 text-center font-['Satoshi:Medium',sans-serif] text-white no-underline sm:w-auto"
                  style={{ fontSize: "1.125rem" }}
                >
                  Register &amp; Continue
                </motion.a>
                <motion.a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="w-full rounded-[30px] bg-black/25 px-8 py-4 text-center font-['Satoshi:Medium',sans-serif] text-white no-underline sm:w-auto"
                  style={{ fontSize: "1.125rem" }}
                >
                  Book a Free Consultation
                </motion.a>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
