import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { Search, Clock, ArrowRight, Flame, Download, Mail } from "lucide-react";
import { Navbar } from "./home/Navbar";
import { Footer } from "./home/Footer";
import { Reveal } from "./motion-helpers";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { CALENDLY_URL, EASE } from "./home/constants";

const ARTICLE_LINK = "/blog/how-to-design-and-launch-your-first-mvp";

const categories = [
  "All",
  "Product Design",
  "UX Research",
  "UI Design",
  "AI & Vibe Coding",
  "Figma",
  "Framer",
  "Career",
  "Startups",
  "Case Studies",
  "Founder Insights",
];

const featured = {
  title: "How to Design and Launch Your First MVP in 30 Days",
  meta: "5 min read • Product Design",
  excerpt:
    "A practical, step-by-step framework to go from a rough idea to a launched, usable MVP — even if you're just starting out.",
  image:
    "https://images.unsplash.com/photo-1680016661694-1cd3faf31c3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
};

const collections = [
  {
    title: "Product Design",
    articles: [
      "Product Design Roadmap for Beginners",
      "UI vs UX: What’s the Difference?",
      "How to Build Your First Design Portfolio",
      "Design Thinking Explained",
      "The Product Design Process",
    ],
  },
  {
    title: "AI & Vibe Coding",
    articles: [
      "AI Tools Every Product Designer Should Know",
      "How Vibe Coding Changes Product Design",
      "Designing Faster with AI",
      "Building MVPs Without Writing Much Code",
    ],
  },
  {
    title: "Figma Tutorials",
    articles: [
      "Auto Layout Masterclass",
      "Components & Variants",
      "Variables Explained",
      "Design Systems from Scratch",
      "Responsive Design in Figma",
    ],
  },
  {
    title: "Startup Articles",
    articles: [
      "How Founders Can Validate Startup Ideas",
      "Common UX Mistakes Startups Make",
      "Designing Products Customers Love",
      "MVP vs Full Product",
      "Product Strategy for Early-Stage Founders",
    ],
  },
  {
    title: "Career",
    articles: [
      "How to Land Your First UX Job",
      "Remote Product Design Careers",
      "Preparing for Design Interviews",
      "Freelancing vs Full-Time Design",
      "Building a Portfolio That Gets Interviews",
    ],
  },
];

const resources = [
  "UX Checklist",
  "Product Design Roadmap",
  "Wireframe Kit",
  "Design Brief Template",
  "User Persona Template",
  "UX Audit Checklist",
  "MVP Planning Template",
];

const caseStudies = [
  { title: "Food Delivery App", tag: "Mobile · UX/UI" },
  { title: "Fintech Dashboard", tag: "Web · Data Viz" },
  { title: "Healthcare Platform", tag: "Web · Accessibility" },
  { title: "Real Estate App", tag: "Mobile · Marketplace" },
  { title: "Travel Booking App", tag: "Mobile · Booking Flow" },
];

const successStories = [
  {
    name: "Chidera Okafor",
    role: "Product Designer",
    company: "Fintech Startup",
    image:
      "https://images.unsplash.com/photo-1644152993066-9b9ee687930d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300",
    story: "Went from zero experience to a full-time design role within three months of the masterclass.",
  },
  {
    name: "Tunde Balogun",
    role: "UI/UX Designer",
    company: "Freelance",
    image:
      "https://images.unsplash.com/photo-1723221890385-6949a72be9da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300",
    story: "Shipped his first real MVP using Vibe Coding and now runs a growing freelance practice.",
  },
  {
    name: "Aisha Mohammed",
    role: "Founder",
    company: "EdTech",
    image:
      "https://images.unsplash.com/photo-1586171984069-1dbce3573a10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300",
    story: "Designed and launched her own startup product after the 3-month complete masterclass.",
  },
];

const founderTopics = [
  "MVP Strategy",
  "Product Validation",
  "UX Audits",
  "Product Roadmaps",
  "Design Systems",
  "Product Metrics",
];

const trending = [
  "Design Systems from Scratch",
  "AI Tools Every Product Designer Should Know",
  "How to Land Your First UX Job",
  "Building MVPs Without Writing Much Code",
];

const topics = [
  { emoji: "🎨", label: "Product Design" },
  { emoji: "🔍", label: "UX Research" },
  { emoji: "🤖", label: "AI" },
  { emoji: "💻", label: "Vibe Coding" },
  { emoji: "🧩", label: "Figma" },
  { emoji: "🌐", label: "Framer" },
  { emoji: "📈", label: "Career" },
  { emoji: "🚀", label: "Startup" },
];

