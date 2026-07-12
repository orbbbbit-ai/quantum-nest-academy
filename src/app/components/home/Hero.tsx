import { useRef, useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { Check } from "lucide-react";
import { CALENDLY_URL, EASE } from "./constants";

const MotionLink = motion.create(Link);
import { ImageWithFallback } from "../figma/ImageWithFallback";
import img3 from "../../../imports/Frame16/11e50bf440236e6d3f5116e80722248bad34e8bf.png";
import img4 from "../../../imports/Frame16/75caf0e3935a049975fe92d8085d4d880967eb32.png";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPointer({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      className="relative w-full overflow-hidden bg-[#0d0d12] pt-28 pb-20 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32"
    >
      {/* vertical pinstripe texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.5) 0px, rgba(255,255,255,0.5) 1px, transparent 1px, transparent 26px)",
          maskImage: "radial-gradient(120% 90% at 50% 0%, black 30%, transparent 75%)",
        }}
      />
      {/* ambient glows — large continuous orbiting motion */}
      <motion.div
        className="pointer-events-none absolute top-1/3 left-1/2 h-[560px] w-[860px] -translate-x-1/2 rounded-full bg-[#6d28c9]/40 blur-[130px]"
        animate={{ x: ["-60%", "-30%", "-55%", "-45%", "-60%"], y: [-120, 40, 120, -40, -120], scale: [1, 1.15, 0.95, 1.1, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute top-0 right-0 h-[460px] w-[460px] rounded-full bg-[#e18141]/30 blur-[130px]"
        animate={{ x: [0, -280, -120, -360, 0], y: [0, 160, 340, 120, 0], scale: [1, 1.2, 0.9, 1.15, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-0 left-0 h-[420px] w-[420px] rounded-full bg-[#6119b4]/30 blur-[130px]"
        animate={{ x: [0, 320, 160, 420, 0], y: [0, -180, -340, -120, 0], scale: [1, 1.18, 0.92, 1.12, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      />

      {/* Text */}
      <div className="relative mx-auto max-w-[960px] px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="font-['Satoshi:Bold',sans-serif] text-white"
          style={{ fontSize: "clamp(2rem, 5vw, 3.75rem)", lineHeight: 1.12 }}
        >
          Design to MVP with Our 1-on-1 Product Design Masterclass, Vibe Coding &amp; Expert Consultation
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.15 }}
          className="mx-auto mt-6 max-w-[620px] font-['Inter:Regular',sans-serif] text-[#c9c9c9]"
          style={{ fontSize: "clamp(0.95rem, 1.4vw, 1.125rem)", lineHeight: 1.6 }}
        >
          Master Product Design, Vibe Coding, and AI-powered workflows through personalized 1-on-1 mentorship, or book an
          expert consultation to design, build, and launch your next MVP.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } }}
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <MotionLink
            to="/masterclass"
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
            whileHover={{ scale: 1.03, boxShadow: "0 10px 34px rgba(225,129,65,0.55)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="w-full rounded-full bg-[#e18141] px-7 py-3.5 text-center font-['Satoshi:Medium',sans-serif] text-white no-underline sm:w-auto"
            style={{ fontSize: "1.0625rem" }}
          >
            Register
          </MotionLink>
          <motion.a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
            whileHover={{ scale: 1.03, boxShadow: "0 10px 34px rgba(0,0,0,0.5)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="w-full rounded-full bg-[#292929] px-7 py-3.5 text-center font-['Satoshi:Medium',sans-serif] text-white no-underline sm:w-auto"
            style={{ fontSize: "1.0625rem" }}
          >
            Book a Design Consultation
          </motion.a>
        </motion.div>
      </div>

      {/* Images + floating cards */}
      <div className="relative mx-auto mt-14 flex max-w-[860px] items-end justify-center px-4 sm:mt-20">
        <div className="relative w-full">
          <div className="flex items-end justify-center gap-3 sm:gap-5">
            {/* Left photo */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.35 }}
              style={{ x: pointer.x * 14 }}
              className="w-[42%] max-w-[320px]"
            >
              <div className="rotate-[-3deg]">
                <ImageWithFallback
                  src={img3}
                  alt="Student"
                  className="aspect-[3/4] w-full rounded-[22px] border-4 border-white/90 object-cover shadow-2xl"
                />
              </div>
            </motion.div>

            {/* Right photo */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.45 }}
              style={{ x: pointer.x * -14, y: pointer.y * 8 }}
              className="w-[56%] max-w-[440px]"
            >
              <div className="rotate-[2deg]">
                <ImageWithFallback
                  src={img4}
                  alt="Product design session"
                  className="aspect-[4/3] w-full rounded-[22px] border-2 border-white/90 object-cover shadow-2xl"
                />
              </div>
            </motion.div>
          </div>

          {/* Idea / Design / Build card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.7 }}
            whileHover={{ y: -6 }}
            className="absolute bottom-3 left-0 w-[110px] rotate-[5deg] rounded-[16px] border border-[#919191]/70 bg-[#2b2b2b] p-2.5 shadow-xl sm:w-[130px] sm:p-3"
          >
            <div className="flex flex-col gap-1.5">
              {["Idea", "Design", "Build"].map((s) => (
                <div
                  key={s}
                  className={`flex items-center gap-1.5 rounded-md px-1.5 py-0.5 ${s === "Design" ? "bg-[#e18141]" : ""}`}
                >
                  <Check size={12} className="text-white" />
                  <span className="font-['Inter:Regular',sans-serif] text-[12px] text-white sm:text-[13px]">{s}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Consultation card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.8 }}
            whileHover={{ y: -6, boxShadow: "0 20px 44px rgba(0,0,0,0.55)" }}
            className="absolute bottom-2 right-1 w-[190px] rounded-[16px] border border-[#5a5a5a]/60 bg-[#1c1c1c]/95 p-3 shadow-2xl backdrop-blur-sm sm:w-[240px] sm:p-4"
          >
            <p className="font-['Inter:Medium',sans-serif] text-[13px] text-white sm:text-[15px]">
              1-on-1 Product Design Consultation
            </p>
            <p className="mt-1 font-['Inter:Medium',sans-serif] text-[11px] text-[#989898] sm:text-[13px]">
              60 mins · Personalized Sessions
            </p>
            <div className="mt-2.5 flex gap-2">
              <span className="rounded-md bg-[#e18141] px-2 py-0.5 text-[11px] text-white sm:text-[12px]">Founders</span>
              <span className="rounded-md bg-[#572a69] px-2 py-0.5 text-[11px] text-white sm:text-[12px]">Professionals</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
