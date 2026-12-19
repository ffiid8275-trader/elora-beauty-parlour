import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { About } from '@/components/About';
import { Gallery } from '@/components/Gallery';
import { Appointment } from '@/components/Appointment';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-pearl font-body text-plum">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Appointment />
      </main>
      <Footer />
    </div>
  );
}

export default App;
