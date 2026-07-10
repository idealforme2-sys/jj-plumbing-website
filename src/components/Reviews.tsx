import { MapPin, Star } from 'lucide-react';
import { reviews } from '../data/site';

export function Reviews() {
  return (
    <section id="reviews" className="bg-[#12181b] py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="section-kicker text-[#83c95b]">Local proof</p>
            <h2 className="section-title text-white">Trusted where details matter.</h2>
          </div>
          <div className="hidden items-center gap-2 rounded-md border border-white/10 px-4 py-3 text-sm font-bold text-white md:flex">
            <Star size={16} fill="#83c95b" className="text-[#83c95b]" /> 4.9 average rating
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <article key={review.name} className="site-card rounded-lg p-6">
              <div className="mb-8 flex gap-1 text-[#83c95b]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-lg font-semibold leading-8 text-white">"{review.quote}"</p>
              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="font-extrabold text-white">{review.name}</p>
                <p className="mt-1 flex items-center gap-1 text-sm text-[#a8b0b8]">
                  <MapPin size={14} /> {review.area}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
