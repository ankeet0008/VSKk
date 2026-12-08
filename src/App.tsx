import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { FeeStructureModal } from './components/FeeStructureModal';
import { Header } from './components/Header';
import { InfoModal, InfoModalState } from './components/InfoModal';
import { PageRoute } from './data/schoolData';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';

function parseRouteFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  return window.location.hash.startsWith('#/about') ? 'about' : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(parseRouteFromHash);
  const [feesModalOpen, setFeesModalOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<InfoModalState>({ type: 'none' });

  useEffect(() => {
    document.title =
      currentPage === 'about'
        ? 'About — Vivekananda Shikya Kendra, Kuruda'
        : 'Vivekananda Shikya Kendra — Kuruda, Balasore, Odisha';
  }, [currentPage]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback(
    (targetPage: PageRoute, sectionId?: string) => {
      const pageChanged = targetPage !== currentPage;
      setCurrentPage(targetPage);

      const newHash = targetPage === 'about' ? '#/about' : '#/';
      if (window.location.hash !== newHash) {
        window.history.pushState(null, '', newHash);
      }

      const scrollTarget = () => {
        if (!sectionId || sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (pageChanged) {
        window.requestAnimationFrame(() => {
          window.setTimeout(scrollTarget, 40);
        });
      } else {
        scrollTarget();
      }
    },
    [currentPage]
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenFees={() => setFeesModalOpen(true)}
        onOpenNews={() => setInfoModal({ type: 'news' })}
        onSelectDivision={(divisionId) =>
          setInfoModal({ type: 'division', divisionId })
        }
      />

      <main id="top" className="flex-1">
        {currentPage === 'home' ? (
          <HomePage
            onNavigate={handleNavigate}
            onSelectGalleryItem={(item) => setInfoModal({ type: 'gallery', item })}
            onSelectDivision={(divisionId) =>
              setInfoModal({ type: 'division', divisionId })
            }
          />
        ) : (
          <AboutPage onNavigate={handleNavigate} />
        )}
      </main>

      <Footer
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenNews={() => setInfoModal({ type: 'news' })}
        onOpenLegal={(doc) => setInfoModal({ type: 'legal', doc })}
        onSelectDivision={(divisionId) =>
          setInfoModal({ type: 'division', divisionId })
        }
      />

      <FeeStructureModal
        isOpen={feesModalOpen}
        onClose={() => setFeesModalOpen(false)}
      />

      <InfoModal
        state={infoModal}
        onClose={() => setInfoModal({ type: 'none' })}
        onChangeState={setInfoModal}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
