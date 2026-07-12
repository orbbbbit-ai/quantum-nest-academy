import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";
import { Reveal } from "../motion-helpers";
import { EASE } from "./constants";

const faqs = [
  {
    q: "What is Quantum Nest Academy?",
    a: "Quantum Nest Academy is a 12-week premium one-on-one Product Design mentorship program designed to help beginners and aspiring designers master the complete product development process—from idea and user research to UI design, prototyping, and building a real MVP using modern AI and no-code tools.",
  },
  {
    q: "Who is this mentorship for?",
    a: "This program is perfect for beginners, career switchers, students, founders, and anyone passionate about Product Design. No prior design experience is required—just a willingness to learn and build.",
  },
  {
    q: "What will I build during the program?",
    a: "By the end of the mentorship, you’ll have designed and built a complete product from idea to MVP, created a professional portfolio, developed multiple case studies, and gained hands-on experience with industry-standard design tools and workflows.",
  },
  {
    q: "What happens if I get stuck?",
    a: "You won’t learn alone. Every student receives ongoing mentor support, personalized feedback, and one-on-one guidance throughout the program to help overcome challenges and stay on track.",
  },
  {
    q: "How much does the mentorship cost?",
    a: "The 12-week Premium One-on-One Product Design Mentorship costs ₦300,000 and includes live mentorship, weekly reviews, portfolio coaching, AI-powered design workflows, career guidance, and lifetime access to learning resources.",
  },
  {
    q: "How do I apply?",
    a: "Simply click Register for the 3-Month Mentorship, complete the application form, and we’ll contact you to discuss your goals and help you get started.",
  },
  {
    q: "Do you offer one-on-one design consultation?",
    a: "Yes. If you’re a founder, startup, business owner, or designer looking for expert guidance without joining the full mentorship, you can book a 1-on-1 Design Consultation for product strategy, UX audits, portfolio reviews, MVP planning, and design feedback.",
  },
];

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="overflow-hidden rounded-[24px] border-2 border-white/80 bg-[#572a69]/40">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-6 py-6 text-left sm:px-8"
      >
        <span className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(1.125rem, 2.4vw, 1.75rem)" }}>
          {q}
        </span>
        <motion.span animate={{ rotate: open ? 135 : 0 }} transition={{ duration: 0.3, ease: EASE }} className="shrink-0 text-white">
          <Plus size={28} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="bg-[#6119b4]/40"
          >
            <p className="px-6 pb-6 font-['Inter:Medium',sans-serif] text-white sm:px-8" style={{ fontSize: "1.125rem", lineHeight: 1.6 }}>
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section className="w-full bg-[#0d0d12] py-20">
      <div className="mx-auto max-w-[1256px] px-6 lg:px-10">
        <Reveal>
          <h2 className="text-center font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(2rem, 5vw, 3.125rem)" }}>
            Frequently asked questions
          </h2>
        </Reveal>
        <div className="mt-12 flex flex-col gap-5">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05}>
              <FaqItem q={f.q} a={f.a} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? null : i)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
