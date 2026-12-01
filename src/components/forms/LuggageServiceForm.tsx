import { FormEvent, useState } from 'react';
import { Check } from 'lucide-react';
import { Language, TRANSLATIONS } from '../../i18n/translations';
import {
  LUGGAGE_ROUTES,
  LuggageFormData,
  LuggageRouteId,
  SubmittedBooking,
} from '../../types/booking';
import {
  buildWhatsAppHref,
  createLuggageSubmission,
  formatKRW,
  getTodayDateString,
} from '../../utils/emailFormatter';
import { FormActionButtons } from '../FormActionButtons';
import { StepperInput } from '../StepperInput';

interface LuggageServiceFormProps {
  lang: Language;
  submittedBooking?: SubmittedBooking | null;
  onSubmitBooking: (booking: SubmittedBooking) => void;
  onViewSubmittedDetail?: (booking: SubmittedBooking) => void;
}

export function LuggageServiceForm({
  lang,
  submittedBooking,
  onSubmitBooking,
  onViewSubmittedDetail,
}: LuggageServiceFormProps) {
  const t = TRANSLATIONS[lang];
  const [form, setForm] = useState<LuggageFormData>({
    applicantName: '',
    hotelName: '',
    pickupDate: getTodayDateString(),
    pickupTime: '11:00',
    route: 'airport_delivery',
    bagsUnder20: 1,
    bagsUnder28: 0,
    bagsOver30: 0,
    contact: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof LuggageFormData | 'totalBags', string>>
  >({});

  const selectedRoute =
    LUGGAGE_ROUTES.find((r) => r.id === form.route) ?? LUGGAGE_ROUTES[0];
  const selectedRouteText = t.luggage.routes[selectedRoute.id];
  const totalBags = form.bagsUnder20 + form.bagsUnder28 + form.bagsOver30;
  const prices = selectedRoute.unitPrices;
  const subUnder20 = prices ? form.bagsUnder20 * prices.under20 : null;
  const subUnder28 = prices ? form.bagsUnder28 * prices.under28 : null;
  const subOver30 = prices ? form.bagsOver30 * prices.over30 : null;
  const totalPrice =
    subUnder20 !== null && subUnder28 !== null && subOver30 !== null
      ? subUnder20 + subUnder28 + subOver30
      : null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof LuggageFormData | 'totalBags', string>> = {};

    if (!form.applicantName.trim()) {
      nextErrors.applicantName = t.validation.applicantName;
    }
    if (!form.hotelName.trim()) {
      nextErrors.hotelName = t.validation.hotelName;
    }
    if (!form.pickupDate || !form.pickupTime) {
      nextErrors.pickupTime = t.validation.pickupTime;
    }
    if (totalBags < 1) {
      nextErrors.totalBags = t.validation.totalBags;
    }
    if (!form.contact.trim()) {
      nextErrors.contact = t.validation.contact;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onSubmitBooking(createLuggageSubmission(form, lang));
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* 케리어 배송 서비스 이용 안내 */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-xs leading-relaxed text-slate-700 space-y-1.5">
        <div>
          <span className="font-semibold text-slate-900">{t.luggage.intentAirportTitle}</span>
          <span className="mx-1.5 text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>{t.luggage.intentAirportDesc}</span>
        </div>
        <div>
          <span className="font-semibold text-slate-900">{t.luggage.intentBusanTitle}</span>
          <span className="mx-1.5 text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>{t.luggage.intentBusanDesc}</span>
        </div>
        <div>
          <span className="font-semibold text-slate-900">{t.luggage.intentGroupTitle}</span>
          <span className="mx-1.5 text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>{t.luggage.intentGroupDesc}</span>
        </div>
      </div>

      {/* 신청자 이름 & 호텔명 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="luggage-name"
            className="mb-1.5 block text-sm font-semibold text-slate-900"
          >
            {t.luggage.applicantNameLabel}
          </label>
          <input
            id="luggage-name"
            type="text"
            value={form.applicantName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, applicantName: e.target.value }));
              if (errors.applicantName) {
                setErrors((prev) => ({ ...prev, applicantName: undefined }));
              }
            }}
            placeholder={t.luggage.applicantNamePlaceholder}
            className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {errors.applicantName && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.applicantName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="luggage-hotel"
            className="mb-1.5 block text-sm font-semibold text-slate-900"
          >
            {t.luggage.hotelLabel}
          </label>
          <input
            id="luggage-hotel"
            type="text"
            value={form.hotelName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, hotelName: e.target.value }));
              if (errors.hotelName) {
                setErrors((prev) => ({ ...prev, hotelName: undefined }));
              }
            }}
            placeholder={t.luggage.hotelPlaceholder}
            className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {errors.hotelName && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.hotelName}</p>
          )}
        </div>
      </div>

      {/* 픽업시간 */}
      <div>
        <label className="mb-1.5 block text-sm font-semibold text-slate-900">
          {t.luggage.pickupTimeLabel}
        </label>
        <div className="grid grid-cols-2 gap-3">
          <input
            type="date"
            aria-label={t.airport.dateAria}
            value={form.pickupDate}
            onChange={(e) => setForm((prev) => ({ ...prev, pickupDate: e.target.value }))}
            className="font-mono-num h-12 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          <input
            type="time"
            aria-label={t.airport.timeAria}
            value={form.pickupTime}
            onChange={(e) => setForm((prev) => ({ ...prev, pickupTime: e.target.value }))}
            className="font-mono-num h-12 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
        </div>
        {errors.pickupTime && (
          <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.pickupTime}</p>
        )}
      </div>

      {/* 배송 구간 선택 */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-900">
          {t.luggage.routeLabel}
        </label>
        <div className="space-y-2.5">
          {LUGGAGE_ROUTES.map((route) => {
            const active = form.route === route.id;
            const routeText = t.luggage.routes[route.id];
            return (
              <button
                key={route.id}
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, route: route.id as LuggageRouteId }))
                }
                className={`flex min-h-[64px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                  active
                    ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span
                      className={`text-sm font-semibold ${
                        active ? 'text-blue-950' : 'text-slate-900'
                      }`}
                    >
                      {routeText.title}
                    </span>
                    <span className="text-xs text-slate-500">
                      ({routeText.routeText})
                    </span>
                  </div>
                  <div className="mt-1 text-xs leading-relaxed text-slate-600">
                    {routeText.desc}
                  </div>
                  <div className="font-mono-num mt-1.5 text-xs font-semibold text-blue-700">
                    {routeText.priceText}
                  </div>
                </div>

                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    active
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-300 bg-white text-transparent'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 케리어 수량 (크기별 구분) */}
      <div className="space-y-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <label className="text-sm font-semibold text-slate-900">
            {t.luggage.quantityLabel}
          </label>
          <span className="font-mono-num text-xs font-medium text-slate-500">
            {t.luggage.totalBagsCount(totalBags)}
          </span>
        </div>

        <StepperInput
          label={t.luggage.under20Label}
          helperText={t.luggage.under20Helper(prices ? formatKRW(prices.under20, lang) : null)}
          value={form.bagsUnder20}
          min={0}
          max={50}
          unit={t.unitBag}
          onChange={(bagsUnder20) => {
            setForm((prev) => ({ ...prev, bagsUnder20 }));
            if (errors.totalBags) setErrors((prev) => ({ ...prev, totalBags: undefined }));
          }}
        />

        <StepperInput
          label={t.luggage.under28Label}
          helperText={t.luggage.under28Helper(prices ? formatKRW(prices.under28, lang) : null)}
          value={form.bagsUnder28}
          min={0}
          max={50}
          unit={t.unitBag}
          onChange={(bagsUnder28) => {
            setForm((prev) => ({ ...prev, bagsUnder28 }));
            if (errors.totalBags) setErrors((prev) => ({ ...prev, totalBags: undefined }));
          }}
        />

        <StepperInput
          label={t.luggage.over30Label}
          helperText={t.luggage.over30Helper(prices ? formatKRW(prices.over30, lang) : null)}
          value={form.bagsOver30}
          min={0}
          max={50}
          unit={t.unitBag}
          onChange={(bagsOver30) => {
            setForm((prev) => ({ ...prev, bagsOver30 }));
            if (errors.totalBags) setErrors((prev) => ({ ...prev, totalBags: undefined }));
          }}
        />

        {errors.totalBags && (
          <p className="text-xs font-medium text-rose-600">{errors.totalBags}</p>
        )}
      </div>

      {/* 총 금액 요약 */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
        {prices ? (
          <>
            {form.bagsUnder20 > 0 && (
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>
                  {t.luggage.under20Label} ({formatKRW(prices.under20, lang)} ×{' '}
                  {form.bagsUnder20}
                  {t.unitBag})
                </span>
                <span className="font-mono-num font-medium text-slate-900">
                  {formatKRW(subUnder20 ?? 0, lang)}
                </span>
              </div>
            )}
            {form.bagsUnder28 > 0 && (
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>
                  {t.luggage.under28Label} ({formatKRW(prices.under28, lang)} ×{' '}
                  {form.bagsUnder28}
                  {t.unitBag})
                </span>
                <span className="font-mono-num font-medium text-slate-900">
                  {formatKRW(subUnder28 ?? 0, lang)}
                </span>
              </div>
            )}
            {form.bagsOver30 > 0 && (
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>
                  {t.luggage.over30Label} ({formatKRW(prices.over30, lang)} ×{' '}
                  {form.bagsOver30}
                  {t.unitBag})
                </span>
                <span className="font-mono-num font-medium text-slate-900">
                  {formatKRW(subOver30 ?? 0, lang)}
                </span>
              </div>
            )}
            <div className="border-t border-slate-200 pt-2.5 flex items-baseline justify-between">
              <span className="text-sm font-semibold text-slate-900">
                {t.luggage.totalAmountTitle(selectedRouteText.title, totalBags)}
              </span>
              <span className="font-mono-num text-xl font-bold text-blue-700">
                {formatKRW(totalPrice ?? 0, lang)}
              </span>
            </div>
          </>
        ) : (
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-semibold text-slate-900">
              {selectedRouteText.title} ({totalBags}
              {t.unitBag})
            </span>
            <span className="text-base font-bold text-blue-700">
              {t.luggage.groupQuoteLabel}
            </span>
          </div>
        )}
      </div>

      {/* 연락처 */}
      <div>
        <label
          htmlFor="luggage-contact"
          className="mb-1.5 block text-sm font-semibold text-slate-900"
        >
          {t.luggage.contactLabel}
        </label>
        <input
          id="luggage-contact"
          type="text"
          value={form.contact}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, contact: e.target.value }));
            if (errors.contact) {
              setErrors((prev) => ({ ...prev, contact: undefined }));
            }
          }}
          placeholder={t.luggage.contactPlaceholder}
          className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />
        {errors.contact && (
          <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.contact}</p>
        )}
      </div>

      <FormActionButtons
        lang={lang}
        submitLabel={t.actions.submitLabels.luggage}
        whatsappHref={buildWhatsAppHref(createLuggageSubmission(form, lang))}
        submittedBooking={submittedBooking}
        onViewSubmittedDetail={onViewSubmittedDetail}
      />
    </form>
  );
}
