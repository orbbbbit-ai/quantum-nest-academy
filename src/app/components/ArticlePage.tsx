import { Link } from "react-router";
import { motion } from "motion/react";
import { Clock, Calendar, Tag, ArrowRight, ArrowLeft, Linkedin, Twitter, Link as LinkIcon, Check } from "lucide-react";
import { Navbar } from "./home/Navbar";
import { Footer } from "./home/Footer";
import { Reveal } from "./motion-helpers";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { CALENDLY_URL, EASE } from "./home/constants";
import founderPhoto from "../../imports/WhatsApp_Image_2026-07-07_at_6.10.35_PM.jpeg";

const article = {
  title: "How to Design and Launch Your First MVP in 30 Days",
  category: "Product Design",
  date: "July 8, 2026",
  readTime: "5 min read",
  hero:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400",
  toc: [
    { id: "intro", label: "Introduction" },
    { id: "validate", label: "1. Validate the idea" },
    { id: "scope", label: "2. Scope the MVP" },
    { id: "design", label: "3. Design & prototype" },
    { id: "build", label: "4. Build with Vibe Coding" },
    { id: "launch", label: "5. Launch & learn" },
  ],
};

const keyTakeaways = [
  "Start with a real problem and validate before you design.",
  "Ruthlessly cut scope to the single core value your MVP delivers.",
  "Prototype in Figma, then build fast with AI-assisted Vibe Coding.",
  "Launch early, gather feedback, and iterate weekly.",
];

const related = [
  { title: "Product Design Roadmap for Beginners", category: "Product Design" },
  { title: "Building MVPs Without Writing Much Code", category: "AI & Vibe Coding" },
  { title: "How Founders Can Validate Startup Ideas", category: "Startups" },
];

const shareButtons = [
  { icon: Twitter, label: "Share on X" },
  { icon: Linkedin, label: "Share on LinkedIn" },
  { icon: LinkIcon, label: "Copy link" },
];

function Section({ id, heading, children }: { id: string; heading: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(1.4rem, 3vw, 1.9rem)" }}>
        {heading}
      </h2>
      <div className="mt-4 flex flex-col gap-4 font-['Inter:Regular',sans-serif] text-[#cfcfcf]" style={{ fontSize: "1.0625rem", lineHeight: 1.75 }}>
        {children}
      </div>
    </section>
  );
}

