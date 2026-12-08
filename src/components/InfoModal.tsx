import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import {
  ACADEMICS_DIVISIONS,
  GalleryItem,
  LIFE_AT_VSK_GALLERY,
  NEWS_AND_EVENTS,
  PageRoute,
} from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

export type InfoModalState =
  | { type: 'none' }
  | { type: 'news' }
  | { type: 'division'; divisionId: string }
  | { type: 'gallery'; item: GalleryItem }
  | { type: 'legal'; doc: 'terms' | 'privacy' | 'disclosure' };

interface InfoModalProps {
  state: InfoModalState;
  onClose: () => void;
  onChangeState: (next: InfoModalState) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function InfoModal({
  state,
  onClose,
  onChangeState,
  onNavigate,
}: InfoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = state.type !== 'none';

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const galleryIndex =
    state.type === 'gallery'
      ? LIFE_AT_VSK_GALLERY.findIndex((g) => g.id === state.item.id)
      : -1;

  const handleGalleryStep = (delta: number) => {
    if (galleryIndex < 0) return;
    const nextIdx =
      (galleryIndex + delta + LIFE_AT_VSK_GALLERY.length) % LIFE_AT_VSK_GALLERY.length;
    onChangeState({ type: 'gallery', item: LIFE_AT_VSK_GALLERY[nextIdx] });
  };

  const activeDivision =
    state.type === 'division'
      ? ACADEMICS_DIVISIONS.find((d) => d.id === state.divisionId) ?? ACADEMICS_DIVISIONS[0]
      : null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="w-full max-w-2xl bg-surface text-on-surface border border-hairline p-gutter-xl rounded-none m-auto"
    >
      {state.type === 'news' && (
        <div>
          <header className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-hairline mb-gutter-lg">
            <div>
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                Campus Notices
              </span>
              <h2 className="font-headline text-headline-md text-on-surface mt-1">
                News &amp; Events
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close News and Events"
              className="inline-flex items-center justify-center w-9 h-9 border border-hairline text-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-200 shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </header>

          <div className="flex flex-col divide-y divide-hairline border-t border-b border-hairline">
            {NEWS_AND_EVENTS.map((notice) => (
              <article key={notice.title} className="py-gutter-md flex flex-col gap-1.5">
                <div className="flex items-center gap-2 font-label text-label-sm uppercase text-on-surface-muted">
                  <span>{notice.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{notice.category}</span>
                </div>
                <h3 className="font-headline text-headline-sm text-on-surface">{notice.title}</h3>
                <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                  {notice.detail}
                </p>
              </article>
            ))}
          </div>

          <footer className="flex justify-end pt-gutter-lg">
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('home', 'enquire');
              }}
              className="inline-flex items-center justify-center border border-charcoal bg-transparent text-charcoal px-gutter-lg py-gutter-sm rounded-none uppercase hover:bg-charcoal hover:text-ivory transition-colors duration-200 cursor-pointer"
            >
              <span className="font-label text-label-lg uppercase">Contact Admissions</span>
            </button>
          </footer>
        </div>
      )}

