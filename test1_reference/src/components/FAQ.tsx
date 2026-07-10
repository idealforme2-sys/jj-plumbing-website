import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { cn } from "../lib/utils";

const FAQS = [
  {
    q: "What services do you offer?",
    a: "Big Tony's Landscaping offers lawn care, yard cleanups, hedge trimming, garden bed cleanup, mulch installation, seasonal cleanups, and general outdoor property maintenance."
  },
  {
    q: "Do you offer one-time yard cleanups?",
    a: "Yes. One-time yard cleanups are ideal for overgrown, messy, or neglected outdoor spaces that need a proper reset."
  },
  {
    q: "Can you help with regular lawn maintenance?",
    a: "Yes. Big Tony's can help with regular lawn mowing, trimming, and maintenance to keep your property looking clean."
  },
  {
    q: "How do I get a quote?",
    a: "Send a message or call with your address, yard details, and photos if available. A proper quote can be provided based on the work needed."
  },
  {
    q: "Do you handle garden beds and mulch?",
    a: "Yes. Garden bed cleanup, weeding, edging, planting support, and mulch installation can be included depending on the job."
  },
  {
    q: "Do you work with residential properties?",
    a: "Yes. The website should be written mainly for homeowners and residential property owners unless commercial services are confirmed."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 md:py-32 bg-white relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
      
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-7xl font-heading font-black text-primary tracking-tighter mb-4 leading-[0.9]"
          >
            Clear <span className="text-accent italic font-light">Answers.</span>
          </motion.h2>
          <p className="text-xl text-text-dark/70 font-medium">Common questions about our landscaping process.</p>
        </div>

        <div className="space-y-6">
          {FAQS.map((faq, i) => (
            <div 
              key={i} 
              className={cn(
                "rounded-[32px] transition-all duration-500 overflow-hidden",
                openIndex === i ? "bg-bg-light shadow-2xl shadow-primary/5 border border-primary/10" : "bg-transparent hover:bg-bg-light/50 border border-transparent"
              )}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-8 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-[32px] group"
                aria-expanded={openIndex === i}
                aria-controls={`faq-answer-${i}`}
              >
                <span className={cn("font-black font-heading text-xl md:text-3xl transition-colors duration-300 pr-8", openIndex === i ? "text-primary" : "text-primary/70 group-hover:text-primary")}>{faq.q}</span>
                <span className={cn("shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500", openIndex === i ? "bg-accent text-primary rotate-180" : "bg-primary/5 text-primary group-hover:bg-primary/10")}>
                  {openIndex === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    id={`faq-answer-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="px-8 pb-10 text-text-dark/70 font-medium leading-relaxed text-lg max-w-3xl">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
