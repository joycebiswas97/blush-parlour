import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Trash2,
  X,
} from 'lucide-react';
import {
  ACADEMY_COURSES,
  buildWhatsAppUrl,
  SERVICE_MENU_ITEMS,
} from '../data/studioData';

export interface SavedBooking {
  id: string;
  item: string;
  name: string;
  phone: string;
  date: string;
  slot: string;
  notes: string;
  createdAt: string;
}

interface BookingModalProps {
  isOpen: boolean;
  mode: 'form' | 'saved';
  preselectedItem?: string;
  savedBookings: SavedBooking[];
  onClose: () => void;
  onSwitchMode: (mode: 'form' | 'saved') => void;
  onSaveBooking: (booking: SavedBooking) => void;
  onDeleteBooking: (id: string) => void;
}

const TIME_SLOTS = [
  'Morning (10 AM – 1 PM)',
  'Afternoon (1 PM – 5 PM)',
  'Evening (5 PM – 8 PM)',
];

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

const ALL_SELECTABLE_OPTIONS: string[] = [
  ...SERVICE_MENU_ITEMS.map((item) => `${item.title} (${item.price})`),
  ...ACADEMY_COURSES.map((course) => `${course.title} (${course.fee})`),
];

export function BookingModal({
  isOpen,
  mode,
  preselectedItem,
  savedBookings,
  onClose,
  onSwitchMode,
  onSaveBooking,
  onDeleteBooking,
}: BookingModalProps) {
  const [selectedItem, setSelectedItem] = useState(
    preselectedItem || ALL_SELECTABLE_OPTIONS[0]
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(getTomorrowIso);
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedBooking, setSubmittedBooking] = useState<SavedBooking | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (preselectedItem) {
        setSelectedItem(preselectedItem);
      }
      setErrorMsg('');
      setSubmittedBooking(null);
    }
  }, [isOpen, preselectedItem]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectableOptions =
    preselectedItem && !ALL_SELECTABLE_OPTIONS.includes(preselectedItem)
      ? [preselectedItem, ...ALL_SELECTABLE_OPTIONS]
      : ALL_SELECTABLE_OPTIONS;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name so Aditi can address your enquiry.');
      return;
    }
    if (digits.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile or WhatsApp number.');
      return;
    }
    if (!date) {
      setErrorMsg('Please choose a preferred date.');
      return;
    }

    const newBooking: SavedBooking = {
      id: `BLUSH-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      item: selectedItem,
      name: trimmedName,
      phone: digits.slice(-10),
      date,
      slot,
      notes: notes.trim(),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    onSaveBooking(newBooking);
    setSubmittedBooking(newBooking);
    setErrorMsg('');
  };

  const buildBookingWhatsAppMessage = (b: SavedBooking) =>
    `Hello Aditi, I would like to book ${b.item}.\nRef: ${b.id}\nName: ${b.name}\nPhone: ${b.phone}\nPreferred Date: ${b.date}\nSlot: ${b.slot}${
      b.notes ? `\nNotes: ${b.notes}` : ''
    }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl bg-surface text-on-surface border border-outline-variant shadow-2xl overflow-hidden my-auto">
        {/* Modal Header */}
        <div className="bg-charcoal-black text-on-charcoal-black px-6 py-4 flex items-center justify-between gap-4 border-b border-charcoal-border">
          <div>
            <h2 id="booking-modal-title" className="font-headline text-xl font-semibold">
              {mode === 'saved' ? 'Your Saved Enquiries' : 'Book Appointment or Batch'}
            </h2>
            <p className="font-body text-xs text-gold-text-dark">
              THE BLUSH · Champadali More, Barasat
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="w-9 h-9 rounded-full border border-charcoal-border text-on-charcoal-black hover:border-champagne-gold flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mode Switcher when user has saved requests */}
        {savedBookings.length > 0 && (
          <div className="px-6 pt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSubmittedBooking(null);
                onSwitchMode('form');
              }}
              className={`px-3.5 py-1.5 rounded-full font-label text-xs font-medium transition-colors duration-150 cursor-pointer ${
                mode === 'form'
                  ? 'bg-charcoal-black text-on-charcoal-black'
                  : 'bg-blush-pink text-on-blush-pink hover:bg-blush-tint'
              }`}
            >
              New Request
            </button>
            <button
              type="button"
              onClick={() => onSwitchMode('saved')}
              className={`px-3.5 py-1.5 rounded-full font-label text-xs font-medium transition-colors duration-150 tabular-nums cursor-pointer ${
                mode === 'saved'
                  ? 'bg-charcoal-black text-on-charcoal-black'
                  : 'bg-blush-pink text-on-blush-pink hover:bg-blush-tint'
              }`}
            >
              Saved ({savedBookings.length})
            </button>
          </div>
        )}

        {mode === 'saved' ? (
          <div className="p-6 flex flex-col gap-3 max-h-[65vh] overflow-y-auto">
            {savedBookings.length === 0 ? (
              <p className="font-body text-sm text-on-surface-variant py-6 text-center">
                No saved booking requests yet.
              </p>
            ) : (
              savedBookings.map((b) => (
                <div
                  key={b.id}
                  className="p-4 rounded-xl border border-outline-variant bg-blush-tint flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-label text-[11px] text-gold-text-light tabular-nums">
                        {b.id} · Saved {b.createdAt}
                      </span>
                      <h3 className="font-title text-sm font-semibold text-on-surface">
                        {b.item}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteBooking(b.id)}
                      aria-label={`Remove booking ${b.id}`}
                      className="text-on-surface-variant hover:text-on-surface p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-body text-on-surface-variant tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-gold-text-light" aria-hidden="true" />
                      {b.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-gold-text-light" aria-hidden="true" />
                      {b.slot}
                    </span>
                  </div>
                  <div className="pt-1">
                    <a
                      href={buildWhatsAppUrl(buildBookingWhatsAppMessage(b))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-label text-xs font-medium text-gold-text-light hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : submittedBooking ? (
          <div className="p-6 flex flex-col gap-4">
            <div className="p-4 rounded-xl bg-blush-pink border border-outline-variant flex items-start gap-3">
              <CheckCircle2
                className="w-5 h-5 text-gold-text-light shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <p className="font-title text-sm font-semibold text-on-blush-pink">
                  Request Saved · {submittedBooking.id}
                </p>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                  We&apos;ve saved your preferred slot for{' '}
                  <strong className="text-on-surface">{submittedBooking.item}</strong> on{' '}
                  <span className="tabular-nums">{submittedBooking.date}</span> (
                  {submittedBooking.slot}). Tap below to confirm directly with Aditi on WhatsApp.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl(buildBookingWhatsAppMessage(submittedBooking))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-champagne-gold text-on-champagne-gold font-label text-sm font-medium hover:bg-gold-hover transition-colors duration-150"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Confirm on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-full border border-outline-variant text-on-surface font-label text-sm font-medium hover:border-champagne-gold transition-colors duration-150 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4" noValidate>
            {errorMsg && (
              <div
                role="alert"
                className="p-3 rounded-xl bg-blush-pink border border-gold-text-light text-on-blush-pink flex items-start gap-2 text-xs font-body"
              >
                <AlertCircle className="w-4 h-4 text-gold-text-light shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="booking-service" className="font-label text-xs font-medium text-on-surface">
                Service or Academy Course
              </label>
              <select
                id="booking-service"
                value={selectedItem}
                onChange={(e) => setSelectedItem(e.target.value)}
                className="w-full rounded-xl border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-sm text-on-surface focus:outline-none focus:border-champagne-gold"
              >
                {selectableOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="booking-name" className="font-label text-xs font-medium text-on-surface">
                  Full Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  placeholder="e.g. Ananya Chatterjee"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-sm text-on-surface focus:outline-none focus:border-champagne-gold"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="booking-phone" className="font-label text-xs font-medium text-on-surface">
                  WhatsApp / Phone Number
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-sm text-on-surface tabular-nums focus:outline-none focus:border-champagne-gold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="booking-date" className="font-label text-xs font-medium text-on-surface">
                  Preferred Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={new Date().toISOString().slice(0, 10)}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-sm text-on-surface tabular-nums focus:outline-none focus:border-champagne-gold"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="booking-slot" className="font-label text-xs font-medium text-on-surface">
                  Preferred Time Slot
                </label>
                <select
                  id="booking-slot"
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-sm text-on-surface focus:outline-none focus:border-champagne-gold"
                >
                  {TIME_SLOTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="booking-notes" className="font-label text-xs font-medium text-on-surface">
                Notes (optional)
              </label>
              <textarea
                id="booking-notes"
                rows={2}
                placeholder="Wedding date, hair length, or specific batch enquiry..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-xl border border-outline-variant bg-surface px-3.5 py-2 font-body text-sm text-on-surface focus:outline-none focus:border-champagne-gold resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full border border-outline-variant text-on-surface font-label text-sm font-medium hover:border-champagne-gold transition-colors duration-150 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-champagne-gold text-on-champagne-gold font-label text-sm font-medium hover:bg-gold-hover transition-colors duration-150 cursor-pointer"
              >
                Save &amp; Prepare WhatsApp
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
