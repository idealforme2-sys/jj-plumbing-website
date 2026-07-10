import { motion } from "motion/react";
import { MapPin, Phone, Mail } from "lucide-react";

export default function ServiceArea() {
  return (
    <section className="py-24 md:py-32 lg:py-48 bg-bg-light relative overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-10 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="order-2 lg:order-1 max-w-xl mx-auto lg:mx-0 w-full relative">
            <div className="absolute -left-12 -top-12 w-48 h-48 bg-accent/20 rounded-full blur-[80px] pointer-events-none" />
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl lg:text-8xl font-heading font-black text-primary tracking-tighter leading-[0.9] mb-8"
            >
              Landscaping In Your <span className="text-secondary italic font-light">Local Area.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-text-dark/70 font-medium mb-10 leading-relaxed max-w-lg"
            >
              Big Tony's Landscaping provides reliable landscaping, lawn care, yard cleanup, and outdoor maintenance services for local homeowners and property owners.
            </motion.p>
            
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-6 bg-white p-6 rounded-[32px] border border-black/5 shadow-xl shadow-primary/5 w-full max-w-sm group hover:-translate-y-1 transition-transform">
                <div className="w-16 h-16 bg-green-soft rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:-rotate-6 transition-all">
                  <MapPin className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <p className="font-heading font-black text-xl text-primary mb-1">Local Service Area</p>
                  <p className="text-sm text-text-dark/60 font-medium tracking-wide">Serving our community proudly</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 flex flex-wrap gap-4">
              <a href="#quote" className="px-8 py-5 bg-primary text-white font-black uppercase tracking-widest text-sm rounded-2xl hover:bg-secondary hover:translate-y-[-2px] transition-all shadow-xl shadow-primary/10">Request Quote</a>
              <a href="#contact" className="px-8 py-5 bg-white text-primary border border-black/10 font-bold uppercase tracking-widest text-sm rounded-2xl hover:bg-bg-light hover:border-black/20 transition-all">Contact Us</a>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 w-full aspect-square md:aspect-video lg:aspect-[4/3] bg-primary rounded-[40px] relative overflow-hidden shadow-2xl shadow-primary/20"
          >
            {/* Abstract Map Graphic */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at center, #FFFFFF 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
            <div className="absolute inset-0 bg-gradient-to-tr from-primary via-transparent to-transparent opacity-80" />
            
            {/* Pulsing Location */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
              <div className="w-64 h-64 bg-accent/10 rounded-full animate-ping absolute" style={{ animationDuration: '3s' }} />
              <div className="w-32 h-32 bg-accent/20 rounded-full absolute animate-pulse" />
              <div className="w-8 h-8 bg-accent rounded-full border-[6px] border-primary relative z-10 shadow-[0_0_40px_rgba(242,201,76,0.5)]" />
            </div>

            {/* Floating Contact Card placeholder */}
            <div className="absolute bottom-8 left-8 right-8 md:left-auto md:right-8 md:w-80 bg-white/10 backdrop-blur-2xl border border-white/20 p-6 rounded-[24px] shadow-2xl">
              <div className="flex items-center gap-3 text-white mb-4">
                <Phone className="w-5 h-5 text-accent" />
                <span className="font-heading font-black text-xl tracking-tight">Ready to start?</span>
              </div>
              <p className="text-sm text-white/70 font-medium mb-6 leading-relaxed">Give us a call to discuss your yard and get a fast estimate.</p>
              <a href="tel:555012YARD" className="block text-center w-full py-4 bg-accent text-primary font-black uppercase tracking-widest text-sm rounded-xl hover:bg-white transition-colors shadow-lg shadow-accent/20">
                Call Now
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
