import { useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, MessageCircle, Trash2, X } from 'lucide-react';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { SubmittedBooking } from '../types/booking';
import {
  RECIPIENT_EMAIL,
  buildMailtoHref,
  buildWhatsAppConfirmationHref,
} from '../utils/emailFormatter';

interface SubmissionSheetProps {
  booking: SubmittedBooking | null;
  lang: Language;
  onClose: () => void;
}

export function SubmissionSheet({ booking, lang, onClose }: SubmissionSheetProps) {
  const [copied, setCopied] = useState(false);
  const t = TRANSLATIONS[lang];

  if (!booking) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `${t.sheets.subjectLabel}: ${booking.mailTitle}\n\n${booking.emailBody}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submission-sheet-title"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-t-3xl bg-white shadow-xl sm:rounded-3xl">
        {/* Mobile grab handle */}
        <div className="pt-3 sm:hidden">
          <div className="mx-auto h-1.5 w-10 rounded-full bg-slate-300" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <h3
                id="submission-sheet-title"
                className="text-base font-bold text-slate-900"
              >
                {t.sheets.preparedTitle}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                {t.sheets.recipientLabel}:{' '}
                <span className="font-semibold text-slate-800">{RECIPIENT_EMAIL}</span>
                <span className="mx-1.5 text-slate-300" aria-hidden="true">
                  ·
                </span>
                {t.sheets.subjectLabel}:{' '}
                <span className="font-semibold text-slate-800">{booking.mailTitle}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.sheets.closeAria}
            className="flex h-11 w-11 -mr-2 -mt-1 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[60vh] overflow-y-auto px-5 py-4 sm:px-6">
          <dl className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-slate-50/70">
            {booking.summaryRows.map((row) => (
              <div
                key={row.label}
                className="flex items-start justify-between gap-4 px-4 py-3 text-sm"
              >
                <dt className="shrink-0 text-xs font-medium text-slate-500">
                  {row.label}
                </dt>
                <dd
                  className={`text-right font-medium ${
                    row.highlight ? 'text-blue-700 font-semibold' : 'text-slate-900'
                  }`}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Actions */}
        <div className="border-t border-slate-100 bg-white px-5 py-4 pb-safe sm:px-6 space-y-2.5">
          <a
            href={buildWhatsAppConfirmationHref(booking, lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t.sheets.sendWhatsapp}</span>
          </a>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href={buildMailtoHref(booking)}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
            >
              <Mail className="h-4 w-4" />
              <span>{t.sheets.sendMail}</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" />
                  <span className="text-emerald-700">{t.sheets.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-slate-500" />
                  <span>{t.sheets.copyContent}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface HistorySheetProps {
  isOpen: boolean;
  lang: Language;
  bookings: SubmittedBooking[];
  onClose: () => void;
  onSelectBooking: (booking: SubmittedBooking) => void;
  onClearHistory: () => void;
}

export function HistorySheet({
  isOpen,
  lang,
  bookings,
  onClose,
  onSelectBooking,
  onClearHistory,
}: HistorySheetProps) {
  const t = TRANSLATIONS[lang];
  if (!isOpen) return null;

  const localeMap: Record<Language, string> = {
    ko: 'ko-KR',
    en: 'en-US',
    ja: 'ja-JP',
    ch: 'zh-CN',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="history-sheet-title"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-t-3xl bg-white shadow-xl sm:rounded-3xl">
        <div className="pt-3 sm:hidden">
          <div className="mx-auto h-1.5 w-10 rounded-full bg-slate-300" />
        </div>

        <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6">
          <div>
            <h3
              id="history-sheet-title"
              className="text-base font-bold text-slate-900"
            >
              {t.sheets.historyTitle}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              {t.sheets.historySubtitle}
            </p>
          </div>

          <div className="flex items-center gap-1">
            {bookings.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                aria-label={t.sheets.clearAll}
                className="flex h-11 items-center gap-1.5 rounded-xl px-3 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-rose-600"
              >
                <Trash2 className="h-4 w-4" />
                <span>{t.sheets.clearAll}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.sheets.closeAria}
              className="flex h-11 w-11 -mr-2 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 pb-safe sm:p-6">
          {bookings.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 py-12 text-center">
              <p className="text-sm font-medium text-slate-600">
                {t.sheets.emptyHistoryTitle}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {t.sheets.emptyHistoryDesc}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {bookings.map((item) => {
                const contactRow = item.summaryRows[item.summaryRows.length - 1];
                const formattedTime = new Date(item.createdAt).toLocaleString(localeMap[lang], {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                });

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectBooking(item)}
                    className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/30"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900">
                        {t.categories[item.category]?.label ?? item.categoryLabel}
                      </div>
                      <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                        <span className="truncate">{contactRow?.value ?? ''}</span>
                        <span aria-hidden="true">·</span>
                        <span className="shrink-0 font-mono-num">{formattedTime}</span>
                      </div>
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-blue-700 whitespace-nowrap">
                      {t.sheets.viewDetail}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
