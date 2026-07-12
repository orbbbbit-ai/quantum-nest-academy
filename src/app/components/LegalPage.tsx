import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

type Section = { heading: string; body?: string; bullets?: string[] };
type Policy = { title: string; updated: string; intro?: string; sections: Section[] };

const privacy: Policy = {
  title: "Privacy Policy",
  updated: "July 2026",
  intro:
    "At Quantum Nest Academy, we respect your privacy and are committed to protecting your personal information.",
  sections: [
    {
      heading: "Information We Collect",
      body: "When you use our website or enroll in our programs, we may collect:",
      bullets: [
        "Full name",
        "Email address",
        "Phone number",
        "Payment information (processed securely by third-party payment providers)",
        "Course progress",
        "Communication history",
        "Device and browser information",
      ],
    },
    {
      heading: "How We Use Your Information",
      body: "We use your information to:",
      bullets: [
        "Register you for our masterclasses",
        "Schedule 1-on-1 mentorship sessions",
        "Process payments",
        "Send important course updates",
        "Improve our learning experience",
        "Respond to your enquiries",
        "Provide customer support",
      ],
    },
    {
      heading: "Data Security",
      body: "We use reasonable security measures to protect your personal information. However, no online platform can guarantee absolute security.",
    },
    {
      heading: "Third-Party Services",
      body: "We may use trusted third-party services including payment processors, email providers, video conferencing platforms, analytics tools, and scheduling software.",
    },
    {
      heading: "Your Rights",
      body: "You may request to:",
      bullets: ["Access your data", "Update your information", "Delete your account", "Unsubscribe from marketing emails"],
    },
    {
      heading: "Contact",
      body: "For privacy-related questions, contact: support@quantumnestacademy.com",
    },
  ],
};

const terms: Policy = {
  title: "Terms & Conditions",
  updated: "July 2026",
  intro:
    "By using Quantum Nest Academy or enrolling in any program, you agree to these Terms and Conditions.",
  sections: [
    {
      heading: "Our Programs",
      body: "Quantum Nest Academy provides:",
      bullets: [
        "1-on-1 Product Design Masterclasses",
        "Product Design Consultation",
        "Startup Product Strategy",
        "AI & Vibe Coding Training",
        "Digital Learning Resources",
      ],
    },
    {
      heading: "Student Responsibilities",
      body: "Students agree to:",
      bullets: [
        "Provide accurate registration information.",
        "Attend scheduled mentorship sessions on time.",
        "Respect mentors and fellow learners.",
        "Use course materials for personal learning only.",
        "Avoid sharing paid course content without permission.",
      ],
    },
    {
      heading: "Payments",
      body: "All course fees must be paid before access is granted unless an approved installment plan is available.",
    },
    {
      heading: "Refund Policy",
      body: "Unless otherwise stated, payments are non-refundable once the program has started. Requests made before the course begins may be reviewed on a case-by-case basis.",
    },
    {
      heading: "Intellectual Property",
      body: "All course materials, videos, templates, worksheets, presentations, and resources remain the property of Quantum Nest Academy. They may not be copied, resold, or distributed without written permission.",
    },
    {
      heading: "Limitation of Liability",
      body: "We strive to provide high-quality education but cannot guarantee employment, freelance opportunities, business success, or specific financial outcomes. Results depend on each student’s commitment and effort.",
    },
    {
      heading: "Changes",
      body: "We may update these Terms from time to time.",
    },
  ],
};

const cookies: Policy = {
  title: "Cookie Policy",
  updated: "July 2026",
  intro: "Cookies are small text files stored on your device that help improve your browsing experience.",
  sections: [
    {
      heading: "How We Use Cookies",
      body: "We use cookies to:",
      bullets: [
        "Keep you logged in",
        "Remember your preferences",
        "Improve website performance",
        "Understand website traffic",
        "Measure marketing effectiveness",
      ],
    },
    {
      heading: "Types of Cookies",
      bullets: [
        "Essential Cookies — Required for the website to function properly.",
        "Analytics Cookies — Help us understand how visitors use our website.",
        "Preference Cookies — Remember your settings and preferences.",
        "Marketing Cookies — May be used to provide relevant updates and promotions.",
      ],
    },
    {
      heading: "Managing Cookies",
      body: "You can control or disable cookies through your browser settings. Some website features may not function properly if cookies are disabled.",
    },
    {
      heading: "Contact Information",
      body: "For questions about these policies: Quantum Nest Academy · quantumnestacademy@gmail.com · www.quantumnestacademy.com",
    },
  ],
};

const policies = { privacy, terms, cookies };

export function LegalPage({ type }: { type: keyof typeof policies }) {
  const policy = policies[type];
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#0d0d12] text-white">
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#572a69]/35 blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[820px] px-6 py-10 sm:px-8">
        <Link to="/" className="group inline-flex items-center gap-2 text-white no-underline">
          <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
          <span className="font-['Satoshi:Bold',sans-serif]">Quantum Nest Academy</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mt-10"
        >
          <h1 className="font-['Satoshi:Bold',sans-serif]" style={{ fontSize: "clamp(2rem, 5vw, 3rem)", lineHeight: 1.1 }}>
            {policy.title}
          </h1>
          <p className="mt-3 font-['Inter:Regular',sans-serif] text-[#9a9a9a]" style={{ fontSize: "0.95rem" }}>
            Last Updated: {policy.updated}
          </p>
          {policy.intro && (
            <p className="mt-6 font-['Inter:Regular',sans-serif] text-[#d6d6d6]" style={{ fontSize: "1.0625rem", lineHeight: 1.7 }}>
              {policy.intro}
            </p>
          )}
        </motion.div>

        <div className="mt-10 flex flex-col gap-8 pb-24">
          {policy.sections.map((s, i) => (
            <motion.section
              key={s.heading}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, ease: EASE, delay: (i % 4) * 0.05 }}
              className="rounded-[20px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-7"
            >
              <h2 className="font-['Satoshi:Bold',sans-serif] text-white" style={{ fontSize: "clamp(1.25rem, 3vw, 1.5rem)" }}>
                {s.heading}
              </h2>
              {s.body && (
                <p className="mt-3 font-['Inter:Regular',sans-serif] text-[#c9c9c9]" style={{ fontSize: "1rem", lineHeight: 1.7 }}>
                  {s.body}
                </p>
              )}
              {s.bullets && (
                <ul className="mt-4 flex flex-col gap-2.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e18141]" />
                      <span className="font-['Inter:Regular',sans-serif] text-[#c9c9c9]" style={{ fontSize: "1rem", lineHeight: 1.6 }}>
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.section>
          ))}
        </div>
      </div>
    </div>
  );
}
