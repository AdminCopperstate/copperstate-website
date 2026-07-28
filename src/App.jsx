import Header from './components/Header';
import LocationTicker from './components/LocationTicker';
import Hero from './components/Hero';
import Services from './components/Services';
import Flywheel from './components/Flywheel';
import Capability from './components/Capability';
import Equipment from './components/Equipment';
import WhyUs from './components/WhyUs';
import CoreValues from './components/CoreValues';
import Partnerships from './components/Partnerships';
import NpsScore from './components/NpsScore';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <Hero />
        <LocationTicker />
        <Services />
        <Flywheel />
        <Capability />
        <Equipment />
        <WhyUs />
        <CoreValues />
        <Partnerships />
        <NpsScore />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
