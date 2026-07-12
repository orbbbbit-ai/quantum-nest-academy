import { motion } from "motion/react";
import { Reveal } from "../motion-helpers";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { FORMS_URL, CALENDLY_URL, EASE } from "./constants";

import logoQrest from "../../../imports/Frame16/5761a6a718f4b7a4935b206404bf10d4668e9e0f.png";
import logo73 from "../../../imports/Frame16/930a012950c2dca414188271e2770857e98498e3.png";
import logoRect1 from "../../../imports/Frame16/33f9b6dd195e2647704201843d48a2ffcc494836.png";
import logo2346 from "../../../imports/Frame16/e72057305e3d5d38fbbd9e57d8be80988400515d.png";
import logoAzure from "../../../imports/Frame16/6655959c5a636ec423c568cb5beb75312387b048.png";
import logoNexo from "../../../imports/Frame16/2c02c592af390276343e621cb0aef93950e3d710.png";

import imgWhyMentor from "../../../imports/Frame16/751e1b59fe6e52a68d1b33a2ec4ab6a78213f08a.png";
import imgWhyTall from "../../../imports/Frame16/a5425c5a0f4a09da6b9d627cc67ecbfbfe0939a2.png";
import imgWhyWide from "../../../imports/Frame16/5ad6eb2b1256afa55f6609ebaf7b6b9195ab54a3.png";
import imgConsult1 from "../../../imports/Frame16/e614b0b138080c5aa02726de31ea78dd4632649b.png";
import imgConsult2 from "../../../imports/Frame16/6ef1b898adcf1180c666c4271450bdfbb8d8eb5b.png";
import ctaBg from "../../../imports/Frame16/9d13b57db272d753e6c24c64020fe03e2ac6a701.png";

const trustedLogos = [logoQrest, logo73, logoRect1, logo2346, logoAzure, logoNexo];

const highlights = [
  { big: "12 Weeks", small: "Structured Program" },
  { big: "Real MVP", small: "Build a Real MVP" },
  { big: "AI", small: "AI-Powered Product Design" },
  { big: "Portfolio", small: "Portfolio-Ready Projects" },
  { big: "1-on-1", small: "Expert Design Consultation" },
];

