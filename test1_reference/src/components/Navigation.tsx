import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Phone } from "lucide-react";
import { cn } from "../lib/utils";
import logoImage from "../../BigTony's.jpg";

const NAV_LINKS = [
  { name: "Services", href: "#services" },
  { name: "Values", href: "#values" },
  { name: "Process", href: "#process" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 3.5, ease: "easeOut" }}
      className="fixed top-4 left-0 right-0 z-40 px-4 pointer-events-none"
    >
        <div
          className={cn(
            "pointer-events-auto w-full flex justify-between items-center border border-white/70 rounded-full px-3 py-2 md:px-4 mx-auto max-w-6xl shadow-2xl shadow-primary/10 transition-all duration-300",
            isScrolled
              ? "bg-white/94 backdrop-blur-2xl"
              : "bg-white/86 backdrop-blur-2xl"
          )}
        >
          
          <a href="#" className="flex items-center gap-3 group">
            <img
              src={logoImage}
              alt="Big Tony's Landscaping"
              className="h-11 sm:h-12 w-auto rounded-xl object-cover shadow-md shadow-primary/10 ring-1 ring-primary/10"
            />
          </a>

          <div className="hidden lg:flex items-center gap-1 rounded-full bg-primary/[0.03] p-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 xl:px-5 py-2.5 text-primary/75 rounded-full text-[11px] font-black uppercase tracking-widest hover:bg-white hover:text-primary hover:shadow-sm transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="tel:5550129273"
              className="px-4 py-3 border border-primary/12 bg-white/70 text-primary rounded-full text-[11px] font-black uppercase tracking-widest hover:bg-green-soft hover:border-primary/25 transition-all select-none hidden md:inline-flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5" />
              Call Now
            </a>
            <a
              href="#quote"
              className="px-5 lg:px-6 py-3 bg-primary text-text-light rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-secondary transition-all shadow-lg shadow-primary/15 select-none hidden sm:block"
            >
              Get a Free Quote
            </a>
            
            {/* Mobile simplified quote button */}
            <a
              href="tel:5550129273"
              className="w-10 h-10 bg-green-soft text-primary rounded-full hover:bg-accent transition-all shadow-md select-none sm:hidden flex items-center justify-center"
              aria-label="Call Now"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href="#quote"
              className="px-4 py-2.5 bg-primary text-text-light rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-secondary transition-all shadow-md select-none sm:hidden"
            >
              Get Quote
            </a>
          </div>

        </div>
    </motion.nav>
  );
}
