import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ChevronDown, X } from 'lucide-react';
import { useState } from 'react';
import { faqs } from '../data/site';

export function CoverageFaq() {
  const [zip, setZip] = useState('');
  const [covered, setCovered] = useState<boolean | null>(null);
  const [open, setOpen] = useState(0);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setCovered(/^\d{5}$/.test(zip) ? zip.startsWith('9') : false);
  };

  return (
    <section id="coverage" className="bg-[#0b1012] py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="section-kicker text-[#8fb3c7]">Coverage</p>
          <h2 className="section-title text-white">Check priority service in your area.</h2>
          <form onSubmit={submit} className="mt-8 flex max-w-md gap-2">
            <input
              value={zip}
              onChange={(event) => {
                setZip(event.target.value.replace(/\D/g, '').slice(0, 5));
                setCovered(null);
              }}
              inputMode="numeric"
              placeholder="Zip code"
              className="focus-ring min-w-0 flex-1 rounded-md border border-white/15 bg-white/[.06] px-4 py-3 font-semibold text-white placeholder:text-[#a8b0b8]"
            />
            <button type="submit" className="focus-ring rounded-md bg-[#f5f0e8] px-5 py-3 text-sm font-extrabold text-[#0b1012]">
              Check
            </button>
          </form>

          {covered !== null && (
            <div className={`mt-4 flex max-w-md gap-3 rounded-lg border p-4 ${covered ? 'border-[#83c95b]/40 bg-[#83c95b]/10 text-[#dfffce]' : 'border-[#c67945]/40 bg-[#c67945]/10 text-[#ffd9bf]'}`}>
              {covered ? <CheckCircle2 className="shrink-0" /> : <X className="shrink-0" />}
              <p className="text-sm font-semibold">
                {covered ? 'You are in the priority dispatch zone.' : 'Call dispatch and we will confirm availability manually.'}
              </p>
            </div>
          )}
        </div>

        <div className="space-y-3">
          {faqs.map(([question, answer], index) => (
            <div key={question} className="rounded-lg border border-white/10 bg-white/[.04]">
              <button
                type="button"
                onClick={() => setOpen(open === index ? -1 : index)}
                className="focus-ring flex w-full items-center justify-between gap-4 rounded-lg p-5 text-left font-extrabold text-white"
              >
                {question}
                <ChevronDown className={`shrink-0 transition ${open === index ? 'rotate-180' : ''}`} size={18} />
              </button>
              <AnimatePresence>
                {open === index && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="border-t border-white/10 px-5 py-4 text-sm leading-6 text-[#a8b0b8]">{answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
