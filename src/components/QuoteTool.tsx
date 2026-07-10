import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, PhoneCall, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { brand } from '../data/site';
import { ButtonLink } from './ButtonLink';

const symptoms = ['Active leak or burst pipe', 'Clogged drain or sewer backup', 'No hot water', 'Low pressure or noisy pipes', 'Fixture or remodel install'];
const urgencies = ['Emergency today', 'Soon this week', 'Planning ahead'];

export function QuoteTool() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ symptom: '', urgency: '' });
  const emergency = data.symptom.includes('leak') || data.urgency.includes('Emergency');

  const select = (key: 'symptom' | 'urgency', value: string) => {
    setData((current) => ({ ...current, [key]: value }));
    setStep((current) => Math.min(current + 1, 3));
  };

  return (
    <section id="quote-tool" className="bg-[#0b1012] py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
        <div>
          <p className="section-kicker text-[#83c95b]">Fast triage</p>
          <h2 className="section-title text-white">Tell us what broke. We route the right truck.</h2>
          <p className="mt-5 text-base leading-7 text-[#a8b0b8]">
            Quick triage helps dispatch understand the risk level before a technician is assigned.
          </p>
        </div>

        <div className="site-card min-h-[420px] rounded-lg p-6 sm:p-8">
          <div className="mb-8 grid grid-cols-3 gap-2">
            {[1, 2, 3].map((item) => (
              <div key={item} className={`h-1 rounded-full ${step >= item ? 'bg-[#83c95b]' : 'bg-white/10'}`} />
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <QuestionStep title="What is happening?" options={symptoms} onSelect={(value) => select('symptom', value)} />
            )}

            {step === 2 && (
              <motion.div key="urgency" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }}>
                <QuestionStep title="How urgent is it?" options={urgencies} onSelect={(value) => select('urgency', value)} />
                <button type="button" onClick={() => setStep(1)} className="focus-ring mt-5 rounded-md text-sm font-bold text-[#a8b0b8] hover:text-white">
                  Back
                </button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="result" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
                <ShieldCheck className={emergency ? 'text-[#c67945]' : 'text-[#83c95b]'} size={46} />
                <h3 className="mt-5 text-2xl font-extrabold text-white">
                  {emergency ? 'Priority dispatch recommended' : 'Standard service visit recommended'}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-6 text-[#a8b0b8]">
                  {emergency
                    ? 'Call now so dispatch can walk you through shut-off steps and place you in the emergency queue.'
                    : 'A technician can inspect the issue, explain options, and quote the work before repair.'}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href={brand.phoneHref}>
                    <PhoneCall size={18} /> Call dispatch
                  </ButtonLink>
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setData({ symptom: '', urgency: '' });
                    }}
                    className="focus-ring rounded-md border border-white/20 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
                  >
                    Start over
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function QuestionStep({ title, options, onSelect }: { title: string; options: string[]; onSelect: (value: string) => void }) {
  return (
    <motion.div key={title} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }}>
      <h3 className="text-2xl font-extrabold text-white">{title}</h3>
      <div className="mt-6 grid gap-3">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onSelect(option)}
            className="focus-ring flex items-center justify-between rounded-md border border-white/10 bg-white/[.04] p-4 text-left font-semibold text-white hover:border-[#83c95b]"
          >
            {option}
            <ChevronRight size={18} />
          </button>
        ))}
      </div>
    </motion.div>
  );
}
