import { ArrowLeft, Clock } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";

const FORMS_URL = "https://forms.gle/pi5vQJp4fv1eMcz76";
const EASE = [0.16, 1, 0.3, 1] as const;

export function ComingSoon({ title, description }: { title: string; description: string }) {
  return (
    <div className="min-h-screen w-full bg-[#0d0d12] text-white">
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

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="mx-auto flex min-h-[70vh] max-w-[760px] flex-col items-center justify-center px-5 text-center sm:px-8"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-[#6119b4] to-[#572a69] text-white"
        >
          <Clock size={30} />
        </motion.div>
        <motion.span
          animate={{ opacity: [1, 0.55, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block rounded-full bg-[#e18141] px-4 py-1.5 font-['Inter:Medium',sans-serif] text-white"
          style={{ fontSize: "14px" }}
        >
          Coming Soon
        </motion.span>
        <h1 className="mt-6 font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(2rem, 6vw, 3.25rem)", lineHeight: 1.1 }}>
          {title}
        </h1>
        <p className="mt-5 max-w-[560px] font-['Satoshi:Regular',sans-serif] text-[#c2c2c2]" style={{ fontSize: "clamp(1rem, 2.5vw, 1.25rem)", lineHeight: 1.6 }}>
          {description}
        </p>
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.25, ease: EASE }} className="mt-10">
          <Link
            to="/"
            className="rounded-[30px] bg-[#292929] px-8 py-4 font-['Satoshi:Medium',sans-serif] text-white no-underline"
            style={{ fontSize: "1.125rem" }}
          >
            Back to Home
          </Link>
        </motion.div>
      </motion.section>
    </div>
  );
}
