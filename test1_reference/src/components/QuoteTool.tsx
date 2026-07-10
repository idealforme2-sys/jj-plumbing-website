import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { cn } from "../lib/utils";

const CONDITIONS = ["Light maintenance", "Needs a cleanup", "Overgrown", "Preparing for sale", "Regular upkeep needed"];
const GOALS = ["Cleaner lawn", "Better curb appeal", "Garden bed refresh", "Hedge/shrub trimming", "Full outdoor cleanup"];

export default function QuoteTool() {
  const [step, setStep] = useState(1);
  const [condition, setCondition] = useState("");
  const [goal, setGoal] = useState("");

  const getRecommendation = () => {
    if (goal.includes("cleanup") || condition.includes("Overgrown")) return "Full Property Tidy-Up & Yard Cleanup";
    if (goal.includes("curb") || condition.includes("sale")) return "Yard Cleanup & Garden Bed Refresh";
    if (goal.includes("Hedge")) return "Hedge Trimming & Seasonal Cleanup";
    return "Lawn Care & Edge Trim";
  };

  const handleNext = (val: string, type: "condition" | "goal") => {
    if (type === "condition") {
      setCondition(val);
      setStep(2);
    } else {
      setGoal(val);
      setStep(3);
    }
  };

  const reset = () => {
    setStep(1);
    setCondition("");
    setGoal("");
  };

  return (
    <section id="quote" className="py-24 md:py-32 bg-bg-light relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-primary tracking-tighter leading-[0.9] mb-4"
          >
            Not Sure What You Need?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-dark/70 font-medium max-w-lg mx-auto"
          >
            Use our short evaluation tool to find exactly what service path fits your yard's current state.
          </motion.p>
        </div>

        <div className="bg-primary rounded-[40px] p-8 md:p-16 shadow-2xl relative overflow-hidden min-h-[480px] flex flex-col">
          
          <div className="absolute top-0 left-0 w-full h-[1000px] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] mix-blend-screen pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent opacity-10 rounded-full blur-[100px] pointer-events-none" />

          {/* Progress Indicator */}
          <div className="absolute top-0 left-0 w-full flex">
             <div className={cn("h-2 transition-all duration-700 ease-out", step >= 1 ? "bg-accent" : "bg-white/5", step === 1 ? "w-1/3" : step === 2 ? "w-1/3" : "w-1/3")} />
             <div className={cn("h-2 transition-all duration-700 ease-out", step >= 2 ? "bg-accent" : "bg-white/5", step === 2 ? "w-1/3" : step === 3 ? "w-1/3" : "w-1/3")} />
             <div className={cn("h-2 transition-all duration-700 ease-out", step >= 3 ? "bg-accent" : "bg-white/5", step === 3 ? "w-1/3" : "w-1/3")} />
          </div>

          <div className="flex-1 relative z-10 w-full h-full flex flex-col">
            <AnimatePresence mode="wait">
              
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col h-full flex-grow"
                >
                  <p className="text-accent text-xs font-bold uppercase tracking-widest mb-4">Step 01</p>
                  <h3 className="text-3xl md:text-5xl font-heading font-black text-white mb-10 leading-[1.1] max-w-xl">How would you describe your yard right now?</h3>
                  <div className="flex flex-wrap gap-4 mt-auto">
                    {CONDITIONS.map((c) => (
                      <button
                        key={c}
                        onClick={() => handleNext(c, "condition")}
                        className="px-6 py-4 bg-white/5 text-white font-bold rounded-2xl border border-white/10 hover:border-accent hover:bg-white/10 transition-all text-left w-full sm:w-auto"
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col h-full flex-grow relative"
                >
                  <button onClick={() => setStep(1)} className="absolute -top-10 md:top-0 right-0 text-white/50 hover:text-white font-medium flex items-center gap-1 uppercase tracking-widest text-xs"><ArrowRight className="w-4 h-4 rotate-180" /> Back</button>
                  <p className="text-accent text-xs font-bold uppercase tracking-widest mb-4">Step 02</p>
                  <h3 className="text-3xl md:text-5xl font-heading font-black text-white mb-10 leading-[1.1] max-w-xl">What is the main goal you want achieved?</h3>
                  <div className="flex flex-wrap gap-4 mt-auto">
                    {GOALS.map((g) => (
                      <button
                        key={g}
                        onClick={() => handleNext(g, "goal")}
                        className="px-6 py-4 bg-white/5 text-white font-bold rounded-2xl border border-white/10 hover:border-accent hover:bg-white/10 transition-all text-left w-full sm:w-auto"
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col h-full flex-grow items-start justify-center"
                >
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mb-8 relative">
                    <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-20" />
                    <div className="w-8 h-8 bg-accent rounded-full" />
                  </div>
                  
                  <p className="text-white/50 font-bold uppercase tracking-[.3em] mb-4 text-xs">Our Recommendation</p>
                  <h3 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white mb-12 max-w-2xl leading-[1]">{getRecommendation()}</h3>
                  
                  <div className="flex flex-col sm:flex-row gap-6 w-full items-center mt-auto border-t border-white/10 pt-8">
                    <a href="#contact" className="px-10 py-5 bg-accent text-primary font-black uppercase tracking-widest text-sm rounded-2xl hover:bg-white transition-colors shadow-xl w-full sm:w-auto text-center">
                      Request Quote For This
                    </a>
                    <button onClick={reset} className="px-6 py-5 text-white/50 font-bold uppercase tracking-widest text-xs hover:text-white transition-colors flex items-center justify-center gap-2 w-full sm:w-auto">
                      <RotateCcw className="w-4 h-4" /> Start Over
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
