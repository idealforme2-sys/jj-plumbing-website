import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Leaf } from "lucide-react";

interface Props {
  onComplete: () => void;
}

export default function CinematicEntrance({ onComplete }: Props) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 2800; // Match timing for a smooth exit

    const updateProgress = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      
      if (elapsed < duration) {
        const t = elapsed / duration;
        // Ease out quad
        const currentProgress = Math.floor(t * (2 - t) * 100);
        setProgress(Math.min(currentProgress, 100));
        requestAnimationFrame(updateProgress);
      } else {
        setProgress(100);
      }
    };

    updateProgress();
  }, []);

  return (
    <motion.div
      exit={{ y: "-100vh", opacity: 0, transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg-light overflow-hidden"
    >
      <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/20 blur-[150px] opacity-30 rounded-full translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-green-soft/40 blur-[150px] opacity-30 rounded-full -translate-x-1/3 translate-y-1/3" />
      
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
        
        {/* HUGE Backdrop Number */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[45vw] md:text-[35vw] font-black text-primary/[0.04] font-heading pointer-events-none tabular-nums z-[-1] leading-none tracking-tighter"
        >
          {progress}
        </motion.div>

        {/* Cinematic Split Text */}
        <div className="overflow-hidden pb-2 md:pb-4">
          <motion.h1 
            initial={{ y: "110%", rotate: 2 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-[7rem] lg:text-[10rem] font-heading font-black text-primary tracking-tighter leading-none text-center flex items-center justify-center gap-4"
          >
             BIG TONY'S <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}><Leaf className="w-12 h-12 md:w-24 md:h-24 text-accent hidden sm:block" /></motion.div>
          </motion.h1>
        </div>
        <div className="overflow-hidden mt-[-10px] md:mt-[-20px] pb-4">
          <motion.h1 
            initial={{ y: "-110%", rotate: -2 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ WebkitTextStroke: "2px #1B3B36" }}
            className="text-6xl md:text-[7rem] lg:text-[10rem] font-heading font-black text-transparent opacity-80 tracking-tighter leading-none text-center"
          >
             LANDSCAPING
          </motion.h1>
        </div>

        {/* Thin elegant loader */}
        <motion.div 
           className="absolute bottom-16 w-full max-w-[24rem] px-8 flex flex-col gap-4"
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.8, duration: 1 }}
        >
           <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-primary/60">
             <span>Loading Experience</span>
             <span className="tabular-nums text-primary">0{progress}%</span>
           </div>
           <div className="h-1 w-full bg-primary/10 relative overflow-hidden rounded-full">
             <motion.div
                className="absolute inset-y-0 left-0 bg-accent rounded-full shadow-[0_0_10px_rgba(242,201,76,0.5)]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "linear", duration: 0.1 }}
             />
           </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
