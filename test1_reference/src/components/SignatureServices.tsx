import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const SIGNATURE = [
  {
    id: "lawn",
    title: "Lawn Care & Maintenance",
    copy: "Consistent mowing, trimming, and cleanup to keep your yard looking sharp without the stress.",
    bestFor: "Regular upkeep",
    image: "/assets/lawn-care.png"
  },
  {
    id: "cleanup",
    title: "Yard Cleanups",
    copy: "Overgrown, messy, or neglected outdoor spaces cleaned up and brought back under control.",
    bestFor: "Overgrown yards",
    image: "/assets/yard-cleanup.png"
  },
  {
    id: "garden",
    title: "Garden Bed Refresh",
    copy: "Weeding, edging, mulch, and planting support to make garden areas look cleaner and more finished.",
    bestFor: "Front yards & curb appeal",
    image: "/assets/garden-bed.png"
  },
  {
    id: "hedge",
    title: "Hedge & Shrub Trimming",
    copy: "Clean shaping and trimming to keep hedges, shrubs, and borders looking neat.",
    bestFor: "Clean edges & structure",
    image: "/assets/hedge-trimming.png"
  },
];

export default function SignatureServices() {
  return (
    <section className="py-24 md:py-32 bg-primary text-text-light relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 lg:mb-32">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-heading font-black tracking-tighter leading-[0.9] mb-6">
              Signature <br/><span className="text-accent italic font-light tracking-tight">Landscaping.</span>
            </h2>
            <p className="text-xl text-text-light/80 font-medium leading-relaxed max-w-lg">
              The core services we provide to keep properties looking properly cared after.
            </p>
          </div>
          <a href="#quote" className="shrink-0 flex items-center gap-2 text-accent font-bold uppercase tracking-widest hover:text-white transition-colors group">
            Request these services 
            <div className="w-10 h-10 rounded-full border border-accent/30 flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-all">
              <ArrowRight className="w-5 h-5" />
            </div>
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {SIGNATURE.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative rounded-[40px] overflow-hidden bg-secondary isolate aspect-[4/5] md:aspect-[3/4] flex flex-col justify-end p-8 md:p-12 ${
                i % 2 !== 0 ? 'md:mt-32' : ''
              }`}
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover mix-blend-luminosity opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-1000 ease-out grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative z-10 flex flex-col gap-4 transform group-hover:-translate-y-4 transition-transform duration-500 ease-out">
                <div className="bg-accent text-primary text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full w-fit mb-4">
                  Best For: {service.bestFor}
                </div>
                <h3 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl text-white leading-[1.1] mb-2">{service.title}</h3>
                <p className="text-white/80 font-medium text-lg leading-relaxed max-w-md opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 ease-out">
                  {service.copy}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
