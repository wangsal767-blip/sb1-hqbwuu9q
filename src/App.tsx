import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CarShowcase } from './components/CarShowcase';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero />
      <CarShowcase />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
