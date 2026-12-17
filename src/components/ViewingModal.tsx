import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, Mail, User, X } from 'lucide-react';

interface ViewingFormProps {
  compact?: boolean;
  onSuccess?: () => void;
}

interface BookingSummary {
  name: string;
  email: string;
  date: string;
}

export function PrivateViewingForm({ compact = false, onSuccess }: ViewingFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState<BookingSummary | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !date) return;
    setSubmitted({
      name: name.trim(),
      email: email.trim(),
      date,
    });
    onSuccess?.();
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center py-4 text-center"
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#d4a373]/40 bg-[#d4a373]/15 text-[#d4a373]">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <h3 className="font-serif-editorial text-2xl font-medium text-[#f5f2eb]">
          Viewing Request Confirmed
        </h3>
        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#b5afa6]">
          Our architectural liaison will send private coordinates and gate access
          details prior to your arrival.
        </p>

        <div className="mt-5 w-full rounded-xl border border-white/10 bg-white/[0.04] p-4 text-left text-xs">
          <div className="flex justify-between py-1">
            <span className="text-[#b5afa6]">Guest</span>
            <span className="font-medium text-[#f5f2eb]">{submitted.name}</span>
          </div>
          <div className="flex justify-between border-t border-white/8 py-1.5">
            <span className="text-[#b5afa6]">Contact</span>
            <span className="font-medium text-[#f5f2eb]">{submitted.email}</span>
          </div>
          <div className="flex justify-between border-t border-white/8 py-1">
            <span className="text-[#b5afa6]">Preferred Date</span>
            <span className="font-medium text-[#d4a373]">{submitted.date}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setName('');
            setEmail('');
            setDate('');
          }}
          className="mt-4 cursor-pointer text-[11px] uppercase tracking-[0.18em] text-[#b5afa6] transition-colors hover:text-[#d4a373]"
        >
          Modify Request
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col ${compact ? 'gap-3' : 'gap-3.5'}`}
    >
      <label className="group flex flex-col gap-1.5 text-left">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#b5afa6]">
          Name
        </span>
        <div className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-black/35 px-3.5 py-2.5 transition-colors focus-within:border-[#d4a373]/70">
          <User className="h-4 w-4 shrink-0 text-[#b5afa6]" />
          <input
            type="text"
            required
            placeholder="Elena Vance"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-transparent text-sm text-[#f5f2eb] placeholder:text-[#b5afa6]/45 focus:outline-none"
          />
        </div>
      </label>

      <label className="group flex flex-col gap-1.5 text-left">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#b5afa6]">
          Email
        </span>
        <div className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-black/35 px-3.5 py-2.5 transition-colors focus-within:border-[#d4a373]/70">
          <Mail className="h-4 w-4 shrink-0 text-[#b5afa6]" />
          <input
            type="email"
            required
            placeholder="elena@studio.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-transparent text-sm text-[#f5f2eb] placeholder:text-[#b5afa6]/45 focus:outline-none"
          />
        </div>
      </label>

      <label className="group flex flex-col gap-1.5 text-left">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#b5afa6]">
          Preferred Date
        </span>
        <div className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-black/35 px-3.5 py-2.5 transition-colors focus-within:border-[#d4a373]/70">
          <Calendar className="h-4 w-4 shrink-0 text-[#b5afa6]" />
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-transparent text-sm text-[#f5f2eb] focus:outline-none"
          />
        </div>
      </label>

      <button
        type="submit"
        className="mt-1.5 w-full cursor-pointer rounded-xl bg-[#d4a373] px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0b0b0c] transition-all duration-300 hover:bg-[#e1b78d]"
      >
        Request Private Viewing
      </button>
    </form>
  );
}

interface ViewingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ViewingModal({ isOpen, onClose }: ViewingModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="viewing-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="viewing-modal-title"
        >
          <motion.div
            key="viewing-modal-panel"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface-strong relative w-full max-w-md rounded-2xl p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking modal"
              className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 text-[#b5afa6] transition-colors hover:border-white/25 hover:text-[#f5f2eb]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-[10px] uppercase tracking-[0.26em] text-[#d4a373]">
              Private Architectural Tour
            </span>
            <h2
              id="viewing-modal-title"
              className="mt-1.5 font-serif-editorial text-3xl font-normal text-[#f5f2eb]"
            >
              Walk it in person.
            </h2>
            <p className="mt-1.5 mb-5 text-xs leading-relaxed text-[#b5afa6]">
              Schedule a private architectural tour of the mark2 residence.
            </p>

            <PrivateViewingForm compact />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
