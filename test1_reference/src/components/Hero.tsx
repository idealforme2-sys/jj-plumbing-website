import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ThumbsUp, Star } from "lucide-react";
import heroBgImage from "../../BigHeroImageBg.jpeg";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-[100svh] flex items-center pt-24 pb-24 overflow-hidden bg-bg-light"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={heroBgImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center opacity-95"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(247,245,236,0.78)_0%,rgba(247,245,236,0.70)_50%,rgba(247,245,236,0.64)_100%)] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none bg-dots" />

      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-14 items-center mt-12 lg:mt-0">
          
          <motion.div 
            style={{ y, opacity }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.8 }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left gap-5 lg:pl-4 z-10 lg:order-2"
          >
            <div className="inline-block px-4 py-1.5 bg-green-soft/90 border border-secondary/15 rounded-full w-fit shadow-sm">
              <span className="text-secondary text-xs font-bold uppercase tracking-widest">Family Owned &bull; Local Pro</span>
            </div>

            <h1 className="max-w-2xl text-5xl sm:text-6xl lg:text-[4.1rem] xl:text-[4.6rem] font-heading font-black text-primary leading-[0.92] tracking-normal">
              Your Yard, <br/><span className="text-accent drop-shadow-sm">Handled</span> <span className="block sm:inline">Properly.</span>
            </h1>

            <p className="text-lg text-text-dark/78 max-w-[32rem] font-medium leading-relaxed">
              Big Tony's helps homeowners keep their lawns and gardens clean, sharp, and well cared for. Honest work that goes the extra mile.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-3">
              <a 
                href="#quote" 
                className="group relative px-9 py-4 bg-accent text-primary font-black rounded-2xl overflow-hidden shadow-lg text-center w-full sm:w-auto block"
              >
                <span className="relative z-10 uppercase tracking-widest text-sm">Request My Quote</span>
                <div className="absolute inset-0 bg-accent-dark transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </a>
              <div className="hidden sm:flex flex-col items-center sm:items-start rounded-2xl bg-white/28 border border-primary/10 px-6 py-3 backdrop-blur-sm shadow-sm">
                <span className="text-[11px] font-black uppercase tracking-widest text-primary/75">Call Big Tony</span>
                <a href="tel:5550129273" className="text-xl font-black text-accent-dark hover:text-primary transition-colors leading-tight">(555) 012-YARD</a>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 4.2 }}
            className="relative lg:mr-auto w-full max-w-[380px] xl:max-w-[405px] mx-auto flex justify-center lg:justify-start lg:order-1"
          >
             {/* Main Image Card */}
             <div className="relative w-full aspect-[4/5] sm:h-[455px] xl:h-[480px] bg-primary rounded-[32px] shadow-2xl shadow-primary/15 overflow-hidden border-[6px] border-white">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center mix-blend-luminosity opacity-60"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent"></div>
                <div className="absolute bottom-24 left-8 right-8 text-white">
                  <p className="text-xs font-bold uppercase tracking-[.2em] mb-2 text-accent">Big Tony & Family</p>
                  <h3 className="text-2xl font-bold leading-tight">"We treat your lawn like our own garden."</h3>
                </div>
             </div>

             {/* Floating Trust Badge */}
             <div className="absolute -bottom-4 left-4 sm:-left-8 bg-white/96 p-4 sm:p-5 rounded-2xl shadow-xl border border-primary/10 flex items-center gap-4 z-20 backdrop-blur-sm">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent rounded-full flex items-center justify-center shrink-0">
                  <ThumbsUp className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] sm:text-xs font-bold text-primary uppercase leading-tight">Trusted Locally</p>
                  <p className="text-base sm:text-lg font-black leading-tight">4.9 Star Average</p>
                </div>
             </div>

             {/* Top right floating circle badge */}
             <div className="absolute -top-3 -right-3 w-20 h-20 sm:w-24 sm:h-24 bg-accent rounded-full border-[6px] border-white flex items-center justify-center rotate-12 shadow-lg z-20">
                <span className="text-[10px] sm:text-xs font-black text-center leading-none text-primary uppercase tracking-tighter">100% <br/>Reliable</span>
             </div>
          </motion.div>

        </div>
      </div>
      
      {/* Marquee at the very bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden bg-primary/94 py-2 border-t border-white/10 shadow-[0_-8px_20px_rgba(6,36,17,0.16)]">
         <motion.div 
            animate={{ x: ["0%", "-50%"] }} 
            transition={{ ease: "linear", duration: 42, repeat: Infinity }}
            className="flex whitespace-nowrap items-center font-heading font-black text-[13px] md:text-[15px] uppercase text-accent/72 tracking-[0.18em] w-max"
         >
            <span>Family-Style Service</span> <Star className="mx-6 md:mx-10 w-3.5 h-3.5 text-accent/35" />
            <span>Reliable Landscaping</span> <Star className="mx-6 md:mx-10 w-3.5 h-3.5 text-accent/35" />
            <span>Clean Outdoor Spaces</span> <Star className="mx-6 md:mx-10 w-3.5 h-3.5 text-accent/35" />
            <span>Yard Cleanups</span> <Star className="mx-6 md:mx-10 w-3.5 h-3.5 text-accent/35" />
            <span>Lawn Care</span> <Star className="mx-6 md:mx-10 w-3.5 h-3.5 text-accent/35" />
            <span>We go the extra mile</span> <Star className="mx-6 md:mx-10 w-3.5 h-3.5 text-accent/35" />

            <span>Family-Style Service</span> <Star className="mx-6 md:mx-10 w-3.5 h-3.5 text-accent/35" />
            <span>Reliable Landscaping</span> <Star className="mx-6 md:mx-10 w-3.5 h-3.5 text-accent/35" />
            <span>Clean Outdoor Spaces</span> <Star className="mx-6 md:mx-10 w-3.5 h-3.5 text-accent/35" />
            <span>Yard Cleanups</span> <Star className="mx-6 md:mx-10 w-3.5 h-3.5 text-accent/35" />
            <span>Lawn Care</span> <Star className="mx-6 md:mx-10 w-3.5 h-3.5 text-accent/35" />
            <span>We go the extra mile</span> <Star className="mx-6 md:mx-10 w-3.5 h-3.5 text-accent/35" />
         </motion.div>
      </div>

    </section>
  );
}
