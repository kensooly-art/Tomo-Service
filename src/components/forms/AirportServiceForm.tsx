import { FormEvent, useState } from 'react';
import { AlertCircle, Check, Moon } from 'lucide-react';
import { Language, TRANSLATIONS } from '../../i18n/translations';
import {
  AIRPORT_VEHICLES,
  AirportFormData,
  AirportTerminal,
  SubmittedBooking,
  VehicleId,
} from '../../types/booking';
import {
  NIGHT_SURCHARGE_AMOUNT,
  buildWhatsAppHref,
  createAirportSubmission,
  formatKRW,
  getTodayDateString,
  isNightSurchargeTime,
} from '../../utils/emailFormatter';
import { FormActionButtons } from '../FormActionButtons';
import { StepperInput } from '../StepperInput';

interface AirportServiceFormProps {
  lang: Language;
  submittedBooking?: SubmittedBooking | null;
  onSubmitBooking: (booking: SubmittedBooking) => void;
  onViewSubmittedDetail?: (booking: SubmittedBooking) => void;
}

export function AirportServiceForm({
  lang,
  submittedBooking,
  onSubmitBooking,
  onViewSubmittedDetail,
}: AirportServiceFormProps) {
  const t = TRANSLATIONS[lang];
  const [form, setForm] = useState<AirportFormData>({
    applicantName: '',
    terminal: 'T1',
    flightNumber: '',
    pickupHotel: '',
    pickupDate: getTodayDateString(),
    pickupTime: '14:00',
    passengers: 2,
    bags: 2,
    vehicle: 'carnival',
    contact: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof AirportFormData, string>>>({});

  const selectedVehicle =
    AIRPORT_VEHICLES.find((v) => v.id === form.vehicle) ?? AIRPORT_VEHICLES[0];
  const selectedVehicleText = t.airport.vehicles[selectedVehicle.id];
  const isNightSurcharge = isNightSurchargeTime(form.pickupTime);
  const exceedsPassengers = form.passengers > selectedVehicle.maxPassengers;
  const exceedsBags =
    selectedVehicle.maxBags !== undefined && form.bags > selectedVehicle.maxBags;
  const hasCapacityConflict = exceedsPassengers || exceedsBags;

  const recommendedVehicle = AIRPORT_VEHICLES.find(
    (v) =>
      form.passengers <= v.maxPassengers &&
      (v.maxBags === undefined || form.bags <= v.maxBags)
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof AirportFormData, string>> = {};

    if (!form.applicantName.trim()) {
      nextErrors.applicantName = t.validation.applicantName;
    }
    if (!form.flightNumber.trim()) {
      nextErrors.flightNumber = t.validation.flightNumber;
    }
    if (!form.pickupHotel.trim()) {
      nextErrors.pickupHotel = t.validation.pickupHotel;
    }
    if (!form.pickupDate || !form.pickupTime) {
      nextErrors.pickupTime = t.validation.pickupTime;
    }
    if (!form.contact.trim()) {
      nextErrors.contact = t.validation.contact;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onSubmitBooking(createAirportSubmission(form, lang));
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* 공항선택 */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-900">
          {t.airport.terminalLabel}
        </label>
        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5">
          {(['T1', 'T2'] as AirportTerminal[]).map((terminal) => {
            const active = form.terminal === terminal;
            return (
              <button
                key={terminal}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, terminal }))}
                className={`min-h-[44px] rounded-xl px-4 py-2.5 text-sm font-semibold transition-all whitespace-nowrap ${
                  active
                    ? 'bg-white text-blue-700 shadow-sm ring-1 ring-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.airport.terminalPrefix} {terminal}
              </button>
            );
          })}
        </div>
      </div>

      {/* 신청자 이름 */}
      <div>
        <label
          htmlFor="airport-name"
          className="mb-1.5 block text-sm font-semibold text-slate-900"
        >
          {t.airport.applicantNameLabel}
        </label>
        <input
          id="airport-name"
          type="text"
          value={form.applicantName}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, applicantName: e.target.value }));
            if (errors.applicantName) {
              setErrors((prev) => ({ ...prev, applicantName: undefined }));
            }
          }}
          placeholder={t.airport.applicantNamePlaceholder}
          className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />
        {errors.applicantName && (
          <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.applicantName}</p>
        )}
      </div>

      {/* 항공편명 & 픽업호텔 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="airport-flight"
            className="mb-1.5 block text-sm font-semibold text-slate-900"
          >
            {t.airport.flightLabel}
          </label>
          <input
            id="airport-flight"
            type="text"
            value={form.flightNumber}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, flightNumber: e.target.value }));
              if (errors.flightNumber) {
                setErrors((prev) => ({ ...prev, flightNumber: undefined }));
              }
            }}
            placeholder={t.airport.flightPlaceholder}
            className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {errors.flightNumber && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.flightNumber}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="airport-hotel"
            className="mb-1.5 block text-sm font-semibold text-slate-900"
          >
            {t.airport.hotelLabel}
          </label>
          <input
            id="airport-hotel"
            type="text"
            value={form.pickupHotel}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, pickupHotel: e.target.value }));
              if (errors.pickupHotel) {
                setErrors((prev) => ({ ...prev, pickupHotel: undefined }));
              }
            }}
            placeholder={t.airport.hotelPlaceholder}
            className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {errors.pickupHotel && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.pickupHotel}</p>
          )}
        </div>
      </div>

      {/* 픽업시간 */}
      <div>
        <label className="mb-1.5 block text-sm font-semibold text-slate-900">
          {t.airport.pickupTimeLabel}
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

        {/* 심야 할증 안내 */}
        <div
          className={`mt-2.5 flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs ${
            isNightSurcharge
              ? 'border-amber-300 bg-amber-50 text-amber-900'
              : 'border-slate-200 bg-slate-50 text-slate-600'
          }`}
        >
          <Moon
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              isNightSurcharge ? 'text-amber-600' : 'text-slate-400'
            }`}
          />
          <div className="leading-relaxed">
            <span className="font-semibold">
              {isNightSurcharge ? t.airport.nightApplied : t.airport.nightGuideTitle}
            </span>
            <span className="mx-1.5 text-slate-300" aria-hidden="true">
              ·
            </span>
            <span>{t.airport.nightGuideDesc}</span>
          </div>
        </div>
      </div>

      {/* 인원 & 가방개수 */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <StepperInput
          label={t.airport.passengersLabel}
          helperText={t.airport.passengersHelper}
          value={form.passengers}
          min={1}
          max={10}
          unit={t.unitPerson}
          onChange={(passengers) => setForm((prev) => ({ ...prev, passengers }))}
        />
        <StepperInput
          label={t.airport.bagsLabel}
          helperText={t.airport.bagsHelper}
          value={form.bags}
          min={0}
          max={18}
          unit={t.unitBag}
          onChange={(bags) => setForm((prev) => ({ ...prev, bags }))}
        />
      </div>

      {/* 차량선택 */}
      <div>
        <div className="mb-2 flex items-baseline justify-between gap-2">
          <label className="text-sm font-semibold text-slate-900">
            {t.airport.vehicleLabel}
          </label>
          <span className="text-xs text-slate-500">{t.airport.vehicleSub}</span>
        </div>

        <div className="space-y-2.5">
          {AIRPORT_VEHICLES.map((vehicle) => {
            const active = form.vehicle === vehicle.id;
            const vehicleText = t.airport.vehicles[vehicle.id];
            const compatible =
              form.passengers <= vehicle.maxPassengers &&
              (vehicle.maxBags === undefined || form.bags <= vehicle.maxBags);

            return (
              <button
                key={vehicle.id}
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, vehicle: vehicle.id as VehicleId }))
                }
                className={`flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                  active
                    ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-sm font-semibold ${
                        active ? 'text-blue-950' : 'text-slate-900'
                      }`}
                    >
                      {vehicleText.name}
                    </span>
                    {!compatible && (
                      <span className="text-xs font-medium text-amber-700">
                        {t.airport.overCapacityTag}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    {vehicleText.capacity}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {vehicle.price !== undefined && (
                    <span
                      className={`font-mono-num text-sm font-bold ${
                        active ? 'text-blue-700' : 'text-slate-900'
                      }`}
                    >
                      {formatKRW(vehicle.price, lang)}
                    </span>
                  )}
                  <div
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      active
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 bg-white text-transparent'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {hasCapacityConflict && (
          <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
            <div className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>{t.airport.conflictWarning(form.passengers, form.bags)}</span>
            </div>
            {recommendedVehicle && (
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, vehicle: recommendedVehicle.id }))
                }
                className="shrink-0 rounded-lg bg-amber-900 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-amber-800 whitespace-nowrap"
              >
                {t.airport.switchVehicle(t.airport.vehicles[recommendedVehicle.id].name)}
              </button>
            )}
          </div>
        )}
      </div>

      {/* 예상 요금 요약 */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-600">
          <span>{t.airport.baseFareLabel(selectedVehicleText.name)}</span>
          <span className="font-mono-num font-medium text-slate-900">
            {formatKRW(selectedVehicle.price ?? 0, lang)}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs text-slate-600">
          <span>{t.airport.nightSurchargeLabel}</span>
          <span
            className={`font-mono-num font-medium ${
              isNightSurcharge ? 'text-amber-700' : 'text-slate-400'
            }`}
          >
            {isNightSurcharge
              ? `+${formatKRW(NIGHT_SURCHARGE_AMOUNT, lang)}`
              : formatKRW(0, lang)}
          </span>
        </div>
        <div className="border-t border-slate-200 pt-2.5 flex items-baseline justify-between">
          <span className="text-sm font-semibold text-slate-900">
            {t.airport.totalEstimatedLabel}
          </span>
          <span className="font-mono-num text-xl font-bold text-blue-700">
            {formatKRW(
              (selectedVehicle.price ?? 0) +
                (isNightSurcharge ? NIGHT_SURCHARGE_AMOUNT : 0),
              lang
            )}
          </span>
        </div>
      </div>

      {/* 연락처 */}
      <div>
        <label
          htmlFor="airport-contact"
          className="mb-1.5 block text-sm font-semibold text-slate-900"
        >
          {t.airport.contactLabel}
        </label>
        <input
          id="airport-contact"
          type="text"
          value={form.contact}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, contact: e.target.value }));
            if (errors.contact) {
              setErrors((prev) => ({ ...prev, contact: undefined }));
            }
          }}
          placeholder={t.airport.contactPlaceholder}
          className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />
        {errors.contact && (
          <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.contact}</p>
        )}
      </div>

      {/* 신청 및 왓츠앱 문의 버튼 */}
      <FormActionButtons
        lang={lang}
        submitLabel={t.actions.submitLabels.airport}
        whatsappHref={buildWhatsAppHref(createAirportSubmission(form, lang))}
        submittedBooking={submittedBooking}
        onViewSubmittedDetail={onViewSubmittedDetail}
      />
    </form>
  );
}
