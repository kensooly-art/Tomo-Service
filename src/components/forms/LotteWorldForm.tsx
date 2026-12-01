import { FormEvent, useState } from 'react';
import { Language, TRANSLATIONS } from '../../i18n/translations';
import {
  LOTTE_WORLD_PRICING,
  LotteWorldFormData,
  SubmittedBooking,
} from '../../types/booking';
import {
  buildWhatsAppHref,
  createLotteWorldSubmission,
  formatKRW,
  getTodayDateString,
} from '../../utils/emailFormatter';
import { FormActionButtons } from '../FormActionButtons';
import { StepperInput } from '../StepperInput';

interface LotteWorldFormProps {
  lang: Language;
  submittedBooking?: SubmittedBooking | null;
  onSubmitBooking: (booking: SubmittedBooking) => void;
  onViewSubmittedDetail?: (booking: SubmittedBooking) => void;
}

export function LotteWorldForm({
  lang,
  submittedBooking,
  onSubmitBooking,
  onViewSubmittedDetail,
}: LotteWorldFormProps) {
  const t = TRANSLATIONS[lang];
  const [form, setForm] = useState<LotteWorldFormData>({
    adults: 2,
    children: 0,
    visitDate: getTodayDateString(),
    contact: '',
  });
  const [errors, setErrors] = useState<{ tickets?: string; contact?: string }>({});

  const totalPeople = form.adults + form.children;
  const adultRegularTotal = form.adults * LOTTE_WORLD_PRICING.adult.regular;
  const adultDiscountTotal = form.adults * LOTTE_WORLD_PRICING.adult.discounted;
  const childRegularTotal = form.children * LOTTE_WORLD_PRICING.child.regular;
  const childDiscountTotal = form.children * LOTTE_WORLD_PRICING.child.discounted;

  const regularTotal = adultRegularTotal + childRegularTotal;
  const finalTotal = adultDiscountTotal + childDiscountTotal;
  const totalSaved = regularTotal - finalTotal;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { tickets?: string; contact?: string } = {};

    if (totalPeople < 1) {
      nextErrors.tickets = t.validation.lotteTickets;
    }
    if (!form.contact.trim()) {
      nextErrors.contact = t.validation.contact;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onSubmitBooking(createLotteWorldSubmission(form, lang));
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* 단가 안내 카드 */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-medium text-slate-500">
            {t.lotteworld.adultCardLabel}
          </div>
          <div className="font-mono-num mt-1 text-xs text-slate-400 line-through">
            {formatKRW(LOTTE_WORLD_PRICING.adult.regular, lang)}
          </div>
          <div className="font-mono-num mt-0.5 text-lg font-bold text-blue-700">
            {formatKRW(LOTTE_WORLD_PRICING.adult.discounted, lang)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-medium text-slate-500">
            {t.lotteworld.childCardLabel}
          </div>
          <div className="font-mono-num mt-1 text-xs text-slate-400 line-through">
            {formatKRW(LOTTE_WORLD_PRICING.child.regular, lang)}
          </div>
          <div className="font-mono-num mt-0.5 text-lg font-bold text-blue-700">
            {formatKRW(LOTTE_WORLD_PRICING.child.discounted, lang)}
          </div>
        </div>
      </div>

      {/* 인원수 (성인 / 아동 구분) */}
      <div className="space-y-3">
        <label className="block text-sm font-semibold text-slate-900">
          {t.lotteworld.peopleLabel}
        </label>

        <StepperInput
          label={t.lotteworld.adultLabel}
          helperText={`${formatKRW(LOTTE_WORLD_PRICING.adult.regular, lang)} → ${formatKRW(
            LOTTE_WORLD_PRICING.adult.discounted,
            lang
          )}`}
          value={form.adults}
          min={0}
          max={30}
          unit={t.unitPerson}
          onChange={(adults) => {
            setForm((prev) => ({ ...prev, adults }));
            if (errors.tickets) setErrors((prev) => ({ ...prev, tickets: undefined }));
          }}
        />

        <StepperInput
          label={t.lotteworld.childLabel}
          helperText={`${formatKRW(LOTTE_WORLD_PRICING.child.regular, lang)} → ${formatKRW(
            LOTTE_WORLD_PRICING.child.discounted,
            lang
          )}`}
          value={form.children}
          min={0}
          max={30}
          unit={t.unitPerson}
          onChange={(children) => {
            setForm((prev) => ({ ...prev, children }));
            if (errors.tickets) setErrors((prev) => ({ ...prev, tickets: undefined }));
          }}
        />

        {errors.tickets && (
          <p className="text-xs font-medium text-rose-600">{errors.tickets}</p>
        )}
      </div>

      {/* 방문 예정일 */}
      <div>
        <label
          htmlFor="lotte-date"
          className="mb-1.5 block text-sm font-semibold text-slate-900"
        >
          {t.lotteworld.visitDateLabel}
        </label>
        <input
          id="lotte-date"
          type="date"
          value={form.visitDate}
          onChange={(e) => setForm((prev) => ({ ...prev, visitDate: e.target.value }))}
          className="font-mono-num h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />
      </div>

      {/* 실시간 요금 계산 */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs text-slate-600">
          <span>{t.lotteworld.regularTotalLabel(totalPeople)}</span>
          <span className="font-mono-num line-through">
            {formatKRW(regularTotal, lang)}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs font-medium text-emerald-700">
          <span>{t.lotteworld.discountLabel}</span>
          <span className="font-mono-num">-{formatKRW(totalSaved, lang)}</span>
        </div>
        <div className="border-t border-slate-200 pt-2.5 flex items-baseline justify-between">
          <span className="text-sm font-semibold text-slate-900">
            {t.lotteworld.finalTotalLabel}
          </span>
          <span className="font-mono-num text-xl font-bold text-blue-700">
            {formatKRW(finalTotal, lang)}
          </span>
        </div>
      </div>

      {/* 연락처 */}
      <div>
        <label
          htmlFor="lotte-contact"
          className="mb-1.5 block text-sm font-semibold text-slate-900"
        >
          {t.lotteworld.contactLabel}
        </label>
        <input
          id="lotte-contact"
          type="text"
          value={form.contact}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, contact: e.target.value }));
            if (errors.contact) {
              setErrors((prev) => ({ ...prev, contact: undefined }));
            }
          }}
          placeholder={t.lotteworld.contactPlaceholder}
          className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />
        {errors.contact && (
          <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.contact}</p>
        )}
      </div>

      <FormActionButtons
        lang={lang}
        submitLabel={t.actions.submitLabels.lotteworld}
        whatsappHref={buildWhatsAppHref(createLotteWorldSubmission(form, lang))}
        submittedBooking={submittedBooking}
        onViewSubmittedDetail={onViewSubmittedDetail}
      />
    </form>
  );
}
