import { Instagram } from "lucide-react";
import logoImage from "../../BigTony's.jpg";

const FOOTER_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Values", href: "#values" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary w-full py-8 px-6 lg:px-12 border-t border-accent/30">
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-0 md:min-h-32">
        <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 w-full">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded border border-accent/40 flex items-center justify-center shrink-0">
              <div className="w-4 h-4 bg-accent rounded-sm"></div>
            </div>
            <p className="text-[11px] font-bold text-white uppercase tracking-widest leading-tight">
              Regular <br />
              <span className="text-accent">Maintenance</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded border border-accent/40 flex items-center justify-center shrink-0">
              <div className="w-4 h-4 bg-accent rounded-sm"></div>
            </div>
            <p className="text-[11px] font-bold text-white uppercase tracking-widest leading-tight">
              Garden Bed <br />
              <span className="text-accent">Refresh</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded border border-accent/40 flex items-center justify-center shrink-0">
              <div className="w-4 h-4 bg-accent rounded-sm"></div>
            </div>
            <p className="text-[11px] font-bold text-white uppercase tracking-widest leading-tight">
              Property <br />
              <span className="text-accent">Cleanups</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded border border-accent/40 flex items-center justify-center shrink-0">
              <div className="w-4 h-4 bg-accent rounded-sm"></div>
            </div>
            <p className="text-[11px] font-bold text-white uppercase tracking-widest leading-tight">
              Hedge <br />
              <span className="text-accent">Trimming</span>
            </p>
          </div>
        </div>

        <div className="md:ml-auto flex flex-col md:flex-row items-center gap-4 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t border-accent/10 md:border-t-0">
          <div className="hidden md:block h-12 w-[1px] bg-accent/20"></div>
          <div className="text-center md:text-right">
            <p className="text-[10px] font-bold text-accent uppercase tracking-[.3em] mb-1">
              We Go The Extra Mile
            </p>
            <p className="text-[10px] text-white/50 uppercase">
              &copy; {currentYear} Big Tony&apos;s Landscaping
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-accent/10">
        <div className="rounded-[28px] border border-white/10 bg-white/[0.04] px-5 py-5 sm:px-6 sm:py-6 backdrop-blur-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center gap-4">
              <img
                src={logoImage}
                alt="Big Tony's Landscaping"
                className="h-14 w-auto rounded-xl object-cover ring-1 ring-white/10 shadow-lg shadow-black/15"
              />
              <div className="flex flex-col items-start gap-2">
                <p className="text-[10px] font-black uppercase tracking-[0.28em] text-accent">
                  Follow Us
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href="https://www.instagram.com/martinezlandscaping34/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/8 text-accent transition-all hover:bg-accent hover:text-primary"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <p className="text-sm font-medium text-white/70 leading-relaxed max-w-xs">
                    See recent yard transformations, updates, and local outdoor work.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 lg:justify-end">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-[11px] font-black uppercase tracking-widest text-white/78 transition-all hover:border-accent/40 hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full pt-6 mt-6 border-t border-accent/10 text-center">
        <div className="mx-auto max-w-3xl rounded-[30px] border border-accent/20 bg-[linear-gradient(180deg,rgba(247,196,61,0.08)_0%,rgba(255,255,255,0.02)_100%)] px-6 py-6 shadow-[0_18px_60px_rgba(0,0,0,0.16)]">
          <p className="text-[10px] font-black uppercase tracking-[0.32em] text-accent/80 mb-2">
            Crafted With Care
          </p>
          <p className="text-lg sm:text-xl font-heading font-black text-white">
            Made By <span className="text-accent">Creative Webflow Co.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
