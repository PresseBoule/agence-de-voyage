import { useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { LoadingScreen } from './components/LoadingScreen';
import { ModernNavigation } from './components/ModernNavigation';
import { ModernHero } from './components/ModernHero';
import { ModernExperience } from './components/ModernExperience';
import { ModernDestinations } from './components/ModernDestinations';
import { ModernTestimonials } from './components/ModernTestimonials';
import { ModernFooter } from './components/ModernFooter';
import { ContactPage } from './pages/ContactPage';
import { DestinationPage } from './pages/DestinationPage';
import { AllDestinationsPage } from './pages/AllDestinationsPage';

type Page = 'home' | 'contact' | 'destination' | 'all-destinations';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedDestination, setSelectedDestination] = useState<any>(null);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDestinationClick = (destination: any) => {
    setSelectedDestination(destination);
    setCurrentPage('destination');
  };

  if (isLoading) {
    return <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />;
  }

  if (currentPage === 'contact') {
    return (
      <>
        <CustomCursor />
        <ContactPage onBack={() => handleNavigate('home')} />
      </>
    );
  }

  if (currentPage === 'destination' && selectedDestination) {
    return (
      <>
        <CustomCursor />
        <DestinationPage
          destination={selectedDestination}
          onBack={() => handleNavigate('home')}
          onContact={() => handleNavigate('contact')}
        />
      </>
    );
  }

  if (currentPage === 'all-destinations') {
    return (
      <>
        <CustomCursor />
        <AllDestinationsPage
          onBack={() => handleNavigate('home')}
          onDestinationClick={handleDestinationClick}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen cursor-none" style={{ backgroundColor: '#10383A' }}>
      <CustomCursor />
      <ModernNavigation onContactClick={() => handleNavigate('contact')} />
      <div id="accueil">
        <ModernHero onContactClick={() => handleNavigate('contact')} />
      </div>
      <div id="services">
        <ModernExperience />
      </div>
      <div id="destinations">
        <ModernDestinations 
          onDestinationClick={handleDestinationClick}
          onViewAllClick={() => handleNavigate('all-destinations')}
        />
      </div>
      <div id="temoignages">
        <ModernTestimonials />
      </div>
      <div id="contact">
        <ModernFooter onContactClick={() => handleNavigate('contact')} />
      </div>
    </div>
  );
}
