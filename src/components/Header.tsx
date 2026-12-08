import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { ACADEMICS_DIVISIONS, IMAGES, PageRoute } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenFees: () => void;
  onOpenNews: () => void;
  onSelectDivision: (divisionId: string) => void;
}

export function Header({
  currentPage,
  onNavigate,
  onOpenFees,
  onOpenNews,
  onSelectDivision,
}: HeaderProps) {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileAcademicsOpen, setMobileAcademicsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMegaMenuOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMegaMenuOpen(false);
        setMobileDrawerOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMegaMenuOpen(false);
    setMobileDrawerOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <>
      <header ref={headerRef} className="sticky top-0 z-40 bg-surface border-b border-hairline">
        {/* Top Utility Bar */}
        <div className="border-b border-hairline bg-surface-container py-gutter-xs px-gutter-lg">
          <p className="text-center font-label text-label-md uppercase text-on-surface-muted tracking-widest">
            ACADEMICS · CHARACTER · SPORTS
          </p>
        </div>

        {/* Main Navigation Bar */}
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-lg relative">
          {/* Brand / Crest */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'top');
            }}
            className="flex items-center gap-gutter-md min-w-0 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-charcoal"
          >
            <ResilientImage
              src={IMAGES.crest}
              alt="Vivekananda Shikya Kendra Crest"
              fallbackLabel="VSK"
              className="w-11 h-11 object-cover border border-hairline shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-headline-sm text-on-surface leading-tight whitespace-nowrap truncate">
                Vivekananda Shikya Kendra
              </span>
              <span className="font-label text-label-sm uppercase text-on-surface-muted mt-1 whitespace-nowrap">
                Kuruda · Balasore
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden xl:flex items-center gap-gutter-lg">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home', 'top');
              }}
              className={`font-label text-label-md uppercase transition-colors duration-200 pb-1 whitespace-nowrap shrink-0 ${
                currentPage === 'home'
                  ? 'text-on-surface border-b border-charcoal'
                  : 'text-on-surface-muted hover:text-on-surface'
              }`}
            >
              Home
            </a>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('about', 'top');
              }}
              className={`font-label text-label-md uppercase transition-colors duration-200 pb-1 whitespace-nowrap shrink-0 ${
                currentPage === 'about'
                  ? 'text-on-surface border-b border-charcoal'
                  : 'text-on-surface-muted hover:text-on-surface'
              }`}
            >
              About
            </a>

            {/* Academics Mega Dropdown Trigger */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={megaMenuOpen}
                aria-controls="academics-mega-menu"
                onClick={() => setMegaMenuOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 font-label text-label-md uppercase transition-colors duration-200 pb-1 whitespace-nowrap shrink-0 cursor-pointer ${
                  megaMenuOpen
                    ? 'text-on-surface border-b border-charcoal'
                    : 'text-on-surface-muted hover:text-on-surface'
                }`}
              >
                <span>Academics</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    megaMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <a
              href="#admissions"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home', 'admissions');
              }}
              className="font-label text-label-md uppercase text-on-surface-muted hover:text-on-surface transition-colors duration-200 pb-1 whitespace-nowrap shrink-0"
            >
              Admissions
            </a>

            <a
              href="#signature-program"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home', 'signature-program');
              }}
              className="font-label text-label-md uppercase text-on-surface-muted hover:text-on-surface transition-colors duration-200 pb-1 whitespace-nowrap shrink-0"
            >
              Campus Life
            </a>

            <a
              href="#life-at-vsk"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home', 'life-at-vsk');
              }}
              className="font-label text-label-md uppercase text-on-surface-muted hover:text-on-surface transition-colors duration-200 pb-1 whitespace-nowrap shrink-0"
            >
              Gallery
            </a>

            <button
              type="button"
              onClick={() => {
                setMegaMenuOpen(false);
                onOpenNews();
              }}
              className="font-label text-label-md uppercase text-on-surface-muted hover:text-on-surface transition-colors duration-200 pb-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              News &amp; Events
            </button>

            <button
              type="button"
              onClick={() => {
                setMegaMenuOpen(false);
                onOpenFees();
              }}
              className="font-label text-label-md uppercase text-on-surface-muted hover:text-on-surface transition-colors duration-200 pb-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Fees
            </button>

            <a
              href="#footer-contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(currentPage, 'footer-contact');
              }}
              className="font-label text-label-md uppercase text-on-surface-muted hover:text-on-surface transition-colors duration-200 pb-1 whitespace-nowrap shrink-0"
            >
              Contact
            </a>

            <a
              href="#enquire"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(currentPage, 'enquire');
              }}
              className="inline-flex items-center justify-center border border-charcoal bg-transparent text-charcoal px-gutter-lg py-gutter-sm rounded-none uppercase transition-colors duration-200 hover:bg-charcoal hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-charcoal whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg uppercase">Enquire</span>
            </a>
          </nav>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileDrawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileDrawerOpen(true)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 border border-hairline text-charcoal hover:border-charcoal transition-colors duration-200 cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Academics Mega Menu Panel */}
        {megaMenuOpen && (
          <div
            id="academics-mega-menu"
            className="hidden xl:block absolute left-0 right-0 top-full bg-surface border-b border-hairline z-50"
            role="region"
            aria-label="Academics programmes"
          >
            <div className="max-w-7xl mx-auto px-gutter-xl py-gutter-xl grid grid-cols-5 gap-gutter-xl">
              {ACADEMICS_DIVISIONS.map((division, idx) => (
                <div
                  key={division.id}
                  className={`flex flex-col gap-gutter-sm ${
                    idx < ACADEMICS_DIVISIONS.length - 1
                      ? 'border-r border-hairline pr-gutter-lg'
                      : ''
                  }`}
                >
                  <span className="font-label text-label-md uppercase text-on-surface-muted">
                    {division.title}
                  </span>
                  <ul className="flex flex-col gap-gutter-xs mt-1">
                    {division.subjects.map((subject) => (
                      <li key={subject}>
                        <button
                          type="button"
                          onClick={() => {
                            setMegaMenuOpen(false);
                            onSelectDivision(division.id);
                          }}
                          className="text-left font-body text-body-sm text-on-surface hover:text-on-surface-muted transition-colors cursor-pointer"
                        >
                          {subject}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* MOBILE FULL-SCREEN IVORY MENU */}
      {mobileDrawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 z-50 bg-surface text-on-surface overflow-y-auto p-gutter-lg flex flex-col justify-between xl:hidden"
        >
          <div>
            <div className="flex items-center justify-between pb-gutter-md border-b border-hairline">
              <span className="font-headline text-headline-sm">Vivekananda Shikya Kendra</span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileDrawerOpen(false)}
                className="inline-flex items-center justify-center w-10 h-10 border border-hairline text-charcoal cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-md py-gutter-xl">
              <button
                type="button"
                onClick={() => handleLinkClick('home', 'top')}
                className="text-left font-headline text-headline-md text-on-surface cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('about', 'top')}
                className="text-left font-headline text-headline-md text-on-surface cursor-pointer"
              >
                About
              </button>
              <div className="border-y border-hairline py-gutter-md">
                <button
                  type="button"
                  onClick={() => setMobileAcademicsOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between font-headline text-headline-md text-on-surface cursor-pointer"
                >
                  <span>Academics</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-200 ${
                      mobileAcademicsOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileAcademicsOpen && (
                  <div className="pt-gutter-md pl-gutter-md flex flex-col gap-gutter-sm">
                    {ACADEMICS_DIVISIONS.map((div) => (
                      <button
                        key={div.id}
                        type="button"
                        onClick={() => {
                          setMobileDrawerOpen(false);
                          onSelectDivision(div.id);
                        }}
                        className="text-left font-label text-label-md uppercase text-on-surface-muted hover:text-on-surface cursor-pointer"
                      >
                        {div.title}: {div.classes}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => handleLinkClick('home', 'admissions')}
                className="text-left font-headline text-headline-md text-on-surface cursor-pointer"
              >
                Admissions
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('home', 'signature-program')}
                className="text-left font-headline text-headline-md text-on-surface cursor-pointer"
              >
                Campus Life
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('home', 'life-at-vsk')}
                className="text-left font-headline text-headline-md text-on-surface cursor-pointer"
              >
                Gallery
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileDrawerOpen(false);
                  onOpenNews();
                }}
                className="text-left font-headline text-headline-md text-on-surface cursor-pointer"
              >
                News &amp; Events
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileDrawerOpen(false);
                  onOpenFees();
                }}
                className="text-left font-headline text-headline-md text-on-surface cursor-pointer"
              >
                Fees
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick(currentPage, 'footer-contact')}
                className="text-left font-headline text-headline-md text-on-surface cursor-pointer"
              >
                Contact
              </button>
            </nav>
          </div>
          <div className="pt-gutter-lg border-t border-hairline">
            <button
              type="button"
              onClick={() => handleLinkClick(currentPage, 'enquire')}
              className="w-full inline-flex items-center justify-center border border-charcoal bg-transparent text-charcoal px-gutter-xl py-gutter-md uppercase hover:bg-charcoal hover:text-ivory transition-colors duration-200 cursor-pointer"
            >
              <span className="font-label text-label-lg uppercase">Begin Your Journey</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
