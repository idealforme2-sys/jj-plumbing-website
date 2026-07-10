import { brand, services } from '../data/site';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <>
      <section className="bg-[#83c95b] px-5 py-16 text-center text-[#0b1012]">
        <h2 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-normal sm:text-5xl">
          Stop small plumbing problems before they become water damage.
        </h2>
        <div className="mt-8">
          <a href={brand.phoneHref} className="focus-ring inline-flex rounded-md bg-[#0b1012] px-6 py-4 text-sm font-extrabold text-white">
            Call {brand.phone}
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0b1012] px-5 py-12 text-sm text-[#a8b0b8]">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
          <div>
            <BrandLogo />
            <p className="mt-4 max-w-md leading-6">
              Licensed residential plumbing for urgent repairs, drains, water heaters, and clean fixture work. {brand.license}.
            </p>
          </div>
          <div>
            <h3 className="font-extrabold text-white">Services</h3>
            <ul className="mt-4 space-y-2">
              {services.map((service) => (
                <li key={service.title}>{service.title}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-extrabold text-white">Contact</h3>
            <ul className="mt-4 space-y-2">
              <li>{brand.phone}</li>
              <li>{brand.email}</li>
              <li>123 Industrial Pkwy</li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
