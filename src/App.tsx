
import './App.css';
import Hero from './components/Hero';
import BrandValues from './components/BrandValues';
import MenuHighlights from './components/MenuHighlights';
import OurStory from './components/OurStory';
import ExperienceGallery from './components/ExperienceGallery';
import Testimonials from './components/Testimonials';
import FindYourCorner from './components/FindYourCorner';
import Footer from './components/Footer';

function App() {
  return (
    <main>
      <Hero />
      <BrandValues />
      <MenuHighlights />
      <OurStory />
      <ExperienceGallery />
      <Testimonials />
      <FindYourCorner />
      <Footer />
    </main>
  );
}

export default App;