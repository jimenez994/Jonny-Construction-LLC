import Hero from '@/components/Hero';
import ServicesOverview from '@/components/ServicesOverview';
import FeaturedProjects from '@/components/FeaturedProjects';
import WhyChooseUs from '@/components/WhyChooseUs';
import Testimonials from '@/components/Testimonials';
import QuoteForm from '@/components/QuoteForm';
import CallToAction from '@/components/CallToAction';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <FeaturedProjects />
      <WhyChooseUs />
      <Testimonials />
      <CallToAction />
      <QuoteForm />
    </>
  );
}
