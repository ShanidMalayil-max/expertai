import { ThemeProvider } from './hooks/useTheme';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Products } from './components/Products';
import { Research } from './components/Research';
import { BusinessIntelligence } from './components/BusinessIntelligence';
import { GlobalClients } from './components/GlobalClients';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <Header />
        <Hero />
        <About />
        <Services />
        <Products />
        <Research />
        <BusinessIntelligence />
        <GlobalClients />
        <Contact />
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;