export function ArticlePage() {
  return (
    <div className="w-full overflow-x-hidden bg-[#0d0d12] text-white">
      <Navbar />

      <main className="pt-28 sm:pt-32">
        {/* Header */}
        <div className="mx-auto max-w-[820px] px-6">
          <Link to="/blog" className="group inline-flex items-center gap-2 text-[#c2c2c2] no-underline transition-colors hover:text-white">
            <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
            <span className="font-['Inter:Medium',sans-serif]" style={{ fontSize: "0.95rem" }}>
              Back to Blog
            </span>
          </Link>

          <Reveal>
            <span className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#572a69] px-3 py-1 font-['Inter:Medium',sans-serif] text-white" style={{ fontSize: "13px" }}>
              <Tag size={13} /> {article.category}
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(2rem, 5.5vw, 3.25rem)", lineHeight: 1.12 }}>
              {article.title}
            </h1>
          </Reveal>

          {/* Author + meta */}
          <Reveal delay={0.12}>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-3">
                <ImageWithFallback src={founderPhoto} alt="Adebayo Adeyemi" className="h-11 w-11 rounded-full border-2 border-[#e18141] object-cover" />
                <span className="font-['Satoshi:Medium',sans-serif] text-white" style={{ fontSize: "1rem" }}>
                  Adebayo Adeyemi
                </span>
              </div>
              <span className="flex items-center gap-2 font-['Inter:Regular',sans-serif] text-[#9a9a9a]" style={{ fontSize: "0.9rem" }}>
                <Calendar size={15} /> {article.date}
              </span>
              <span className="flex items-center gap-2 font-['Inter:Regular',sans-serif] text-[#9a9a9a]" style={{ fontSize: "0.9rem" }}>
                <Clock size={15} /> {article.readTime}
              </span>
            </div>
          </Reveal>
        </div>

        {/* Hero image */}
        <div className="mx-auto mt-10 max-w-[1000px] px-6">
          <Reveal>
            <ImageWithFallback src={article.hero} alt={article.title} className="aspect-[16/9] w-full rounded-[24px] border border-white/10 object-cover" />
          </Reveal>
        </div>

        {/* Body + TOC */}
        <div className="mx-auto mt-14 grid max-w-[1100px] gap-12 px-6 lg:grid-cols-[240px_1fr]">
          {/* TOC */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-[20px] border border-white/12 bg-white/[0.03] p-6 backdrop-blur-xl">
              <p className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "0.95rem" }}>
                Table of Contents
              </p>
              <nav className="mt-4 flex flex-col gap-2.5">
                {article.toc.map((t) => (
                  <a key={t.id} href={`#${t.id}`} className="font-['Inter:Regular',sans-serif] text-[#b9b9b9] no-underline transition-colors hover:text-[#e18141]" style={{ fontSize: "0.9rem" }}>
                    {t.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Article body */}
          <article className="flex flex-col gap-10">
            <Section id="intro" heading="Introduction">
              <p>
                Building your first MVP can feel overwhelming — but it doesn't have to take months. With a focused
                process, clear scope, and modern AI-assisted tools, you can go from idea to a launched product in about
                30 days. Here's the exact framework we teach inside the Quantum Nest masterclass.
              </p>
            </Section>
            <Section id="validate" heading="1. Validate the idea">
              <p>
                Before designing a single screen, confirm that a real problem exists. Talk to 5–10 potential users, look
                for a recurring pain point, and write a one-sentence problem statement you can defend.
              </p>
            </Section>
            <Section id="scope" heading="2. Scope the MVP">
              <p>
                Your MVP is not a smaller version of everything — it's the smallest thing that delivers your core value.
                List every feature, then cut until only the essential flow remains.
              </p>
            </Section>
            <Section id="design" heading="3. Design & prototype">
              <p>
                Sketch the key user journey, move into Figma, and build a clickable prototype. Use auto layout and
                components so you can iterate quickly based on early feedback.
              </p>
            </Section>
            <Section id="build" heading="4. Build with Vibe Coding">
              <p>
                Translate your design into a working product using AI-assisted Vibe Coding. This is where weeks of
                traditional development collapse into days — you describe intent and refine the output.
              </p>
            </Section>
            <Section id="launch" heading="5. Launch & learn">
              <p>
                Ship it to real users, instrument the key actions, and gather feedback. Your first version is a
                learning tool — iterate weekly and let real usage guide what to build next.
              </p>
            </Section>

            {/* Key takeaways */}
            <div className="rounded-[24px] border border-white/12 bg-gradient-to-b from-[#572a69]/35 to-white/[0.02] p-7 backdrop-blur-xl">
              <h3 className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "1.25rem" }}>
                Key Takeaways
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {keyTakeaways.map((k) => (
                  <li key={k} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e18141] text-white">
                      <Check size={13} />
                    </span>
                    <span className="font-['Inter:Regular',sans-serif] text-[#dcdcdc]" style={{ fontSize: "1rem", lineHeight: 1.55 }}>
                      {k}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Share */}
            <div className="flex flex-wrap items-center gap-3 border-y border-white/10 py-5">
              <span className="font-['Satoshi:Medium',sans-serif] text-white" style={{ fontSize: "0.95rem" }}>
                Share this article
              </span>
              <div className="flex gap-2">
                {shareButtons.map(({ icon: Icon, label }) => (
                  <motion.button
                    key={label}
                    aria-label={label}
                    whileHover={{ y: -3, scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white"
                  >
                    <Icon size={18} />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Author bio */}
            <div className="flex flex-col gap-5 rounded-[24px] border border-white/12 bg-white/[0.03] p-7 backdrop-blur-xl sm:flex-row sm:items-center">
              <ImageWithFallback src={founderPhoto} alt="Adebayo Adeyemi" className="h-20 w-20 shrink-0 rounded-full border-2 border-[#e18141] object-cover" />
              <div>
                <p className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "1.15rem" }}>
                  Adebayo Adeyemi
                </p>
                <p className="font-['Inter:Regular',sans-serif] text-[#b9b9b9]" style={{ fontSize: "0.9rem" }}>
                  Senior Product Designer & Founder of Wetindeytech, Finishi
                </p>
                <p className="mt-2 font-['Inter:Regular',sans-serif] text-[#cfcfcf]" style={{ fontSize: "0.95rem", lineHeight: 1.6 }}>
                  Adebayo mentors designers and founders 1-on-1, helping them design, build, and launch real digital
                  products.
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Related articles */}
        <section className="mx-auto mt-20 max-w-[1100px] px-6">
          <Reveal>
            <h2 className="font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.25rem)" }}>
              Related Articles
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {related.map((r, i) => (
              <Reveal key={r.title} delay={(i % 3) * 0.08}>
                <motion.a
                  href="#"
                  whileHover={{ y: -6, boxShadow: "0 20px 48px rgba(87,42,105,0.4)" }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="flex h-full flex-col rounded-[22px] border border-white/12 bg-white/[0.03] p-6 no-underline backdrop-blur-xl"
                >
                  <span className="font-['Inter:Medium',sans-serif] text-[#e18141]" style={{ fontSize: "0.85rem" }}>
                    {r.category}
                  </span>
                  <p className="mt-3 flex-1 font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "1.15rem", lineHeight: 1.3 }}>
                    {r.title}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 font-['Inter:Medium',sans-serif] text-white" style={{ fontSize: "0.9rem" }}>
                    Read more <ArrowRight size={15} />
                  </span>
                </motion.a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA banner */}
        <section className="mx-auto mt-20 max-w-[1000px] px-6 pb-24">
          <Reveal>
            <div className="rounded-[32px] bg-gradient-to-r from-[#6119b4] to-[#572a69] p-8 text-center sm:p-14">
              <h2 className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", lineHeight: 1.15 }}>
                Ready to Learn by Building?
              </h2>
              <p className="mx-auto mt-4 max-w-[620px] font-['Inter:Regular',sans-serif] text-white/85" style={{ fontSize: "1.0625rem", lineHeight: 1.6 }}>
                Join our personalized 1-on-1 Product Design Masterclass or book an Expert Product Design Consultation.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.25, ease: EASE }} className="w-full sm:w-auto">
                  <Link
                    to="/masterclass"
                    className="block w-full rounded-[30px] bg-[#e18141] px-8 py-4 text-center font-['Satoshi:Medium',sans-serif] text-white no-underline sm:w-auto"
                    style={{ fontSize: "1.125rem" }}
                  >
                    Apply for the Masterclass
                  </Link>
                </motion.div>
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
                  Book a Consultation
                </motion.a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
