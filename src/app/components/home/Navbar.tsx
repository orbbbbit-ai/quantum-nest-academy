import { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown } from "lucide-react";
import { NAV_LINKS, PRODUCT_LINKS, FORMS_URL, EASE } from "./constants";
import logo from "../../../imports/Frame16/c34cfcdc581330d2863a9879f0a1d792b26f5a5c.png";

const MotionLink = motion.create(Link);

function NavItem({ label, to, href, onClick }: { label: string; to?: string; href?: string; onClick?: () => void }) {
  const base =
    "group relative font-['Satoshi:Regular',sans-serif] text-[17px] text-white/85 transition-colors hover:text-white no-underline";
  const underline = (
    <span className="absolute -bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-[#e18141] transition-all duration-300 group-hover:w-full" />
  );
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={base} onClick={onClick}>
        {label}
        {underline}
      </a>
    );
  }
  return (
    <Link to={to!} className={base} onClick={onClick}>
      {label}
      {underline}
    </Link>
  );
}

function ProductDropdown() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="group relative flex items-center gap-1 font-['Satoshi:Regular',sans-serif] text-[17px] text-white/85 transition-colors hover:text-white"
      >
        Product
        <ChevronDown size={16} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        <span className="absolute -bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-[#e18141] transition-all duration-300 group-hover:w-full" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="absolute left-1/2 top-full z-50 mt-3 w-52 -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-[#181021]/95 p-2 shadow-2xl backdrop-blur-xl"
          >
            {PRODUCT_LINKS.map((p) => (
              <a
                key={p.label}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl px-4 py-2.5 font-['Inter:Regular',sans-serif] text-[15px] text-white/85 no-underline transition-colors hover:bg-white/8 hover:text-white"
              >
                {p.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-white/10 bg-[#181021]/70 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="shrink-0">
          <motion.img
            src={logo}
            alt="Quantum Nest Academy"
            className="h-8 w-auto object-contain sm:h-10"
            whileHover={{ scale: 1.05, rotate: -2 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 xl:flex">
          <ProductDropdown />
          {NAV_LINKS.map((l) => (
            <NavItem key={l.label} {...l} />
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <MotionLink
            to="/masterclass"
            whileHover={{ scale: 1.03, boxShadow: "0 8px 30px rgba(225,129,65,0.5)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="hidden rounded-full bg-[#e18141] px-6 py-2.5 font-['Satoshi:Medium',sans-serif] text-white no-underline sm:inline-block"
          >
            Register
          </MotionLink>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#292929] text-white xl:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden border-t border-white/10 bg-[#181021]/95 backdrop-blur-xl xl:hidden"
          >
            <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 py-6">
              <div className="flex flex-col gap-3">
                <span className="font-['Satoshi:Bold',sans-serif] text-[17px] text-white">Product</span>
                {PRODUCT_LINKS.map((p) => (
                  <a
                    key={p.label}
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="pl-4 font-['Inter:Regular',sans-serif] text-[16px] text-white/80 no-underline"
                  >
                    {p.label}
                  </a>
                ))}
              </div>
              {NAV_LINKS.map((l) => (
                <NavItem key={l.label} {...l} onClick={() => setOpen(false)} />
              ))}
              <a
                href={FORMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 w-full rounded-full bg-[#e18141] px-6 py-3 text-center font-['Satoshi:Medium',sans-serif] text-white no-underline"
              >
                Register
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