/* ---- Trusted by ---- */
export function TrustedBy() {
  return (
    <section className="w-full bg-[#f1b940] py-10">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <Reveal>
          <h2 className="font-['Satoshi:Bold',sans-serif] text-black" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}>
            Trusted by Startups &amp; Growing Companies
          </h2>
        </Reveal>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:justify-between">
          {trustedLogos.map((src, i) => (
            <motion.img
              key={i}
              src={src}
              alt="Partner logo"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: EASE, delay: i * 0.06 }}
              whileHover={{ scale: 1.08 }}
              className="h-8 w-auto object-contain sm:h-10"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- Highlights strip ---- */
export function Highlights() {
  return (
    <section className="w-full bg-[#243119] py-12">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-4 px-6 sm:grid-cols-3 lg:grid-cols-5 lg:px-10">
        {highlights.map((h, i) => (
          <Reveal key={h.big} delay={i * 0.07}>
            <motion.div
              initial={{ borderColor: "rgba(255,255,255,0.7)" }}
              whileHover={{ y: -6, borderColor: "rgba(225,129,65,1)" }}
              transition={{ duration: 0.3, ease: EASE }}
              className="flex h-full flex-col items-center justify-center gap-2 rounded-[21px] border-2 px-4 py-8 text-center"
            >
              <p className="font-['Inter:Medium',sans-serif] text-[#e3e3e3]" style={{ fontSize: "1.5rem" }}>
                {h.big}
              </p>
              <p className="font-['Inter:Regular',sans-serif] text-[#e3e3e3]" style={{ fontSize: "1.0625rem" }}>
                {h.small}
              </p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---- Value statement ---- */
export function ValueText() {
  return (
    <section className="w-full bg-[#0d0d12] py-20">
      <div className="mx-auto max-w-[1256px] px-6 text-center lg:px-10">
        <Reveal>
          <p className="font-['Satoshi:Regular',sans-serif] text-[#c2c2c2]" style={{ fontSize: "clamp(1.75rem, 4vw, 2.875rem)", lineHeight: 1.4 }}>
            Transform your career in{" "}
            <span className="font-['Satoshi:Bold',sans-serif] text-white">12 weeks</span> — master Product Design with AI,
            Figma &amp; No-Code. Build real products,{" "}
            <span className="font-['Satoshi:Regular',sans-serif] text-[#c2c2c2]">create a professional portfolio, launch your</span>{" "}
            <span className="font-['Satoshi:Bold',sans-serif] text-white">
              MVP, and receive 1-on-1 mentorship or expert design consultation.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---- Why Masterclass ---- */
function WhyCard({
  img,
  title,
  body,
  imageAlt,
}: {
  img: string;
  title: string;
  body: string;
  imageAlt: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -8, boxShadow: "0 22px 50px rgba(0,0,0,0.5)" }}
      transition={{ duration: 0.3, ease: EASE }}
      className="group overflow-hidden rounded-[32px] bg-[#161616]"
    >
      <div className="overflow-hidden">
        <ImageWithFallback
          src={img}
          alt={imageAlt}
          className="h-[280px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[340px]"
        />
      </div>
      <div className="p-7 sm:p-9">
        <h3 className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(1.375rem, 2.4vw, 1.95rem)" }}>
          {title}
        </h3>
        <p className="mt-3 font-['Satoshi:Regular',sans-serif] text-[#c2c2c2]" style={{ fontSize: "1.0625rem", lineHeight: 1.6 }}>
          {body}
        </p>
      </div>
    </motion.div>
  );
}

export function WhyMasterclass() {
  return (
    <section className="w-full bg-[#6119b4] py-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <Reveal>
          <h2 className="mx-auto max-w-[700px] text-center font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(2rem, 5vw, 3.125rem)", lineHeight: 1.1 }}>
            Why you should take QNA 1:1 Masterclass
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal>
            <WhyCard
              img={imgWhyMentor}
              imageAlt="Mentor session"
              title="Every Student Gets Personal Attention"
              body="Work directly with your mentor through live weekly sessions, project reviews, portfolio feedback, and continuous support as you design, build, and launch real digital products."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <WhyCard
              img={imgWhyTall}
              imageAlt="Hands-on projects"
              title="Hands-On Projects"
              body="Build real-world products from idea to MVP through practical projects that strengthen your design skills, portfolio, and confidence."
            />
          </Reveal>
        </div>

        {/* Expert consultation */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <Reveal>
            <ImageWithFallback src={imgWhyWide} alt="Consultation" className="w-full rounded-[42px] object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <div className="grid grid-cols-2 gap-4">
                <ImageWithFallback src={imgConsult1} alt="Session" className="h-[220px] w-full rounded-[30px] object-cover" />
                <ImageWithFallback src={imgConsult2} alt="Session" className="h-[220px] w-full rounded-[30px] object-cover" />
              </div>
              <h3 className="mt-8 text-center font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}>
                1-1 Expert Consultation
              </h3>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---- Bottom CTA banner ---- */
export function CtaBanner() {
  return (
    <section className="w-full bg-[#0d0d12] px-6 py-20 lg:px-10">
      <Reveal className="mx-auto max-w-[1294px]">
        <div className="relative overflow-hidden rounded-[40px] p-8 sm:p-14 lg:p-20">
          <ImageWithFallback src={ctaBg} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d12]/85 via-[#0d0d12]/55 to-transparent" />
          <div className="relative max-w-[540px]">
            <h2 className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", lineHeight: 1.15 }}>
              Design to MVP with 1-on-1 Mentorship or Expert Consultation
            </h2>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <motion.a
                href={FORMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, boxShadow: "0 10px 34px rgba(225,129,65,0.55)" }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="w-full rounded-[30px] bg-[#e18141] px-8 py-4 text-center font-['Satoshi:Medium',sans-serif] text-white no-underline sm:w-auto"
                style={{ fontSize: "1.125rem" }}
              >
                Register
              </motion.a>
              <motion.a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="w-full rounded-[30px] bg-[#292929] px-8 py-4 text-center font-['Satoshi:Medium',sans-serif] text-white no-underline sm:w-auto"
                style={{ fontSize: "1.125rem" }}
              >
                Book a Design Consultation
              </motion.a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
