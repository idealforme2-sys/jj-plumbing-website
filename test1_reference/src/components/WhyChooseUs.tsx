import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import logoImage from "../../BigTony's.jpg";

const BENEFITS = [
  "Family-owned feel",
  "Friendly, reliable service",
  "Clean and careful landscaping work",
  "No shortcuts",
  "Professional outdoor presentation",
  "Easy quoting process"
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-primary text-text-light relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-multiply pointer-events-none" />
      <div className="absolute -left-[500px] top-[10%] w-[1000px] h-[1000px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          <div className="lg:col-span-5 relative z-10">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black tracking-tighter leading-[1] mb-6">
              Why Homeowners Choose <span className="text-accent underline decoration-accent/30 decoration-4 underline-offset-8">Big Tony's.</span>
            </h2>
            <p className="text-xl text-text-light/80 font-medium leading-relaxed mb-12 max-w-md">
              Your yard shouldn't be a source of stress. We handle the dirty work completely.
            </p>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-secondary/60 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-3xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent opacity-20 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2" />
              <p className="text-2xl md:text-3xl font-heading font-bold leading-tight mb-8">
                "We Go the Extra Mile! No shortcuts."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-accent shrink-0">
                  <img src={logoImage} alt="Big Tony's Landscaping logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-black font-heading text-xl">Tony</p>
                  <p className="text-accent text-xs font-bold tracking-widest uppercase">Owner / Founder</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-4 relative z-10">
            {BENEFITS.map((benefit, i) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-6 bg-white border border-white/5 p-6 md:p-8 rounded-3xl shadow-2xl shadow-black/20 group hover:-translate-x-2 transition-transform duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-green-soft flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <span className="font-black text-primary font-heading text-xl md:text-2xl leading-tight">{benefit}</span>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
