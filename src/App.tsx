import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Hero } from './sections/Hero';
import { Services } from './sections/Services';
import { ServiceDetails } from './sections/ServiceDetails';
import { WhyUs } from './sections/WhyUs';
import { Network } from './sections/Network';
import { BranchLocator } from './sections/BranchLocator';
import { Partners } from './sections/Partners';
import { FAQ } from './sections/FAQ';
import { Contact } from './sections/Contact';
import { Quote } from './sections/Quote';

function App() {
  return (
    <div className="font-body antialiased">
      <Header />
      <main>
        <Hero />
        <Partners />
        <Services />
        <ServiceDetails />
        <WhyUs />
        <BranchLocator />
        <Network />
        <FAQ />
        <Contact />
        <Quote />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
