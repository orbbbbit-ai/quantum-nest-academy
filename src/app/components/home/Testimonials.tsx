import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { EASE } from "./constants";
import { Reveal } from "../motion-helpers";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const students = [
  {
    name: "Chidera Okafor",
    role: "Product Designer · Career Switcher",
    image:
      "https://images.unsplash.com/photo-1644152993066-9b9ee687930d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    quote:
      "I came in with zero design experience. The 1-on-1 mentorship completely changed how I think about products. I landed my first design role before I even finished the program.",
  },
  {
    name: "Tunde Balogun",
    role: "UI/UX Designer",
    image:
      "https://images.unsplash.com/photo-1723221890385-6949a72be9da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    quote:
      "The Vibe Coding sessions were a game changer. I went from sketching ideas to shipping a real working MVP. The personalized feedback every week kept me accountable.",
  },
  {
    name: "Aisha Mohammed",
    role: "Founder & Self-taught Designer",
    image:
      "https://images.unsplash.com/photo-1586171984069-1dbce3573a10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    quote:
      "Every session felt tailored to exactly where I was. My portfolio finally tells a story, and I now have the confidence to design and build my own startup.",
  },
  {
    name: "Emeka Nwosu",
    role: "Product Designer",
    image:
      "https://images.unsplash.com/photo-1670930775415-8c4c5bd0add1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    quote:
      "The design-to-MVP framework is pure gold. I learned Figma, design systems, and how to actually launch. Worth every naira.",
  },
];

const founders = [
  {
    name: "Founder",
    company: "Qrest",
    quote:
      "Quantum Nest helped us translate a rough idea into a clean, usable product. The design thinking they brought elevated our entire launch.",
  },
  {
    name: "Founder",
    company: "Petals",
    quote:
      "Working with them on our product strategy consultation was the turning point. Our users finally understood the value we offer.",
  },
  {
    name: "Founder",
    company: "Nexotropi",
    quote:
      "Fast, thoughtful, and deeply user-focused. Our MVP came together in record time without cutting corners on experience.",
  },
  {
    name: "Founder",
    company: "Verity",
    quote:
      "The consultation reshaped how we prioritise features. We shipped a product our early users actually love.",
  },
  {
    name: "Founder",
    company: "Kargo",
    quote:
      "Their design guidance made our logistics platform feel simple and trustworthy. Onboarding drop-off fell dramatically.",
  },
  {
    name: "Founder",
    company: "Omalicha Kitchen",
    quote:
      "They understood our brand instantly. The ordering experience they designed feels warm, effortless, and truly us.",
  },
  {
    name: "Founder",
    company: "Torra",
    quote:
      "From wireframe to launch, the process was seamless. Quantum Nest is now our go-to for anything product design.",
  },
  {
    name: "Founder",
    company: "Nich",
    quote:
      "The attention to detail is unmatched. Every screen feels intentional, polished, and built for real people.",
  },
  {
    name: "Founder",
    company: "AzureLearnAI",
    quote:
      "They helped us make a complex AI product feel approachable. The design clarity directly boosted our sign-ups.",
  },
];

function StudentCard({ s, index }: { s: (typeof students)[number]; index: number }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <motion.div
        whileHover={{ y: -8, boxShadow: "0 26px 60px rgba(87,42,105,0.5)" }}
        transition={{ duration: 0.3, ease: EASE }}
        className="flex h-full flex-col rounded-[24px] border border-white/12 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-7"
      >
        <div className="flex items-center gap-4">
          <ImageWithFallback
            src={s.image}
            alt={s.name}
            className="h-14 w-14 shrink-0 rounded-full border-2 border-[#e18141] object-cover"
          />
          <div>
            <p className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "1.05rem" }}>
              {s.name}
            </p>
            <p className="font-['Inter:Regular',sans-serif] text-[#b9b9b9]" style={{ fontSize: "0.85rem" }}>
              {s.role}
            </p>
          </div>
        </div>
        <div className="mt-4 flex gap-1 text-[#e18141]">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={16} fill="currentColor" />
          ))}
        </div>
        <p className="mt-4 font-['Inter:Regular',sans-serif] text-[#dcdcdc]" style={{ fontSize: "1rem", lineHeight: 1.65 }}>
          “{s.quote}”
        </p>
      </motion.div>
    </Reveal>
  );
}

function FounderCard({ f, index }: { f: (typeof founders)[number]; index: number }) {
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <motion.div
        whileHover={{ y: -8, boxShadow: "0 24px 56px rgba(97,25,180,0.45)" }}
        transition={{ duration: 0.3, ease: EASE }}
        className="flex h-full flex-col rounded-[24px] border border-white/12 bg-gradient-to-b from-[#572a69]/30 to-white/[0.03] p-6 backdrop-blur-xl sm:p-7"
      >
        <Quote size={28} className="text-[#e18141]" />
        <p className="mt-4 flex-1 font-['Inter:Regular',sans-serif] text-[#dcdcdc]" style={{ fontSize: "1rem", lineHeight: 1.65 }}>
          {f.quote}
        </p>
        <div className="mt-6 flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#6119b4] font-['Satoshi:Bold',sans-serif] text-white">
            {f.company.charAt(0)}
          </span>
          <div>
            <p className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "1rem" }}>
              {f.company}
            </p>
            <p className="font-['Inter:Regular',sans-serif] text-[#b9b9b9]" style={{ fontSize: "0.85rem" }}>
              {f.name}
            </p>
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}

export function Testimonials() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0d0d12] py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#572a69]/20 blur-[160px]" />

      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10">
        {/* Students */}
        <Reveal>
          <span className="inline-block rounded-full bg-[#572a69] px-4 py-1.5 font-['Inter:Medium',sans-serif] text-white" style={{ fontSize: "14px" }}>
            Loved by Students
          </span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 max-w-[720px] font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(1.85rem, 4.5vw, 3rem)", lineHeight: 1.12 }}>
            Real students. Real transformations.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {students.map((s, i) => (
            <StudentCard key={s.name} s={s} index={i} />
          ))}
        </div>

        {/* Founders */}
        <Reveal>
          <span className="mt-24 inline-block rounded-full bg-[#6119b4] px-4 py-1.5 font-['Inter:Medium',sans-serif] text-white" style={{ fontSize: "14px" }}>
            Trusted by Founders
          </span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 max-w-[760px] font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(1.85rem, 4.5vw, 3rem)", lineHeight: 1.12 }}>
            Founders building the future trust our design.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {founders.map((f, i) => (
            <FounderCard key={f.company} f={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
