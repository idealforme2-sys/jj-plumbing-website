import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Camera, CheckCircle2, Clock3, MapPin, MessageSquareText, Phone, ShieldQuestion, ThumbsUp } from "lucide-react";

const STEPS = [
  {
    num: "01",
    icon: MessageSquareText,
    title: "Get in touch",
    desc: "Send a message or request a quote with the type of landscaping work you need.",
  },
  {
    num: "02",
    icon: ShieldQuestion,
    title: "Tell us about your yard",
    desc: "Share the size, condition, photos if available, and what you want cleaned, maintained, or improved.",
  },
  {
    num: "03",
    icon: ThumbsUp,
    title: "We recommend the right service",
    desc: "We'll help you understand what your yard needs without overcomplicating it. Honest work.",
  },
  {
    num: "04",
    icon: CheckCircle2,
    title: "We get the work done properly",
    desc: "Your outdoor space is cleaned, trimmed, maintained, and left looking sharper.",
  }
];

const NEXT_STEP_POINTS = [
  { icon: Camera, label: "2-3 yard photos" },
  { icon: MapPin, label: "Your address" },
  { icon: Clock3, label: "Fast follow-up" },
];

export default function HowItWorks() {
  const targetRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scrollDistance, setScrollDistance] = useState(0);
  const [desktopHeight, setDesktopHeight] = useState("100vh");

  useEffect(() => {
    const updateRange = () => {
      if (contentRef.current) {
        const cards = contentRef.current.querySelectorAll<HTMLElement>("[data-process-card]");
        const lastCard = cards[cards.length - 1];
        const targetLeft = Math.min(Math.max(window.innerWidth * 0.28, 340), 520);
        const distance = lastCard
          ? Math.max(lastCard.offsetLeft - targetLeft, 0)
          : 0;

        setScrollDistance(distance);
        setDesktopHeight(`${window.innerHeight + distance}px`);
      }
    };
    
    updateRange();
    
    const observer = new ResizeObserver(updateRange);
    if (contentRef.current) observer.observe(contentRef.current);
    window.addEventListener("resize", updateRange);
    
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateRange);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);

  return (
    <section id="process" className="bg-bg-light py-24 md:py-32 lg:py-0 relative" ref={targetRef}>
      <div className="absolute inset-0 bg-dots opacity-10 pointer-events-none" />
      
      {/* Mobile/Tablet Vertical Layout (Hidden on LG+) */}
      <div className="lg:hidden max-w-3xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-heading font-black text-primary tracking-tighter leading-[0.9] mb-6">How It Works.</h2>
          <p className="text-xl text-text-dark/70 font-medium">Simple process, professional results.</p>
        </div>
        
        <div className="relative border-l-2 border-primary/10 ml-8 space-y-16 pb-8">
          {STEPS.map((step) => (
            <div key={step.num} className="relative pl-12 sm:pl-16">
              <div className="absolute -left-[25px] top-0 w-12 h-12 rounded-full bg-bg-light border border-primary/10 flex items-center justify-center text-primary font-black font-heading shadow-md">
                {step.num}
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-black text-primary mb-4 leading-tight">{step.title}</h3>
              <p className="text-text-dark/70 font-medium text-lg max-w-sm">{step.desc}</p>
            </div>
          ))}

          <div className="relative pl-12 sm:pl-16">
            <div className="absolute -left-[25px] top-0 w-12 h-12 rounded-full bg-accent border border-accent/40 flex items-center justify-center text-primary shadow-md">
              <Camera className="w-5 h-5" />
            </div>
            <div className="rounded-[28px] bg-primary p-8 text-white shadow-2xl shadow-primary/15">
              <p className="text-[11px] font-black uppercase tracking-[0.22em] text-accent mb-3">Next Step</p>
              <h3 className="text-[2rem] font-heading font-black leading-[1.02] mb-3">Start your quote.</h3>
              <p className="text-white/72 font-medium text-base leading-relaxed mb-5">
                A few quick details are usually enough to get things moving.
              </p>
              <div className="grid gap-2 mb-6">
                {NEXT_STEP_POINTS.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/8 px-4 py-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-black uppercase tracking-wider text-white">{label}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="#quote" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-accent px-5 py-4 text-sm font-black uppercase tracking-widest text-primary">
                  Start Quote <ArrowRight className="w-4 h-4" />
                </a>
                <a href="tel:5550129273" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/8 px-5 py-4 text-sm font-black uppercase tracking-widest text-white">
                  <Phone className="w-4 h-4 text-accent" /> Call Tony
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Horizontal Pinned Scroll Layout */}
      <div className="hidden lg:block" style={{ height: desktopHeight }}>
        <div className="sticky top-0 h-screen w-full overflow-hidden pt-32 xl:pt-36">
          
          <div className="absolute left-8 lg:left-16 xl:left-32 top-16 xl:top-20 z-30 w-64 xl:w-80">
            <h2 className="text-5xl xl:text-8xl font-heading font-black text-primary tracking-tighter leading-[0.9]">
              How It <br/><span className="text-accent underline decoration-accent/30 decoration-8 underline-offset-8">Works.</span>
            </h2>
            <p className="text-xl xl:text-2xl text-text-dark/70 font-medium mt-4 xl:mt-6 max-w-sm xl:max-w-md">Simple process, clean results. No shortcuts.</p>
          </div>

          <motion.div 
            ref={contentRef}
            style={{ x }} 
            className="flex gap-10 xl:gap-12 pl-[48vw] pr-[20vw] relative z-20 mt-48 xl:mt-56 w-max"
          >
            <div className="absolute top-1/2 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/20 to-transparent -translate-y-1/2 -z-10" />
            
            {STEPS.map((step) => (
              <div key={step.num} data-process-card className="w-[390px] xl:w-[450px] shrink-0 bg-white p-8 xl:p-10 rounded-[32px] xl:rounded-[40px] shadow-2xl shadow-primary/5 border border-primary/5 relative overflow-hidden group hover:-translate-y-4 transition-transform duration-500 ease-out">
                <div className="absolute top-0 right-0 p-7 xl:p-8 text-7xl xl:text-8xl font-heading font-black text-secondary select-none group-hover:scale-110 group-hover:text-primary/5 transition-all duration-500">
                  {step.num}
                </div>
                
                <div className="w-16 h-16 xl:w-20 xl:h-20 rounded-[20px] bg-green-soft text-primary flex items-center justify-center mb-7 xl:mb-8 relative overflow-hidden">
                  <div className="absolute inset-0 bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-[0.16,1,0.3,1]" />
                  <step.icon className="w-8 h-8 relative z-10 group-hover:text-primary transition-colors duration-500" />
                </div>
                
                <h3 className="text-2xl xl:text-3xl font-heading font-black text-primary mb-4 xl:mb-5 leading-[1.1]">{step.title}</h3>
                <p className="text-text-dark/70 font-medium text-base xl:text-lg leading-relaxed max-w-[90%]">{step.desc}</p>
              </div>
            ))}

            <div data-process-card className="w-[460px] xl:w-[560px] shrink-0 bg-primary p-6 xl:p-7 rounded-[32px] xl:rounded-[40px] shadow-2xl shadow-primary/15 border border-primary/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-accent/18 blur-2xl translate-x-8 -translate-y-8" />

              <div className="relative z-10 grid h-full grid-cols-[1.15fr_.85fr] gap-5 items-start">
                <div className="flex h-full flex-col">
                  <div className="w-12 h-12 rounded-[16px] bg-accent text-primary flex items-center justify-center mb-4">
                    <Camera className="w-6 h-6" />
                  </div>

                  <p className="text-[11px] font-black uppercase tracking-[0.22em] text-accent mb-2">Next Step</p>
                  <h3 className="text-[1.75rem] xl:text-[2rem] font-heading font-black text-white mb-3 leading-[1]">
                    Start your quote.
                  </h3>
                  <p className="text-white/72 font-medium text-[15px] xl:text-base leading-relaxed max-w-[95%] mb-5">
                    A few quick details are usually enough to get things moving.
                  </p>

                  <div className="mt-auto flex flex-col gap-3">
                    <a href="#quote" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-accent px-5 py-3.5 text-sm font-black uppercase tracking-widest text-primary shadow-lg shadow-black/10">
                      Start Quote <ArrowRight className="w-4 h-4" />
                    </a>
                    <a href="tel:5550129273" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/8 px-5 py-3.5 text-sm font-black uppercase tracking-widest text-white">
                      <Phone className="w-4 h-4 text-accent" /> Call Tony
                    </a>
                  </div>
                </div>

                <div className="grid gap-2 self-stretch">
                  {NEXT_STEP_POINTS.map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/8 px-4 py-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-black uppercase tracking-wider text-white">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        
        </div>
      </div>
    </section>
  );
}
