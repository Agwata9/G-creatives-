import Hero from '@/src/components/Hero';
import Services from '@/src/components/Services';
import Portfolio from '@/src/components/Portfolio';
import About from '@/src/components/About';
import ContactCTA from '@/src/components/ContactCTA';

export default function Homepage() {
  return (
    <main>
      <Hero />
      <Services />
      <Portfolio />
      <About />
      <ContactCTA />
    </main>
  );
}
