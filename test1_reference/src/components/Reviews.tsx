import { motion } from "motion/react";
import { Star } from "lucide-react";

// Replace placeholder testimonials with real customer reviews before launch.
const REVIEWS = [
  { text: "Tony and his crew showed up and got the yard looking clean again in an afternoon. No mess left behind.", author: "Mike T." },
  { text: "Friendly, reliable, and easy to deal with. They actually answer the phone when you call.", author: "Sarah W." },
  { text: "The lawn and garden looked properly cared for. First time I've had a crew pay this much attention to the edging.", author: "David L." },
  { text: "Great attention to detail. It feels like they are working on their own property.", author: "Jessica M." }
];

export default function Reviews() {
  return (
    <section className="py-24 md:py-32 bg-primary text-text-light overflow-hidden relative">
      <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-20 lg:mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center gap-1.5 mb-6"
          >
            {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-accent stroke-accent" />)}
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-7xl font-heading font-black tracking-tighter mb-4 leading-[0.9]"
          >
            Word on the <span className="text-accent italic font-light">Street.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-text-light/60 font-medium max-w-lg mx-auto"
          >
            Real feedback from local property owners who trusted Big Tony's.
          </motion.p>
        </div>

        <div className="flex overflow-x-auto pb-12 -mx-6 px-6 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-4 gap-6 lg:gap-8 snap-x snap-mandatory hide-scrollbars">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-[85vw] sm:w-[320px] lg:w-auto shrink-0 snap-center bg-white/5 border border-white/10 p-8 md:p-10 rounded-[32px] relative group hover:bg-white/10 transition-colors"
            >
              <div className="absolute top-8 left-8 text-8xl text-white/5 font-serif leading-none select-none group-hover:text-accent/10 transition-colors">"</div>
              
              <div className="flex gap-1 mb-8 relative z-10">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-accent stroke-none" />)}
              </div>
              
              <p className="font-heading font-bold text-xl md:text-2xl text-white relative z-10 leading-snug mb-8">
                "{review.text}"
              </p>

              <div className="relative z-10 flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-accent text-primary flex items-center justify-center font-bold text-sm shrink-0">
                   {review.author[0]}
                 </div>
                 <p className="font-bold text-sm uppercase tracking-widest text-white/80">{review.author}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
      
      <style>{`
        .hide-scrollbars::-webkit-scrollbar { display: none; }
        .hide-scrollbars { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
}
