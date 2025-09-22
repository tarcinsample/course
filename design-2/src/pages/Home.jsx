import Hero from '../components/home/Hero';
import FeatureSection from '../components/home/FeatureSection';
import Testimonials from '../components/home/Testimonials';
import PricingPreview from '../components/home/PricingPreview';
import FaqSection from '../components/home/FaqSection';
import CtaSection from '../components/home/CtaSection';

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureSection />
      <Testimonials />
      <PricingPreview />
      <FaqSection />
      <CtaSection />
    </>
  );
}
