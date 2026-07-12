import { Twitter, Linkedin, Copyright } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";

const links = [
  { label: "Terms", to: "/terms" },
  { label: "Privacy", to: "/privacy" },
  { label: "Cookies", to: "/cookies" },
];
const socials = [
  { icon: Twitter, label: "Twitter", href: "https://x.com/Quantumnestaca" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/company/next-era-ux-studio/?viewAsMember=true" },
];

export function Footer() {
  return (
    <footer className="w-full bg-[#6119b4] py-12">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-8 px-6 text-center lg:flex-row lg:justify-between lg:px-10 lg:text-left">
        <div className="flex items-center gap-2 text-white">
          <Copyright size={24} />
          <span className="font-['Inter:Medium',sans-serif]" style={{ fontSize: "1.125rem" }}>
            2026 Quantum Nest Academy. All rights reserved.
          </span>
        </div>

        <span className="font-['Inter:Medium',sans-serif] text-white" style={{ fontSize: "1.125rem" }}>
          Owned by Finishi
        </span>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ y: -4, scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="text-white"
              >
                <Icon size={22} />
              </motion.a>
            ))}
          </div>
          <div className="flex items-center gap-6">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className="group relative font-['Inter:Medium',sans-serif] text-white no-underline"
                style={{ fontSize: "1.125rem" }}
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
