import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { AcademyView } from './components/AcademyView';
import { BookingModal, SavedBooking } from './components/BookingModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { PortfolioLightboxModal } from './components/PortfolioLightboxModal';
import { ServiceMenuView } from './components/ServiceMenuView';
import { buildWhatsAppUrl, PortfolioItem, RouteView } from './data/studioData';

const STORAGE_KEY = 'the_blush_bookings_v1';

function parseInitialRoute(): RouteView {
  const hash = window.location.hash;
  if (hash.startsWith('#/services')) return 'services';
  if (hash.startsWith('#/academy')) return 'academy';
  return 'home';
}

function loadSavedBookings(): SavedBooking[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [currentView, setCurrentView] = useState<RouteView>(parseInitialRoute);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingModalMode, setBookingModalMode] = useState<'form' | 'saved'>('form');
  const [preselectedItem, setPreselectedItem] = useState<string | undefined>(undefined);
  const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioItem | null>(null);
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>(loadSavedBookings);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentView(parseInitialRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const persistBookings = (next: SavedBooking[]) => {
    setSavedBookings(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors gracefully
    }
  };

  const handleNavigate = (view: RouteView, sectionId?: string) => {
    setCurrentView(view);
    const nextHash = view === 'home' ? '#/' : `#/${view}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }

    if (sectionId && sectionId !== 'top') {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenBooking = (item?: string) => {
    setPreselectedItem(item);
    setBookingModalMode('form');
    setBookingModalOpen(true);
  };

  const handleOpenBookingsDrawer = () => {
    setBookingModalMode('saved');
    setBookingModalOpen(true);
  };

  const handleSaveBooking = (booking: SavedBooking) => {
    persistBookings([booking, ...savedBookings]);
  };

  const handleDeleteBooking = (id: string) => {
    persistBookings(savedBookings.filter((b) => b.id !== id));
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
        savedBookingsCount={savedBookings.length}
        onOpenBookingsDrawer={handleOpenBookingsDrawer}
      />

      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
            onSelectPortfolio={setSelectedPortfolio}
          />
        )}
        {currentView === 'services' && (
          <ServiceMenuView
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
          />
        )}
        {currentView === 'academy' && (
          <AcademyView
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* Floating Green WhatsApp Button */}
      <a
        href={buildWhatsAppUrl(
          currentView === 'academy'
            ? 'Hello The Blush by Aditi, I have an academy course enquiry.'
            : 'Hello The Blush by Aditi, I have a booking enquiry.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with The Blush on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-whatsapp text-on-whatsapp shadow-lg hover:scale-105 transition-transform duration-150"
      >
        <MessageCircle className="w-6 h-6" aria-hidden="true" />
      </a>

      <BookingModal
        isOpen={bookingModalOpen}
        mode={bookingModalMode}
        preselectedItem={preselectedItem}
        savedBookings={savedBookings}
        onClose={() => setBookingModalOpen(false)}
        onSwitchMode={setBookingModalMode}
        onSaveBooking={handleSaveBooking}
        onDeleteBooking={handleDeleteBooking}
      />

      <PortfolioLightboxModal
        item={selectedPortfolio}
        onClose={() => setSelectedPortfolio(null)}
        onBookLook={(itemTitle) => handleOpenBooking(itemTitle)}
      />
    </div>
  );
}