function ArticleRow({ title }: { title: string }) {
  return (
    <Link
      to={ARTICLE_LINK}
      className="group flex items-center justify-between gap-3 border-b border-white/8 py-3 text-left no-underline last:border-b-0"
    >
      <span className="font-['Inter:Regular',sans-serif] text-[#d6d6d6] transition-colors group-hover:text-white" style={{ fontSize: "1rem" }}>
        {title}
      </span>
      <ArrowRight size={16} className="shrink-0 text-[#e18141] opacity-0 transition-opacity group-hover:opacity-100" />
    </Link>
  );
}

export function BlogPage() {
  const [active, setActive] = useState("All");

  return (
    <div className="w-full overflow-x-hidden bg-[#0d0d12] text-white">
      <Navbar />

      <main className="pt-28 sm:pt-32">
        {/* Hero */}
        <section className="mx-auto max-w-[900px] px-6 text-center">
          <Reveal>
            <span className="inline-block rounded-full bg-[#572a69] px-4 py-1.5 font-['Inter:Medium',sans-serif] text-white" style={{ fontSize: "14px" }}>
              The Blog
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(2.25rem, 6vw, 3.75rem)", lineHeight: 1.1 }}>
              Insights, Tutorials &amp; Product Design Resources
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-[680px] font-['Inter:Regular',sans-serif] text-[#c2c2c2]" style={{ fontSize: "clamp(1rem, 2.2vw, 1.15rem)", lineHeight: 1.6 }}>
              Learn Product Design, AI workflows, Vibe Coding, UX strategy, startup insights, and career tips from
              experienced mentors building real products.
            </p>
          </Reveal>

          {/* Search */}
          <Reveal delay={0.24}>
            <div className="mx-auto mt-8 flex max-w-[520px] items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 backdrop-blur-xl">
              <Search size={20} className="text-[#9a9a9a]" />
              <input
                type="text"
                placeholder="Search articles…"
                className="w-full bg-transparent font-['Inter:Regular',sans-serif] text-white placeholder:text-[#9a9a9a] focus:outline-none"
                style={{ fontSize: "1rem" }}
              />
            </div>
          </Reveal>
        </section>

        {/* Categories */}
        <section className="mx-auto mt-10 max-w-[1100px] px-6">
          <div className="flex flex-wrap justify-center gap-2.5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-full border px-4 py-1.5 font-['Inter:Medium',sans-serif] transition-colors ${
                  active === c
                    ? "border-[#e18141] bg-[#e18141] text-white"
                    : "border-white/12 bg-white/[0.03] text-[#c2c2c2] hover:text-white"
                }`}
                style={{ fontSize: "0.9rem" }}
              >
                {c}
              </button>
            ))}
          </div>
        </section>

        {/* Featured */}
        <section className="mx-auto mt-14 max-w-[1280px] px-6 sm:px-10">
          <Reveal>
            <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3, ease: EASE }}>
              <Link
                to={ARTICLE_LINK}
                className="group grid overflow-hidden rounded-[28px] border border-white/12 bg-white/[0.03] no-underline backdrop-blur-xl lg:grid-cols-2"
              >
                <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                  <ImageWithFallback
                    src={featured.image}
                    alt={featured.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-[#e18141] px-3 py-1 font-['Inter:Medium',sans-serif] text-white" style={{ fontSize: "13px" }}>
                    Featured
                  </span>
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-12">
                  <div className="flex items-center gap-2 text-[#e18141]">
                    <Clock size={16} />
                    <span className="font-['Inter:Medium',sans-serif]" style={{ fontSize: "0.9rem" }}>
                      {featured.meta}
                    </span>
                  </div>
                  <h2 className="mt-4 font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)", lineHeight: 1.15 }}>
                    {featured.title}
                  </h2>
                  <p className="mt-4 font-['Inter:Regular',sans-serif] text-[#c2c2c2]" style={{ fontSize: "1.0625rem", lineHeight: 1.6 }}>
                    {featured.excerpt}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 font-['Satoshi:Medium',sans-serif] text-white">
                    Read article <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          </Reveal>
        </section>

        {/* Latest articles + trending sidebar */}
        <section className="mx-auto mt-20 max-w-[1280px] px-6 sm:px-10">
          <Reveal>
            <h2 className="font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
              Latest Articles
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
            <div className="grid gap-6 sm:grid-cols-2">
              {collections.map((col, i) => (
                <Reveal key={col.title} delay={(i % 2) * 0.08}>
                  <div className="h-full rounded-[24px] border border-white/12 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-7">
                    <h3 className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "1.25rem" }}>
                      {col.title}
                    </h3>
                    <div className="mt-4 flex flex-col">
                      {col.articles.map((a) => (
                        <ArticleRow key={a} title={a} />
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Trending sidebar */}
            <aside>
              <Reveal>
                <div className="rounded-[24px] border border-white/12 bg-gradient-to-b from-[#572a69]/40 to-white/[0.03] p-6 backdrop-blur-xl">
                  <div className="flex items-center gap-2 text-[#e18141]">
                    <Flame size={20} />
                    <span className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "1.1rem" }}>
                      Most Read This Week
                    </span>
                  </div>
                  <div className="mt-4 flex flex-col gap-4">
                    {trending.map((t, i) => (
                      <Link key={t} to={ARTICLE_LINK} className="group flex gap-3 no-underline">
                        <span className="font-['Satoshi:Bold',sans-serif] text-[#e18141]" style={{ fontSize: "1.25rem" }}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-['Inter:Regular',sans-serif] text-[#d6d6d6] transition-colors group-hover:text-white" style={{ fontSize: "0.95rem", lineHeight: 1.4 }}>
                          {t}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </section>

        {/* Learning resources */}
        <section className="mx-auto mt-20 max-w-[1280px] px-6 sm:px-10">
          <Reveal>
            <h2 className="font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
              Free Learning Resources
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {resources.map((r, i) => (
              <Reveal key={r} delay={(i % 4) * 0.06}>
                <motion.a
                  href="#"
                  whileHover={{ y: -6, boxShadow: "0 18px 44px rgba(87,42,105,0.4)" }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="flex h-full items-center gap-3 rounded-[20px] border border-white/12 bg-white/[0.03] p-5 no-underline backdrop-blur-xl"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#6119b4] text-white">
                    <Download size={18} />
                  </span>
                  <span className="font-['Inter:Medium',sans-serif] text-white" style={{ fontSize: "0.95rem" }}>
                    {r}
                  </span>
                </motion.a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Case studies */}
        <section className="mx-auto mt-20 max-w-[1280px] px-6 sm:px-10">
          <Reveal>
            <h2 className="font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
              Case Studies
            </h2>
            <p className="mt-3 font-['Inter:Regular',sans-serif] text-[#c2c2c2]" style={{ fontSize: "1rem" }}>
              Real student work — Problem, Research, Wireframes, Final UI, and Prototype.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((cs, i) => (
              <Reveal key={cs.title} delay={(i % 3) * 0.08}>
                <motion.a
                  href="#"
                  whileHover={{ y: -8, boxShadow: "0 24px 56px rgba(97,25,180,0.4)" }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="block h-full overflow-hidden rounded-[24px] border border-white/12 bg-white/[0.03] no-underline backdrop-blur-xl"
                >
                  <div className="relative h-40 overflow-hidden">
                    <ImageWithFallback
                      src={
                        {
                          "Food Delivery App":
                            "https://images.unsplash.com/photo-1767449441925-737379bc2c4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
                          "Fintech Dashboard":
                            "https://images.unsplash.com/photo-1738737271801-d404a575d870?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
                          "Healthcare Platform":
                            "https://images.unsplash.com/photo-1603539947678-cd3954ed515d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
                          "Real Estate App":
                            "https://images.unsplash.com/photo-1622782914767-404fb9ab3f57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
                          "Travel Booking App":
                            "https://images.unsplash.com/photo-1587573088697-b4fa10460683?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
                        }[cs.title] ?? ""
                      }
                      alt={cs.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d12]/85 via-[#0d0d12]/20 to-transparent" />
                    <span className="absolute bottom-4 left-5 font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "1.35rem" }}>
                      {cs.title}
                    </span>
                  </div>
                  <div className="p-6">
                    <span className="font-['Inter:Medium',sans-serif] text-[#e18141]" style={{ fontSize: "0.85rem" }}>
                      {cs.tag}
                    </span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {["Problem", "Research", "Wireframes", "Final UI", "Prototype"].map((step) => (
                        <span key={step} className="rounded-full bg-white/8 px-2.5 py-1 font-['Inter:Regular',sans-serif] text-[#c2c2c2]" style={{ fontSize: "12px" }}>
                          {step}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Student success stories */}
        <section className="mx-auto mt-20 max-w-[1280px] px-6 sm:px-10">
          <Reveal>
            <h2 className="font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
              Student Success Stories
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {successStories.map((s, i) => (
              <Reveal key={s.name} delay={(i % 3) * 0.08}>
                <div className="flex h-full flex-col rounded-[24px] border border-white/12 bg-white/[0.03] p-6 backdrop-blur-xl">
                  <div className="flex items-center gap-4">
                    <ImageWithFallback src={s.image} alt={s.name} className="h-14 w-14 shrink-0 rounded-full border-2 border-[#e18141] object-cover" />
                    <div>
                      <p className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "1.05rem" }}>
                        {s.name}
                      </p>
                      <p className="font-['Inter:Regular',sans-serif] text-[#b9b9b9]" style={{ fontSize: "0.85rem" }}>
                        {s.role} · {s.company}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 font-['Inter:Regular',sans-serif] text-[#dcdcdc]" style={{ fontSize: "1rem", lineHeight: 1.6 }}>
                    “{s.story}”
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Founder corner */}
        <section className="mx-auto mt-20 max-w-[1280px] px-6 sm:px-10">
          <Reveal>
            <div className="rounded-[28px] border border-white/12 bg-gradient-to-br from-[#572a69]/40 to-white/[0.02] p-8 backdrop-blur-xl sm:p-12">
              <h2 className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
                Founder Corner
              </h2>
              <p className="mt-3 font-['Inter:Regular',sans-serif] text-[#c2c2c2]" style={{ fontSize: "1rem" }}>
                Dedicated content for startup founders building great products.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {founderTopics.map((t) => (
                  <span key={t} className="rounded-full border border-white/15 bg-white/8 px-4 py-2 font-['Inter:Medium',sans-serif] text-white" style={{ fontSize: "0.9rem" }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* Newsletter */}
        <section className="mx-auto mt-20 max-w-[1000px] px-6 sm:px-10">
          <Reveal>
            <div className="rounded-[28px] border border-white/12 bg-white/[0.03] p-8 text-center backdrop-blur-xl sm:p-12">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#6119b4] text-white">
                <Mail size={22} />
              </span>
              <h2 className="mt-5 font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.25rem)" }}>
                Never Miss a New Article
              </h2>
              <p className="mx-auto mt-3 max-w-[560px] font-['Inter:Regular',sans-serif] text-[#c2c2c2]" style={{ fontSize: "1rem", lineHeight: 1.6 }}>
                Get weekly Product Design tips, AI resources, startup insights, and exclusive learning materials
                delivered to your inbox.
              </p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="mx-auto mt-6 flex max-w-[480px] flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="w-full rounded-full border border-white/12 bg-white/[0.05] px-5 py-3 font-['Inter:Regular',sans-serif] text-white placeholder:text-[#9a9a9a] focus:outline-none"
                  style={{ fontSize: "1rem" }}
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="shrink-0 rounded-full bg-[#e18141] px-7 py-3 font-['Satoshi:Medium',sans-serif] text-white"
                  style={{ fontSize: "1rem" }}
                >
                  Subscribe
                </motion.button>
              </form>
            </div>
          </Reveal>
        </section>

        {/* Browse by topic */}
        <section className="mx-auto mt-20 max-w-[1280px] px-6 sm:px-10">
          <Reveal>
            <h2 className="font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
              Browse by Topic
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {topics.map((t, i) => (
              <Reveal key={t.label} delay={(i % 4) * 0.06}>
                <motion.a
                  href="#"
                  whileHover={{ y: -6, boxShadow: "0 18px 44px rgba(87,42,105,0.4)" }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="flex h-full flex-col items-center justify-center gap-2 rounded-[20px] border border-white/12 bg-white/[0.03] p-6 text-center no-underline backdrop-blur-xl"
                >
                  <span style={{ fontSize: "2rem" }}>{t.emoji}</span>
                  <span className="font-['Satoshi:Medium',sans-serif] text-white" style={{ fontSize: "1rem" }}>
                    {t.label}
                  </span>
                </motion.a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto mt-24 max-w-[1000px] px-6 pb-24 sm:px-10">
          <Reveal>
            <div className="rounded-[32px] bg-gradient-to-r from-[#6119b4] to-[#572a69] p-8 text-center sm:p-14">
              <h2 className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", lineHeight: 1.15 }}>
                Ready to Learn by Building?
              </h2>
              <p className="mx-auto mt-4 max-w-[640px] font-['Inter:Regular',sans-serif] text-white/85" style={{ fontSize: "1.0625rem", lineHeight: 1.6 }}>
                Join our personalized 1-on-1 Product Design Masterclass or book an Expert Product Design Consultation and
                start turning ideas into real digital products.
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
