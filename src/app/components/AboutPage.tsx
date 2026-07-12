import { ArrowLeft, Sparkles, Code2, Rocket, Compass, Linkedin } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Reveal } from "./motion-helpers";
import founderPhoto from "../../imports/WhatsApp_Image_2026-07-07_at_6.10.35_PM.jpeg";

const LINKEDIN_URL = "https://www.linkedin.com/in/adebayo-adeyemi-pgd-42571b233/";
const FORMS_URL = "https://forms.gle/pi5vQJp4fv1eMcz76";
const CALENDLY_URL = "https://calendly.com/designpope/product-strategy-consultation";

const pillars = [
  {
    icon: Compass,
    title: "1-on-1 Masterclass",
    body: "A personalized Product Design Masterclass that guides you from research to launch.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Workflows",
    body: "Design faster and smarter using modern AI tools built into every step of your process.",
  },
  {
    icon: Code2,
    title: "Vibe Coding",
    body: "Turn designs into working products with hands-on, industry-standard build workflows.",
  },
  {
    icon: Rocket,
    title: "Launch-Ready MVPs",
    body: "Ship real products, build a standout portfolio, and gain the confidence to keep going.",
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;
const cardBg = "bg-[#161616] border-[#2b2b2b]";
const muted = "text-[#c2c2c2]";

export function AboutPage() {
  return (
    <div className="min-h-screen w-full bg-[#0d0d12] text-white">
      {/* Header */}
      <header className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-6 sm:px-10">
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
      <section className="mx-auto max-w-[900px] px-5 pt-10 pb-16 text-center sm:px-8 sm:pt-16">
        <Reveal>
          <span className="inline-block rounded-full bg-[#572a69] px-4 py-1.5 font-['Inter:Medium',sans-serif] text-white" style={{ fontSize: "14px" }}>
            About Us
          </span>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-6 font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(2rem, 6vw, 3.5rem)", lineHeight: 1.1 }}>
            Quantum Nest Academy
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className={`mx-auto mt-6 max-w-[700px] font-['Satoshi:Regular',sans-serif] ${muted}`} style={{ fontSize: "clamp(1rem, 2.5vw, 1.25rem)", lineHeight: 1.6 }}>
            Quantum Nest Academy exists to help aspiring Product Designers and startup founders move beyond tutorials and
            ideas into building real products.
          </p>
        </Reveal>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-[820px] px-5 pb-16 sm:px-8">
        <Reveal>
          <div className={`rounded-[28px] border p-7 sm:p-10 ${cardBg}`}>
            <p className={`font-['Satoshi:Regular',sans-serif] ${muted}`} style={{ fontSize: "clamp(1rem, 2.2vw, 1.2rem)", lineHeight: 1.7 }}>
              Through our personalized 1-on-1 Product Design Masterclass and Expert Product Design Consultation, we teach you
              how to research, design, prototype, build, and launch digital products using modern AI tools, Vibe Coding, and
              industry-standard workflows.
            </p>
            <p className={`mt-6 font-['Satoshi:Regular',sans-serif] ${muted}`} style={{ fontSize: "clamp(1rem, 2.2vw, 1.2rem)", lineHeight: 1.7 }}>
              Whether your goal is to start a career in Product Design or bring your startup idea to life, we’re here to help
              you design with confidence, build with purpose, and launch products that make an impact.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-8">
        <Reveal>
          <h2 className="mb-8 text-center font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(1.5rem, 4vw, 2.25rem)" }}>
            How we help you build
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -8, boxShadow: "0 18px 40px rgba(87,42,105,0.45)", borderColor: "#572a69" }}
                transition={{ duration: 0.3, ease: EASE }}
                className={`group h-full rounded-[22px] border p-6 ${cardBg}`}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#e18141] text-white transition-transform duration-300 group-hover:rotate-6">
                  <Icon size={24} />
                </div>
                <h3 className="mb-2 font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "1.25rem" }}>
                  {title}
                </h3>
                <p className={`font-['Inter:Regular',sans-serif] ${muted}`} style={{ fontSize: "0.95rem", lineHeight: 1.6 }}>
                  {body}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Founder */}
      <section className="mx-auto max-w-[1000px] px-5 pb-16 sm:px-8">
        <Reveal>
          <h2 className="mb-8 text-center font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(1.5rem, 4vw, 2.25rem)" }}>
            Meet the Founder
          </h2>
        </Reveal>
        <Reveal>
          <motion.div
            whileHover={{ boxShadow: "0 18px 50px rgba(87,42,105,0.4)", borderColor: "#572a69" }}
            transition={{ duration: 0.3, ease: EASE }}
            className={`flex flex-col items-center gap-8 rounded-[28px] border p-6 sm:p-10 md:flex-row md:items-center ${cardBg}`}
          >
            <div className="w-full max-w-[280px] shrink-0 overflow-hidden rounded-[24px]">
              <motion.div whileHover={{ scale: 1.04 }} transition={{ duration: 0.4, ease: EASE }}>
                <ImageWithFallback
                  src={founderPhoto}
                  alt="Adebayo Adeyemi, Founder"
                  className="aspect-square w-full rounded-[24px] object-cover"
                />
              </motion.div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)" }}>
                Adebayo Adeyemi
              </h3>
              <p className="mt-2 font-['Satoshi:Medium',sans-serif] text-[#e18141]" style={{ fontSize: "1.125rem" }}>
                Senior Product Designer &amp; Founder of Wetindeytech, Finishi
              </p>
              <p className={`mt-4 font-['Satoshi:Regular',sans-serif] ${muted}`} style={{ fontSize: "1.0625rem", lineHeight: 1.7 }}>
                Adebayo mentors aspiring designers and founders through personalized 1-on-1 sessions, helping them design,
                build, and launch products that make an impact.
              </p>
              <motion.a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Adebayo Adeyemi on LinkedIn"
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="mt-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0A66C2] text-white"
              >
                <Linkedin size={22} />
              </motion.a>
            </div>
          </motion.div>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1000px] px-5 pb-20 sm:px-8">
        <Reveal>
          <div className="rounded-[32px] bg-gradient-to-r from-[#6119b4] to-[#572a69] p-8 text-center sm:p-14">
            <h2 className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(1.5rem, 4vw, 2.25rem)" }}>
              Design to MVP with 1-on-1 Mentorship or Expert Consultation
            </h2>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <motion.a
                href={FORMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, boxShadow: "0 10px 34px rgba(225,129,65,0.5)" }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="w-full rounded-[30px] bg-[#e18141] px-8 py-4 font-['Satoshi:Medium',sans-serif] text-white no-underline sm:w-auto"
                style={{ fontSize: "1.25rem" }}
              >
                Register
              </motion.a>
              <motion.a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, boxShadow: "0 10px 34px rgba(0,0,0,0.5)" }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="w-full rounded-[30px] bg-[#292929] px-8 py-4 font-['Satoshi:Medium',sans-serif] text-white no-underline sm:w-auto"
                style={{ fontSize: "1.25rem" }}
              >
                Book a Design Consultation
              </motion.a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