      {state.type === 'division' && activeDivision && (
        <div>
          <header className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-hairline mb-gutter-lg">
            <div>
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                {activeDivision.classes}
              </span>
              <h2 className="font-headline text-headline-md text-on-surface mt-1">
                {activeDivision.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Academic Programme details"
              className="inline-flex items-center justify-center w-9 h-9 border border-hairline text-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-200 shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </header>

          <div className="flex flex-wrap gap-2 pb-gutter-md border-b border-hairline mb-gutter-md">
            {ACADEMICS_DIVISIONS.map((div) => (
              <button
                key={div.id}
                type="button"
                onClick={() => onChangeState({ type: 'division', divisionId: div.id })}
                className={`px-3 py-1.5 font-label text-label-sm uppercase border transition-colors duration-200 cursor-pointer ${
                  div.id === activeDivision.id
                    ? 'border-charcoal bg-charcoal text-ivory'
                    : 'border-hairline bg-surface-container text-on-surface-muted hover:border-charcoal hover:text-on-surface'
                }`}
              >
                {div.title}
              </button>
            ))}
          </div>

          <p className="font-body text-body-md text-on-surface-muted text-pretty mb-gutter-lg">
            {activeDivision.summary}
          </p>

          <div className="bg-surface-container p-gutter-lg border border-hairline mb-gutter-lg">
            <span className="font-label text-label-md uppercase text-on-surface-muted block mb-gutter-sm">
              Core Curriculum &amp; Focus Areas
            </span>
            <ul className="flex flex-col divide-y divide-hairline">
              {activeDivision.subjects.map((subj) => (
                <li key={subj} className="py-2 font-body text-body-sm text-on-surface">
                  {subj}
                </li>
              ))}
            </ul>
          </div>

          <footer className="flex justify-end gap-gutter-md">
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('home', 'enquire');
              }}
              className="inline-flex items-center justify-center border border-charcoal bg-transparent text-charcoal px-gutter-lg py-gutter-sm rounded-none uppercase hover:bg-charcoal hover:text-ivory transition-colors duration-200 cursor-pointer"
            >
              <span className="font-label text-label-lg uppercase">Enquire About Admission</span>
            </button>
          </footer>
        </div>
      )}

      {state.type === 'gallery' && (
        <div>
          <header className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-hairline mb-gutter-lg">
            <div>
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                Life at VSK · 0{galleryIndex + 1} / 0{LIFE_AT_VSK_GALLERY.length}
              </span>
              <h2 className="font-headline text-headline-md text-on-surface mt-1">
                {state.item.caption}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photograph viewer"
              className="inline-flex items-center justify-center w-9 h-9 border border-hairline text-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-200 shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </header>

          <div className="aspect-[4/3] overflow-hidden bg-surface-container mb-gutter-md">
            <ResilientImage
              src={state.item.src}
              alt={state.item.alt}
              fallbackLabel={state.item.caption}
              className="w-full h-full object-cover"
            />
          </div>

          <p className="font-body text-body-md text-on-surface-muted text-pretty mb-gutter-lg">
            {state.item.description}
          </p>

          <footer className="flex items-center justify-between pt-gutter-md border-t border-hairline">
            <button
              type="button"
              onClick={() => handleGalleryStep(-1)}
              aria-label="Previous photograph"
              className="inline-flex items-center gap-2 border border-hairline px-4 py-2 font-label text-label-md uppercase text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-200 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() => handleGalleryStep(1)}
              aria-label="Next photograph"
              className="inline-flex items-center gap-2 border border-hairline px-4 py-2 font-label text-label-md uppercase text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-200 cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </footer>
        </div>
      )}

      {state.type === 'legal' && (
        <div>
          <header className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-hairline mb-gutter-lg">
            <div>
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                Institutional Record
              </span>
              <h2 className="font-headline text-headline-md text-on-surface mt-1">
                {state.doc === 'disclosure' && 'Mandatory Public Disclosure'}
                {state.doc === 'privacy' && 'Privacy Policy'}
                {state.doc === 'terms' && 'Terms of Use'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close document"
              className="inline-flex items-center justify-center w-9 h-9 border border-hairline text-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-200 shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </header>

          {state.doc === 'disclosure' && (
            <dl className="flex flex-col divide-y divide-hairline border-t border-b border-hairline">
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-label text-label-md uppercase text-on-surface-muted">
                  School Name
                </dt>
                <dd className="sm:col-span-2 font-body text-body-sm text-on-surface">
                  Vivekananda Shikya Kendra
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-label text-label-md uppercase text-on-surface-muted">
                  Affiliation
                </dt>
                <dd className="sm:col-span-2 font-body text-body-sm text-on-surface">
                  Board of Secondary Education (BSE), Odisha
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-label text-label-md uppercase text-on-surface-muted">
                  UDISE Code
                </dt>
                <dd className="sm:col-span-2 font-body text-body-sm text-on-surface tabular-nums">
                  21080204501
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-label text-label-md uppercase text-on-surface-muted">
                  Managing Trust
                </dt>
                <dd className="sm:col-span-2 font-body text-body-sm text-on-surface">
                  Vivekananda Educational Trust, Kuruda, Bahanaga, Balasore
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-label text-label-md uppercase text-on-surface-muted">
                  Principal
                </dt>
                <dd className="sm:col-span-2 font-body text-body-sm text-on-surface">
                  Smt. Manorama Mishra (M.A., B.Ed.)
                </dd>
              </div>
            </dl>
          )}

          {state.doc === 'privacy' && (
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Contact details submitted through the Admissions Enquiry, Fee Schedule Request, or VSK
              Notes circular form are used strictly by the Vivekananda Shikya Kendra Kuruda
              administrative office to share admission schedules, fee structures, and school notices
              with parents and guardians.
            </p>
          )}

          {state.doc === 'terms' && (
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              All academic calendars, board examination highlights, and campus notices published on
              this website are maintained for families of Vivekananda Shikya Kendra, Kuruda. For
              certified transcripts, transfer certificates, or admission verification, please visit
              the school office during working hours (Mon–Sat, 7:30 AM – 2:00 PM).
            </p>
          )}
        </div>
      )}
    </dialog>
  );
}
