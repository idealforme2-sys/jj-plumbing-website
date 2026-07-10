import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Clock, Home, Phone, Send } from "lucide-react";

const SERVICE_OPTIONS = [
  "Lawn care & mowing",
  "Yard cleanup",
  "Garden bed refresh",
  "Hedge & shrub trimming",
  "Mulch installation",
  "Seasonal maintenance",
];

const TIMEFRAMES = ["As soon as possible", "This week", "This month", "Regular service"];

export default function FinalCTA() {
  const [selectedServices, setSelectedServices] = useState<string[]>(["Yard cleanup"]);
  const [timeframe, setTimeframe] = useState(TIMEFRAMES[0]);

  const quoteHref = useMemo(() => {
    const subject = encodeURIComponent("Big Tony's Landscaping quote request");
    const body = encodeURIComponent(
      [
        "Hi Big Tony's Landscaping,",
        "",
        "I'd like a quote for:",
        selectedServices.length ? selectedServices.map((service) => `- ${service}`).join("\n") : "- Landscaping service",
        "",
        `Preferred timing: ${timeframe}`,
        "",
        "Name:",
        "Phone:",
        "Address:",
        "Yard notes:",
      ].join("\n")
    );

    return `mailto:?subject=${subject}&body=${body}`;
  }, [selectedServices, timeframe]);

  const toggleService = (service: string) => {
    setSelectedServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service]
    );
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-primary relative overflow-hidden">
      <div className="absolute top-0 right-0 bottom-0 w-1/2 bg-gradient-to-l from-accent/10 to-transparent transform skew-x-[-20deg] translate-x-1/2" />
      <motion.div
        animate={{ x: ["-100%", "200%"] }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear", repeatDelay: 10 }}
        className="absolute inset-0 w-1/4 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-20deg]"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-2 text-center lg:text-left lg:sticky lg:top-32">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-text-light tracking-tight mb-6 leading-[0.95]"
            >
              Ready To Get Your Yard Looking <span className="text-accent">Sharp Again?</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-text-light/80 font-medium mb-10 max-w-xl mx-auto lg:mx-0"
            >
              Get in touch with Big Tony's Landscaping and request a quote for clean, reliable landscaping service.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 text-left"
            >
              <p className="text-xs font-black uppercase tracking-widest text-accent mb-3">Quote details</p>
              <p className="text-text-light/75 font-medium leading-relaxed">
                Pick the services and timing on the form. Big Tony's can follow up with the right questions and a cleaner estimate.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="bg-white p-6 sm:p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-green-soft rounded-bl-[120px]" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-primary text-accent flex items-center justify-center shrink-0">
                    <Home className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-2xl text-primary leading-tight">Build Your Quote</p>
                    <p className="text-text-dark/65 font-medium">Choose what your yard needs.</p>
                  </div>
                </div>

                <div className="mb-8">
                  <p className="text-xs font-black uppercase tracking-widest text-primary/60 mb-4">Services</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {SERVICE_OPTIONS.map((service) => {
                      const active = selectedServices.includes(service);

                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`min-h-14 rounded-2xl border px-4 py-3 text-left font-bold transition-all flex items-center gap-3 ${
                            active
                              ? "bg-primary text-white border-primary shadow-lg shadow-primary/10"
                              : "bg-bg-light text-primary border-primary/10 hover:border-primary/30"
                          }`}
                        >
                          <CheckCircle2 className={`w-5 h-5 shrink-0 ${active ? "text-accent" : "text-primary/35"}`} />
                          <span>{service}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mb-8">
                  <p className="text-xs font-black uppercase tracking-widest text-primary/60 mb-4">Timing</p>
                  <div className="grid sm:grid-cols-4 gap-3">
                    {TIMEFRAMES.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setTimeframe(option)}
                        className={`rounded-2xl border px-4 py-3 text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                          timeframe === option
                            ? "bg-accent text-primary border-accent"
                            : "bg-bg-light text-primary border-primary/10 hover:border-primary/30"
                        }`}
                      >
                        <Clock className="w-4 h-4 shrink-0" />
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-xs font-black uppercase tracking-widest text-primary/60 mb-2">Name</span>
                    <input className="w-full rounded-2xl border border-primary/10 bg-bg-light px-4 py-4 font-medium text-primary outline-none focus:border-accent" placeholder="Your name" />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-black uppercase tracking-widest text-primary/60 mb-2">Phone</span>
                    <input className="w-full rounded-2xl border border-primary/10 bg-bg-light px-4 py-4 font-medium text-primary outline-none focus:border-accent" placeholder="Best phone number" />
                  </label>
                  <label className="block md:col-span-2">
                    <span className="block text-xs font-black uppercase tracking-widest text-primary/60 mb-2">Yard Notes</span>
                    <textarea className="min-h-28 w-full rounded-2xl border border-primary/10 bg-bg-light px-4 py-4 font-medium text-primary outline-none focus:border-accent resize-none" placeholder="Tell us about the yard size, condition, photos available, or anything you want cleaned up." />
                  </label>
                </div>

                <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-primary/10 bg-bg-light p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-heading font-black text-xl text-primary">Ready when your details are.</p>
                    <p className="text-sm font-medium text-text-dark/65">Send the selected request or talk through the yard first.</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a href={quoteHref} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-secondary">
                      <Send className="w-4 h-4" /> Send Request
                    </a>
                    <a href="tel:#" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-primary/15 bg-white px-5 py-4 text-sm font-black uppercase tracking-widest text-primary transition-all hover:border-primary/30 hover:bg-green-soft">
                      <Phone className="w-4 h-4" /> Talk Through Details
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
