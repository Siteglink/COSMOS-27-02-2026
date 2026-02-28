import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import GallerySimple from './components/GallerySimple';
import History from './components/History';
import Team from './components/Team';
import Justification from './components/Justification';
import Sponsors from './components/Sponsors';
import ImpactCards from './components/ImpactCards';
import Mission from './components/Mission';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main id="hero">
        <Hero />
        <About />
        <GallerySimple />
        <History />
        <Team />
        <Justification />
        <Sponsors />
        <ImpactCards />
        <Mission />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
