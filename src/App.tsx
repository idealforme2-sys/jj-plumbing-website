import { CoverageFaq } from './components/CoverageFaq';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MobileStickyCTA } from './components/MobileStickyCTA';
import { Navigation } from './components/Navigation';
import { Process } from './components/Process';
import { QuoteTool } from './components/QuoteTool';
import { Reviews } from './components/Reviews';
import { Services } from './components/Services';
import './styles.css';

export default function App() {
  return (
    <div className="site-shell min-h-screen pb-20 text-white md:pb-0">
      <Navigation />
      <main>
        <Hero />
        <Services />
        <Process />
        <QuoteTool />
        <Reviews />
        <CoverageFaq />
      </main>
      <Footer />
      <MobileStickyCTA />
    </div>
  );
}
