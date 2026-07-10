import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Home, Leaf, Shield } from "lucide-react";

export default function YardTransformation() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={containerRef} className="py-24 md:py-32 lg:py-48 bg-primary relative overflow-hidden flex items-center min-h-[80vh]">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1598902509121-61cf6a575a6c?q=80&w=2670&auto=format&fit=crop" 
          alt="Clean suburban house with perfect lawn" 
          className="w-full h-full object-cover opacity-[0.15] mix-blend-overlay grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full grid lg:grid-cols-5 gap-16 items-center">
        
        <div className="lg:col-span-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl lg:text-8xl font-heading font-black text-white leading-[0.9] tracking-tighter mb-8 max-w-2xl">
              Give Your Yard The Care It's Been <span className="text-accent italic font-light">Missing</span>.
            </h2>
            <p className="text-xl text-white/70 font-medium max-w-xl leading-relaxed mb-12">
              A clean yard changes how your whole property feels. Big Tony's Landscaping helps bring structure, freshness, and curb appeal back to outdoor spaces that need proper attention.
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-4">
            {["Mow", "Trim", "Clean", "Refresh"].map((tag, i) => (
              <motion.div
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="px-6 py-2 bg-white/5 backdrop-blur-sm rounded-full text-white text-xs uppercase tracking-widest font-bold border border-white/10"
              >
                {tag}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-6">
          {[
            { icon: Home, title: "Cleaner Curb Appeal", desc: "Instantly elevate the look of your home." },
            { icon: Leaf, title: "Healthier Outdoor Spaces", desc: "Proper care prevents overgrowth and damage." },
            { icon: Shield, title: "Less Stress for You", desc: "We handle the hard work, you enjoy the yard." },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="bg-white/5 backdrop-blur-2xl p-8 rounded-[32px] border border-white/10 group hover:bg-white/10 transition-colors"
            >
              <item.icon className="w-8 h-8 text-accent mb-4 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300" />
              <h3 className="text-2xl font-heading font-black text-white mb-2 leading-tight">{item.title}</h3>
              <p className="text-white/60 font-medium leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
