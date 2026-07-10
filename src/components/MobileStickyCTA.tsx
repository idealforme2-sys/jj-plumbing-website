import { PhoneCall } from 'lucide-react';
import { brand } from '../data/site';

export function MobileStickyCTA() {
  return (
    <div className="glass-nav fixed inset-x-0 bottom-0 z-40 p-3 md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a href={brand.phoneHref} className="focus-ring flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#f5f0e8] text-sm font-extrabold text-[#0b1012]">
          <PhoneCall size={17} /> Call
        </a>
        <a href="#quote-tool" className="focus-ring flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/15 bg-white/10 text-sm font-extrabold text-white">
          Book
        </a>
      </div>
    </div>
  );
}
