import { ArrowLeft, Check, Clock, CalendarDays, Timer, Wrench, Rocket } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { Reveal } from "./motion-helpers";

const FORMS_URL = "https://forms.gle/pi5vQJp4fv1eMcz76";
const CALENDLY_URL = "https://calendly.com/designpope/product-strategy-consultation";
const EASE = [0.16, 1, 0.3, 1] as const;

const cardBg = "bg-[#161616] border-[#2b2b2b]";
const muted = "text-[#c2c2c2]";

const glance = [
  { icon: CalendarDays, label: "Duration", value: "12 Weeks (3 Months)" },
  { icon: Clock, label: "Classes / Week", value: "3 Sessions" },
  { icon: Timer, label: "Total Hours", value: "72 Hours" },
  { icon: Wrench, label: "Tools", value: "Figma, VS Code, GitHub, Vercel" },
  { icon: Rocket, label: "Outcome", value: "Live MVP + Portfolio Piece" },
];

const learn = [
  "Product Design & Thinking",
  "UI/UX Design in Figma",
  "Frontend Development (HTML, CSS, React)",
  "JavaScript & Modern Web Development",
  "Backend Basics & Databases",
  "Deployment & Launch Strategies",
  "AI-Powered Development Workflows",
  "Product Pitching & Presentation",
];

const roadmap = [
  {
    month: "Month 1: Foundation",
    weeks: "Weeks 1–4",
    body: "Learn product thinking and design professional UX/UI in Figma.",
  },
  {
    month: "Month 2: Building",
    weeks: "Weeks 5–8",
    body: "Convert designs to code with HTML, CSS, JavaScript, and React.",
  },
  {
    month: "Month 3: Launch",
    weeks: "Weeks 9–12",
    body: "Add backend functionality, deploy live, and present your MVP.",
  },
];

const perfectFor = [
  "Complete beginners with startup ideas",
  "Designers wanting to learn development",
  "Entrepreneurs building their first product",
  "Career-changers entering tech",
];

