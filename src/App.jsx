import Navbar from './components/Navbar';
import ScrollHeroModel from './components/ScrollHeroModel';
import HardwareBreakdown from './components/HardwareBreakdown';
import OpticalLinkSimulator from './components/OpticalLinkSimulator';
import DocumentaryTheater from './components/DocumentaryTheater';
import ApplicationsSection from './components/ApplicationsSection';
import ComparisonSection from './components/ComparisonSection';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <ScrollHeroModel />
        <HardwareBreakdown />
        <OpticalLinkSimulator />
        <DocumentaryTheater />
        <ApplicationsSection />
        <ComparisonSection />
      </main>
      <footer className="footer">
        <div className="container footer__inner">
          <span>Made by Students</span>
        </div>
      </footer>
    </>
  );
}
