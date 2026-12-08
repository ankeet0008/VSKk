import { FormEvent, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

interface FeeStructureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FeeStructureModal({ isOpen, onClose }: FeeStructureModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [classLevel, setClassLevel] = useState('Pre-Primary');
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(localStorage.getItem('vsk_fee_requests') || '[]');
      existing.push({
        firstName,
        lastName,
        email,
        phone,
        classLevel,
        requestedAt: new Date().toISOString(),
      });
      localStorage.setItem('vsk_fee_requests', JSON.stringify(existing));
    } catch {
      // Ignore storage errors
    }
    setSubmitted(true);
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setConsent(false);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      aria-labelledby="fee-modal-title"
      aria-describedby="fee-modal-desc"
      className="w-full max-w-lg bg-surface text-on-surface border border-hairline p-gutter-xl rounded-none m-auto"
    >
      <header className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-hairline mb-gutter-lg">
        <div>
          <h2 id="fee-modal-title" className="font-headline text-headline-md text-on-surface">
            Fee Structure
          </h2>
          <p id="fee-modal-desc" className="font-body text-body-sm text-on-surface-muted mt-1">
            Annual tuition and development fees vary by class level. Leave your details below and
            our office will send the 2026–27 fee schedule.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Fee Structure dialog"
          className="inline-flex items-center justify-center w-9 h-9 border border-hairline text-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-200 shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase text-on-surface-muted">
              First Name
            </span>
            <input
              type="text"
              required
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
                setSubmitted(false);
              }}
              placeholder="First name"
              className="w-full bg-surface-elevated border border-hairline px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none rounded-none"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase text-on-surface-muted">
              Last Name
            </span>
            <input
              type="text"
              required
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value);
                setSubmitted(false);
              }}
              placeholder="Last name"
              className="w-full bg-surface-elevated border border-hairline px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none rounded-none"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase text-on-surface-muted">
              Email
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubmitted(false);
              }}
              placeholder="you@example.com"
              className="w-full bg-surface-elevated border border-hairline px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none rounded-none"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase text-on-surface-muted">
              Phone
            </span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setSubmitted(false);
              }}
              placeholder="+91 98610 00000"
              className="w-full bg-surface-elevated border border-hairline px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none rounded-none"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md uppercase text-on-surface-muted">
            Which class are you interested in?
          </span>
          <select
            required
            value={classLevel}
            onChange={(e) => setClassLevel(e.target.value)}
            className="w-full bg-surface-elevated border border-hairline px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-charcoal focus:outline-none rounded-none"
          >
            <option value="Pre-Primary">Pre-Primary (Nursery, LKG, UKG)</option>
            <option value="Primary">Primary (Classes I–V)</option>
            <option value="Middle">Middle (Classes VI–VIII)</option>
            <option value="Secondary">Secondary (Classes IX–X)</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </label>

        <label className="flex items-start gap-gutter-sm pt-gutter-xs cursor-pointer">
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 border-hairline text-charcoal focus:ring-charcoal rounded-none accent-charcoal"
          />
          <span className="font-body text-body-sm text-on-surface-muted">
            I consent to Vivekananda Shikya Kendra contacting me regarding the fee schedule and
            admission dates.
          </span>
        </label>

        {submitted && (
          <div className="bg-surface-container p-gutter-md font-body text-body-sm text-on-surface">
            Thank you. The 2026–27 fee schedule request has been recorded; our Kuruda office will
            share it shortly.
          </div>
        )}

        <footer className="flex justify-end gap-gutter-md pt-gutter-md border-t border-hairline mt-gutter-xs">
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center border border-charcoal bg-transparent text-charcoal px-gutter-xl py-gutter-sm rounded-none uppercase hover:bg-charcoal hover:text-ivory transition-colors duration-200 cursor-pointer"
          >
            <span className="font-label text-label-lg uppercase">Submit</span>
          </button>
        </footer>
      </form>
    </dialog>
  );
}