export function CurriculumPage() {
  return (
    <div className="min-h-screen w-full bg-[#0d0d12] text-white">
      {/* Header */}
      <header className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 sm:px-10">
        <Link to="/" className="group flex items-center gap-2 no-underline">
          <span className="inline-flex items-center gap-2 text-white">
            <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
            <span className="font-['Satoshi:Bold',sans-serif]">Quantum Nest Academy</span>
          </span>
        </Link>
        <motion.a
          href={FORMS_URL}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.03, boxShadow: "0 8px 30px rgba(225,129,65,0.45)" }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.25, ease: EASE }}
          className="rounded-full bg-[#e18141] px-6 py-2.5 font-['Satoshi:Medium',sans-serif] text-white no-underline"
        >
          Register
        </motion.a>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-[1000px] px-6 pt-8 pb-14 text-center sm:px-8 sm:pt-14">
        <Reveal>
          <span className="inline-block rounded-full bg-[#572a69] px-4 py-1.5 font-['Inter:Medium',sans-serif] text-white" style={{ fontSize: "14px" }}>
            Curriculum · Design to MVP — 3 Month Intensive
          </span>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-6 font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)", lineHeight: 1.05 }}>
            Design to MVP in 12 Weeks
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className={`mx-auto mt-6 max-w-[760px] font-['Satoshi:Regular',sans-serif] ${muted}`} style={{ fontSize: "clamp(1rem, 2.5vw, 1.25rem)", lineHeight: 1.6 }}>
            Transform your startup idea into a live product in just 12 weeks. This intensive bootcamp teaches you everything
            from product design thinking to full-stack development — with AI tools and real-world best practices.
          </p>
        </Reveal>
      </section>

      {/* At a Glance */}
      <section className="mx-auto max-w-[1200px] px-6 pb-16 sm:px-8">
        <Reveal>
          <h2 className="mb-8 font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(1.5rem, 4vw, 2.25rem)" }}>
            At a Glance
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {glance.map(({ icon: Icon, label, value }, i) => (
            <Reveal key={label} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6, borderColor: "#572a69", boxShadow: "0 16px 40px rgba(87,42,105,0.4)" }}
                transition={{ duration: 0.3, ease: EASE }}
                className={`flex h-full items-start gap-4 rounded-[20px] border p-5 ${cardBg}`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e18141] text-white">
                  <Icon size={22} />
                </div>
                <div>
                  <p className={`font-['Inter:Medium',sans-serif] ${muted}`} style={{ fontSize: "0.9rem" }}>
                    {label}
                  </p>
                  <p className="mt-1 font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "1.125rem" }}>
                    {value}
                  </p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="mx-auto max-w-[1200px] px-6 pb-16 sm:px-8">
        <Reveal>
          <h2 className="mb-8 font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(1.5rem, 4vw, 2.25rem)" }}>
            What You’ll Learn
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {learn.map((item, i) => (
            <Reveal key={item} delay={i * 0.05}>
              <div className={`flex items-center gap-3 rounded-[16px] border p-4 ${cardBg}`}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#572a69] text-white">
                  <Check size={16} />
                </span>
                <span className="font-['Satoshi:Medium',sans-serif]" style={{ fontSize: "1.0625rem" }}>
                  {item}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Roadmap */}
      <section className="mx-auto max-w-[1200px] px-6 pb-16 sm:px-8">
        <Reveal>
          <h2 className="mb-8 font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(1.5rem, 4vw, 2.25rem)" }}>
            3-Month Roadmap
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {roadmap.map(({ month, weeks, body }, i) => (
            <Reveal key={month} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8, borderColor: "#572a69", boxShadow: "0 18px 44px rgba(87,42,105,0.45)" }}
                transition={{ duration: 0.3, ease: EASE }}
                className={`h-full rounded-[22px] border p-6 ${cardBg}`}
              >
                <span className="font-['Inter:Medium',sans-serif] text-[#e18141]" style={{ fontSize: "0.9rem" }}>
                  {weeks}
                </span>
                <h3 className="mt-2 font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "1.375rem" }}>
                  {month}
                </h3>
                <p className={`mt-3 font-['Inter:Regular',sans-serif] ${muted}`} style={{ fontSize: "1rem", lineHeight: 1.6 }}>
                  {body}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Pricing + Perfect For */}
      <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 px-6 pb-16 sm:px-8 lg:grid-cols-2">
        {/* Pricing */}
        <Reveal>
          <motion.div
            whileHover={{ boxShadow: "0 22px 60px rgba(97,25,180,0.5)" }}
            transition={{ duration: 0.3, ease: EASE }}
            className="flex h-full flex-col rounded-[28px] bg-gradient-to-br from-[#6119b4] to-[#572a69] p-8 sm:p-10"
          >
            <span className="inline-block w-max rounded-full bg-white/15 px-4 py-1.5 font-['Inter:Medium',sans-serif] text-white" style={{ fontSize: "13px" }}>
              12-Week Class
            </span>
            <div className="mt-6 flex items-end gap-2">
              <span className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(2.5rem, 7vw, 3.75rem)", lineHeight: 1 }}>
                ₦300,000
              </span>
              <span className="mb-2 font-['Inter:Regular',sans-serif] text-white/80" style={{ fontSize: "1rem" }}>
                / full program
              </span>
            </div>
            <p className="mt-4 font-['Satoshi:Regular',sans-serif] text-white/85" style={{ fontSize: "1.0625rem", lineHeight: 1.6 }}>
              Everything you need to go from idea to a live MVP — live 1-on-1 mentorship, weekly reviews, portfolio coaching,
              AI-powered workflows, and lifetime access to resources.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <motion.a
                href={FORMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, boxShadow: "0 10px 34px rgba(225,129,65,0.55)" }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="rounded-[30px] bg-[#e18141] px-8 py-4 text-center font-['Satoshi:Medium',sans-serif] text-white no-underline"
                style={{ fontSize: "1.125rem" }}
              >
                Register for the 12-Week Class
              </motion.a>
              <motion.a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="rounded-[30px] bg-black/25 px-8 py-4 text-center font-['Satoshi:Medium',sans-serif] text-white no-underline"
                style={{ fontSize: "1.125rem" }}
              >
                Book a Design Consultation
              </motion.a>
            </div>
          </motion.div>
        </Reveal>

        {/* Perfect For */}
        <Reveal delay={0.1}>
          <div className={`flex h-full flex-col rounded-[28px] border p-8 sm:p-10 ${cardBg}`}>
            <h2 className="font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)" }}>
              Perfect For
            </h2>
            <div className="mt-6 flex flex-col gap-4">
              {perfectFor.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e18141] text-white">
                    <Check size={16} />
                  </span>
                  <span className={`font-['Satoshi:Regular',sans-serif] ${muted}`} style={{ fontSize: "1.0625rem" }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
