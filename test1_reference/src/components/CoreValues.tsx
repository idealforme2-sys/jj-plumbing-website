import { motion } from "motion/react";
import { ShieldAlert, Droplet, Leaf, Ruler } from "lucide-react";

const VALUES = [
  {
    icon: Ruler,
    title: "No Shortcuts",
    desc: "We don't just mow over the details. Edges are sharp, beds are clean, and the job isn't done until it looks right."
  },
  {
    icon: ShieldAlert,
    title: "Honest Work",
    desc: "We show up when we say we will, we charge what we quote, and we treat your property with respect."
  },
  {
    icon: Droplet,
    title: "Built to Last",
    desc: "Whether it's a seasonal cleanup or regular maintenance, our work is designed to keep your yard healthy long-term."
  },
  {
    icon: Leaf,
    title: "Locally Rooted",
    desc: "As a local family business, our reputation is everything. We rely on doing good work for our neighbors."
  }
];

export default function CoreValues() {
  return (
    <section id="values" className="py-24 md:py-32 bg-primary text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none" />
      
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="flex flex-col">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/20 bg-accent/5 text-accent text-xs font-bold uppercase tracking-widest mb-6 w-fit"
            >
              The Big Tony Standard
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-7xl font-heading font-black tracking-tighter leading-[0.9] mb-8"
            >
              We Don't Do <br /><span className="text-white/50 font-light italic">Cut Corners.</span>
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-white/70 font-medium leading-relaxed max-w-lg mb-12"
            >
              In this business, reputation is built one yard at a time. We pride ourselves on doing the hard work properly, consistently, and honestly so you never have to worry about your property.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <a href="#quote" className="px-8 py-4 bg-accent text-primary font-black uppercase tracking-widest text-sm rounded-xl hover:bg-white hover:scale-105 transition-all shadow-xl shadow-accent/10 inline-flex items-center justify-center">
                Experience The Difference
              </a>
            </motion.div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
            {VALUES.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white/5 border border-white/10 p-8 rounded-[32px] group hover:bg-white/10 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-bg-light/10 text-accent rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-primary transition-all duration-300">
                  <value.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-heading font-black text-white mb-3">{value.title}</h3>
                <p className="text-white/60 font-medium leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
