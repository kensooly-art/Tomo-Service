import { useEffect, useRef } from 'react';
import { CheckCircle2, FileText, Mail, MessageCircle } from 'lucide-react';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { SubmittedBooking } from '../types/booking';
import {
  RECIPIENT_EMAIL,
  buildMailtoHref,
  buildWhatsAppConfirmationHref,
} from '../utils/emailFormatter';

interface FormActionButtonsProps {
  lang: Language;
  submitLabel: string;
  whatsappHref: string;
  submittedBooking?: SubmittedBooking | null;
  onViewSubmittedDetail?: (booking: SubmittedBooking) => void;
  onWhatsAppAction?: () => void;
}

export function FormActionButtons({
  lang,
  submitLabel,
  whatsappHref,
  submittedBooking,
  onViewSubmittedDetail,
  onWhatsAppAction,
}: FormActionButtonsProps) {
  const t = TRANSLATIONS[lang];
  const completionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submittedBooking && completionRef.current) {
      completionRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [submittedBooking?.id]);

  return (
    <div className="space-y-3 pt-1">
      <button
        type="submit"
        className="flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-blue-700 px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-800 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        <Mail className="h-4 w-4 shrink-0" />
        <span>{submitLabel}</span>
      </button>

      {submittedBooking && (
        <div
          ref={completionRef}
          role="status"
          aria-live="polite"
          className="rounded-2xl border border-emerald-300 bg-emerald-50/80 p-4 sm:p-5 space-y-3.5"
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-emerald-950 sm:text-base">
                {t.actions.completionTitle}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-emerald-900/90">
                {t.actions.completionDesc}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200/90 bg-white/90 px-3.5 py-2.5 text-xs text-slate-700 space-y-1">
            <div className="font-medium text-emerald-800">{t.actions.completionStep1}</div>
            <div className="font-semibold text-slate-900">{t.actions.completionStep2}</div>
          </div>

          <a
            href={buildWhatsAppConfirmationHref(submittedBooking, lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 active:scale-[0.99]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>{t.actions.whatsappConfirmBtn}</span>
          </a>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {onViewSubmittedDetail && (
              <button
                type="button"
                onClick={() => onViewSubmittedDetail(submittedBooking)}
                className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-emerald-50 whitespace-nowrap"
              >
                <FileText className="h-3.5 w-3.5 text-slate-500" />
                <span>{t.actions.viewSubmittedDetail}</span>
              </button>
            )}

            <a
              href={buildMailtoHref(submittedBooking)}
              className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-emerald-50 whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5 text-blue-700" />
              <span>{t.actions.reopenEmailApp}</span>
            </a>
          </div>
        </div>
      )}

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onWhatsAppAction}
        className={`flex h-13 w-full items-center justify-center gap-2 rounded-2xl px-6 text-sm font-semibold transition-all active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
          submittedBooking
            ? 'border border-emerald-600 bg-white text-emerald-700 hover:bg-emerald-50'
            : 'bg-emerald-600 text-white shadow-sm hover:bg-emerald-700'
        }`}
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span>{t.actions.whatsappInquiry}</span>
      </a>

      <p className="text-center text-[11px] leading-relaxed text-slate-500">
        {t.actions.helperPrefix}{' '}
        <span className="font-medium text-slate-700">{RECIPIENT_EMAIL}</span>{' '}
        {t.actions.helperMiddle}{' '}
        <span className="font-medium text-slate-700">+82 10-2598-6084</span>
        {t.actions.helperSuffix}
      </p>
    </div>
  );
}
