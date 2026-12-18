import { useState, useEffect, useRef, type FormEvent, type ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, User, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  normalizeIndianMobileInput,
  validateWhatsAppForm,
  type WhatsAppFormErrors,
} from '../utils/whatsappContact';
import { useNavigation } from './NavigationContext';

const WhatsAppIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export default function WhatsAppWidget() {
  const {
    isWhatsAppOpen: isOpen,
    preselectedService,
    closeWhatsAppPopup,
    toggleWhatsAppPopup,
    setPreselectedService,
  } = useNavigation();
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [errors, setErrors] = useState<WhatsAppFormErrors>({});
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [showLabel, setShowLabel] = useState(true);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLabel(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    setSubmittedUrl(null);
    const focusTimer = setTimeout(() => {
      nameInputRef.current?.focus();
    }, 180);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeWhatsAppPopup();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, preselectedService, closeWhatsAppPopup]);

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    const nextName = e.target.value;
    setFullName(nextName);
    setSubmittedUrl(null);

    if (hasSubmittedOnce || errors.fullName) {
      const nextErrors = validateWhatsAppForm({ fullName: nextName, mobileNumber });
      setErrors((prev) => ({ ...prev, fullName: nextErrors.fullName }));
    }
  };

  const handleMobileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const normalized = normalizeIndianMobileInput(e.target.value).slice(0, 10);
    setMobileNumber(normalized);
    setSubmittedUrl(null);

    if (hasSubmittedOnce || errors.mobileNumber) {
      const nextErrors = validateWhatsAppForm({ fullName, mobileNumber: normalized });
      setErrors((prev) => ({ ...prev, mobileNumber: nextErrors.mobileNumber }));
    }
  };

  const openClickToChat = (url: string) => {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setHasSubmittedOnce(true);

    const validationErrors = validateWhatsAppForm({ fullName, mobileNumber });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const whatsappUrl = buildWhatsAppUrl({
      fullName,
      mobileNumber,
      service: preselectedService,
    });
    setSubmittedUrl(whatsappUrl);
    openClickToChat(whatsappUrl);
  };

  return (
    <div
      id="whatsapp-widget-container"
      className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-[100] flex flex-col items-end gap-4 scale-90 md:scale-100 origin-bottom-right"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="whatsapp-contact-popup"
            role="dialog"
            aria-modal="false"
            aria-labelledby="whatsapp-popup-heading"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden w-[min(calc(100vw-2rem),360px)] max-h-[calc(100dvh-7.5rem)] overflow-y-auto rounded-3xl bg-[#070708]/95 border border-white/[0.1] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
          >
            {/* Subtle luminous top hairline matching PixelCraft's Black & #10B981 palette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#10b981]/60 to-transparent"
            />
            {/* Ambient subtle corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 w-44 h-44 rounded-full bg-[#10b981]/[0.1] blur-[65px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 w-44 h-44 rounded-full bg-[#10b981]/[0.06] blur-[65px]"
            />

            <div className="relative z-10">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <h3
                    id="whatsapp-popup-heading"
                    className="text-xl font-black tracking-tight text-white leading-tight normal-case"
                  >
                    Let&apos;s Get Connected!
                  </h3>
                  <p className="text-xs text-white/60 mt-1.5 leading-relaxed">
                    Tell us a little about yourself.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeWhatsAppPopup}
                  aria-label="Close WhatsApp contact form"
                  className="w-9 h-9 rounded-full border border-white/[0.1] bg-white/[0.03] text-white/60 hover:text-white hover:border-[#10b981]/50 hover:bg-[#10b981]/10 flex items-center justify-center shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {preselectedService && (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#10b981]/30 bg-[#10b981]/[0.08] px-3.5 py-2 text-xs">
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 block">
                        Service Selected
                      </span>
                      <span className="font-semibold text-[#10b981] truncate block">
                        {preselectedService}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setPreselectedService(null);
                        setSubmittedUrl(null);
                      }}
                      aria-label={`Clear selected service ${preselectedService}`}
                      className="w-7 h-7 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-white/25 flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
                    >
                      <X size={13} />
                    </button>
                  </div>
                )}
                <div className="space-y-1.5">
                  <label
                    htmlFor="wa-full-name"
                    className="block text-xs font-semibold text-white/80 tracking-wide"
                  >
                    Full Name <span className="text-[#10b981]" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <User
                      size={15}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40"
                    />
                    <input
                      ref={nameInputRef}
                      id="wa-full-name"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={handleNameChange}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'wa-full-name-error' : undefined}
                      className={`w-full bg-black/70 border rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/35 transition-colors duration-200 focus:outline-none focus:ring-2 ${
                        errors.fullName
                          ? 'border-red-400/75 focus:border-red-400 focus:ring-red-500/20'
                          : 'border-white/[0.12] focus:border-[#10b981] focus:ring-[#10b981]/20'
                      }`}
                    />
                  </div>
                  {errors.fullName && (
                    <p
                      id="wa-full-name-error"
                      role="alert"
                      className="flex items-center gap-1.5 text-[11px] text-red-400 font-medium pt-0.5"
                    >
                      <AlertCircle size={12} aria-hidden="true" className="shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="wa-mobile-number"
                    className="block text-xs font-semibold text-white/80 tracking-wide"
                  >
                    Mobile Number <span className="text-[#10b981]" aria-hidden="true">*</span>
                  </label>
                  <div
                    className={`flex items-stretch rounded-xl border bg-black/70 transition-colors duration-200 focus-within:ring-2 ${
                      errors.mobileNumber
                        ? 'border-red-400/75 focus-within:border-red-400 focus-within:ring-red-500/20'
                        : 'border-white/[0.12] focus-within:border-[#10b981] focus-within:ring-[#10b981]/20'
                    }`}
                  >
                    <span
                      aria-label="Country code plus 91"
                      className="px-3.5 flex items-center border-r border-white/[0.1] bg-white/[0.03] text-xs font-mono font-semibold text-white/85 rounded-l-xl select-none shrink-0"
                    >
                      +91
                    </span>
                    <input
                      id="wa-mobile-number"
                      name="mobileNumber"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      required
                      maxLength={14}
                      placeholder="98765 43210"
                      value={mobileNumber}
                      onChange={handleMobileChange}
                      aria-invalid={Boolean(errors.mobileNumber)}
                      aria-describedby={errors.mobileNumber ? 'wa-mobile-number-error' : undefined}
                      className="w-full bg-transparent px-3.5 py-3 text-sm font-mono tabular-nums text-white placeholder:text-white/35 placeholder:font-sans focus:outline-none rounded-r-xl"
                    />
                  </div>
                  {errors.mobileNumber && (
                    <p
                      id="wa-mobile-number-error"
                      role="alert"
                      className="flex items-center gap-1.5 text-[11px] text-red-400 font-medium pt-0.5"
                    >
                      <AlertCircle size={12} aria-hidden="true" className="shrink-0" />
                      <span>{errors.mobileNumber}</span>
                    </p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.16 }}
                  className="w-full min-h-[46px] mt-1 bg-[#10b981] hover:bg-[#10b981]/90 text-[#070708] font-bold tracking-wide px-5 py-3 rounded-xl text-sm flex items-center justify-center gap-2.5 shadow-[0_12px_30px_rgba(16,185,129,0.3)] hover:shadow-[0_16px_38px_rgba(16,185,129,0.42)] border border-[#10b981]/40 transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
                >
                  <WhatsAppIcon size={18} />
                  <span>Continue to WhatsApp</span>
                </motion.button>

                {submittedUrl && (
                  <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#10b981] font-medium">
                      <CheckCircle2 size={14} aria-hidden="true" className="shrink-0" />
                      <span>Message prepared</span>
                    </span>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#10b981] hover:text-[#10b981]/80 underline underline-offset-4 whitespace-nowrap"
                    >
                      <span>Open WhatsApp Chat</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative">
        <AnimatePresence>
          {showLabel && !isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{
                opacity: 0,
                x: 10,
                scale: 0.9,
                transition: { duration: 0.8, ease: 'easeIn' },
              }}
              transition={{
                delay: 0.5,
                type: 'spring',
                stiffness: 100,
                damping: 20,
              }}
              className="absolute right-20 top-1/2 -translate-y-1/2 whitespace-nowrap bg-surface border border-border px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest pointer-events-none shadow-lg z-[-1]"
            >
              Chat with us on WhatsApp
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={toggleWhatsAppPopup}
          aria-label={isOpen ? 'Minimize WhatsApp widget' : 'Open WhatsApp contact form'}
          aria-expanded={isOpen}
          aria-controls="whatsapp-contact-popup"
          whileHover={{
            scale: 1.1,
            rotate: isOpen ? 0 : 8,
          }}
          whileTap={{ scale: 0.9 }}
          className="relative w-16 h-16 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <motion.span
            animate={{
              y: [0, -4, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`relative w-full h-full rounded-full flex items-center justify-center transition-colors duration-500 shadow-2xl ${
              isOpen ? 'bg-surface border border-border text-fg' : 'bg-[#25D366] text-white'
            }`}
          >
            {isOpen ? <X size={28} /> : <WhatsAppIcon size={28} />}

            {!isOpen && (
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 rounded-full bg-[#25D366]/30 -z-10"
              />
            )}
          </motion.span>
        </motion.button>
      </div>
    </div>
  );
}
