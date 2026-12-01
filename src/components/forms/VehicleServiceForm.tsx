import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, Check, Info } from 'lucide-react';
import { Language, TRANSLATIONS } from '../../i18n/translations';
import {
  SubmittedBooking,
  VEHICLE_OVERTIME_RATES,
  VEHICLE_RATE_TABLE,
  VEHICLE_SERVICE_VEHICLES,
  VehicleFormData,
  VehicleId,
  VehicleRouteId,
} from '../../types/booking';
import {
  buildWhatsAppHref,
  createVehicleSubmission,
  formatKRW,
  getTodayDateString,
} from '../../utils/emailFormatter';
import { FormActionButtons } from '../FormActionButtons';
import { StepperInput } from '../StepperInput';

interface VehicleServiceFormProps {
  lang: Language;
  submittedBooking?: SubmittedBooking | null;
  onSubmitBooking: (booking: SubmittedBooking) => void;
  onViewSubmittedDetail?: (booking: SubmittedBooking) => void;
}

export function VehicleServiceForm({
  lang,
  submittedBooking,
  onSubmitBooking,
  onViewSubmittedDetail,
}: VehicleServiceFormProps) {
  const t = TRANSLATIONS[lang];
  const [form, setForm] = useState<VehicleFormData>(() => ({
    applicantName: '',
    routeId: 'seoul_city',
    destination: TRANSLATIONS[lang].vehicle.routes.seoul_city.title,
    pickupHotel: '',
    pickupDate: getTodayDateString(),
    pickupTime: '10:00',
    passengers: 2,
    vehicle: 'carnival',
    contact: '',
  }));
  const [errors, setErrors] = useState<Partial<Record<keyof VehicleFormData, string>>>({});

  // Sync preset destination name when switching language if user hasn't entered a custom destination
  useEffect(() => {
    setForm((prev) => {
      if (prev.routeId === 'custom') return prev;
      const routeId = prev.routeId;
      const matchesAnyPreset = Object.values(TRANSLATIONS).some(
        (bundle) => bundle.vehicle.routes[routeId]?.title === prev.destination
      );
      if (!matchesAnyPreset) return prev;
      const nextDestination = TRANSLATIONS[lang].vehicle.routes[routeId].title;
      if (nextDestination === prev.destination) return prev;
      return { ...prev, destination: nextDestination };
    });
  }, [lang]);

  const selectedVehicle =
    VEHICLE_SERVICE_VEHICLES.find((v) => v.id === form.vehicle) ??
    VEHICLE_SERVICE_VEHICLES[0];
  const selectedVehicleText = t.vehicle.vehicles[selectedVehicle.id];
  const selectedRoute = VEHICLE_RATE_TABLE.find((r) => r.id === form.routeId);
  const selectedRoutePrice = selectedRoute ? selectedRoute.prices[form.vehicle] : null;
  const overtimeRate = VEHICLE_OVERTIME_RATES[form.vehicle];
  const exceedsPassengers = form.passengers > selectedVehicle.maxPassengers;
  const recommendedVehicle = VEHICLE_SERVICE_VEHICLES.find(
    (v) => form.passengers <= v.maxPassengers
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof VehicleFormData, string>> = {};

    if (!form.applicantName.trim()) {
      nextErrors.applicantName = t.validation.applicantName;
    }
    if (!form.destination.trim()) {
      nextErrors.destination = t.validation.destination;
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
    onSubmitBooking(createVehicleSubmission(form, lang));
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* 차량 서비스 요금표 (10시간 기준) */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-100 bg-slate-50 px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900">
              {t.vehicle.rateTableTitle}
            </h3>
            <span className="text-[11px] font-medium text-blue-700 whitespace-nowrap">
              {t.vehicle.rateTableBadge}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">{t.vehicle.rateTableSubtitle}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[340px] text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/60 text-[11px] font-semibold text-slate-600">
                <th className="py-2.5 pl-3.5 pr-2">{t.vehicle.colCourse}</th>
                <th className="px-2 py-2.5 text-right">
                  <div>{t.vehicle.colCarnival}</div>
                  <div className="font-normal text-[10px] text-slate-400">
                    {t.vehicle.colCarnivalPax}
                  </div>
                </th>
                <th className="px-2 py-2.5 text-right">
                  <div>{t.vehicle.colStaria}</div>
                  <div className="font-normal text-[10px] text-slate-400">
                    {t.vehicle.colStariaPax}
                  </div>
                </th>
                <th className="py-2.5 pl-2 pr-3.5 text-right">
                  <div>{t.vehicle.colSolati}</div>
                  <div className="font-normal text-[10px] text-slate-400">
                    {t.vehicle.colSolatiPax}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {VEHICLE_RATE_TABLE.map((row) => {
                const isSelected = form.routeId === row.id;
                const routeText = t.vehicle.routes[row.id];
                return (
                  <tr
                    key={row.id}
                    onClick={() => {
                      setForm((prev) => ({
                        ...prev,
                        routeId: row.id as VehicleRouteId,
                        destination: routeText.title,
                      }));
                      if (errors.destination) {
                        setErrors((prev) => ({ ...prev, destination: undefined }));
                      }
                    }}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-blue-50/80' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-2.5 pl-3.5 pr-2">
                      <div
                        className={`font-semibold ${
                          isSelected ? 'text-blue-800' : 'text-slate-900'
                        }`}
                      >
                        {routeText.title}
                      </div>
                      <div className="text-[10px] text-slate-500">{routeText.sub}</div>
                    </td>
                    <td className="font-mono-num px-2 py-2.5 text-right font-medium text-slate-800 whitespace-nowrap">
                      {formatKRW(row.prices.carnival, lang)}
                    </td>
                    <td className="font-mono-num px-2 py-2.5 text-right font-medium text-slate-800 whitespace-nowrap">
                      {formatKRW(row.prices.staria, lang)}
                    </td>
                    <td className="font-mono-num py-2.5 pl-2 pr-3.5 text-right font-medium text-slate-800 whitespace-nowrap">
                      {formatKRW(row.prices.solati, lang)}
                    </td>
                  </tr>
                );
              })}

              <tr className="bg-slate-50/70 font-medium text-blue-700">
                <td className="py-2.5 pl-3.5 pr-2">{t.vehicle.overtimeRow}</td>
                <td className="font-mono-num px-2 py-2.5 text-right whitespace-nowrap">
                  {formatKRW(VEHICLE_OVERTIME_RATES.carnival, lang)}
                </td>
                <td className="font-mono-num px-2 py-2.5 text-right whitespace-nowrap">
                  {formatKRW(VEHICLE_OVERTIME_RATES.staria, lang)}
                </td>
                <td className="font-mono-num py-2.5 pl-2 pr-3.5 text-right whitespace-nowrap">
                  {formatKRW(VEHICLE_OVERTIME_RATES.solati, lang)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 bg-slate-50/80 px-4 py-2.5 text-[11px] leading-relaxed text-slate-600">
          {t.vehicle.includeNotice}
        </div>
      </div>

      {/* 신청자 이름 & 목적지 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="vehicle-name"
            className="mb-1.5 block text-sm font-semibold text-slate-900"
          >
            {t.vehicle.applicantNameLabel}
          </label>
          <input
            id="vehicle-name"
            type="text"
            value={form.applicantName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, applicantName: e.target.value }));
              if (errors.applicantName) {
                setErrors((prev) => ({ ...prev, applicantName: undefined }));
              }
            }}
            placeholder={t.vehicle.applicantNamePlaceholder}
            className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {errors.applicantName && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.applicantName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="vehicle-destination"
            className="mb-1.5 block text-sm font-semibold text-slate-900"
          >
            {t.vehicle.destinationLabel}
          </label>
          <input
            id="vehicle-destination"
            type="text"
            value={form.destination}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, destination: e.target.value }));
              if (errors.destination) {
                setErrors((prev) => ({ ...prev, destination: undefined }));
              }
            }}
            placeholder={t.vehicle.destinationPlaceholder}
            className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {errors.destination && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.destination}</p>
          )}
        </div>
      </div>

      {/* 픽업호텔 */}
      <div>
        <label
          htmlFor="vehicle-hotel"
          className="mb-1.5 block text-sm font-semibold text-slate-900"
        >
          {t.vehicle.hotelLabel}
        </label>
        <input
          id="vehicle-hotel"
          type="text"
          value={form.pickupHotel}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, pickupHotel: e.target.value }));
            if (errors.pickupHotel) {
              setErrors((prev) => ({ ...prev, pickupHotel: undefined }));
            }
          }}
          placeholder={t.vehicle.hotelPlaceholder}
          className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />
        {errors.pickupHotel && (
          <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.pickupHotel}</p>
        )}
      </div>

      {/* 픽업시간 */}
      <div>
        <label className="mb-1.5 block text-sm font-semibold text-slate-900">
          {t.vehicle.pickupTimeLabel}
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

      {/* 인원 */}
      <StepperInput
        label={t.vehicle.passengersLabel}
        helperText={t.vehicle.passengersHelper}
        value={form.passengers}
        min={1}
        max={12}
        unit={t.unitPerson}
        onChange={(passengers) => setForm((prev) => ({ ...prev, passengers }))}
      />

      {/* 차량선택 */}
      <div>
        <div className="mb-2 flex items-baseline justify-between gap-2">
          <label className="text-sm font-semibold text-slate-900">
            {t.vehicle.vehicleLabel}
          </label>
          <span className="text-xs text-slate-500">{t.vehicle.vehicleSub}</span>
        </div>

        <div className="space-y-2.5">
          {VEHICLE_SERVICE_VEHICLES.map((vehicle) => {
            const active = form.vehicle === vehicle.id;
            const vehicleText = t.vehicle.vehicles[vehicle.id];
            const compatible = form.passengers <= vehicle.maxPassengers;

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
                        {t.vehicle.overCapacityTag}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    {vehicleText.capacity}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {selectedRoute && (
                    <span
                      className={`font-mono-num text-sm font-bold ${
                        active ? 'text-blue-700' : 'text-slate-900'
                      }`}
                    >
                      {formatKRW(selectedRoute.prices[vehicle.id], lang)}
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

        {exceedsPassengers && (
          <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
            <div className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>{t.vehicle.conflictWarning(form.passengers)}</span>
            </div>
            {recommendedVehicle && (
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, vehicle: recommendedVehicle.id }))
                }
                className="shrink-0 rounded-lg bg-amber-900 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-amber-800 whitespace-nowrap"
              >
                {t.vehicle.switchVehicle(t.vehicle.vehicles[recommendedVehicle.id].name)}
              </button>
            )}
          </div>
        )}

        {/* 선택 차량 요금 요약 */}
        <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>{t.vehicle.summaryCourse(selectedVehicleText.name)}</span>
            <span className="font-mono-num font-medium text-slate-900">
              {selectedRoute ? t.vehicle.routes[selectedRoute.id].title : t.vehicle.customCourse}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>{t.vehicle.overtimeLabel}</span>
            <span className="font-mono-num font-medium text-slate-900">
              {formatKRW(overtimeRate, lang)}
            </span>
          </div>
          <div className="border-t border-slate-200 pt-2.5 flex items-baseline justify-between">
            <span className="text-sm font-semibold text-slate-900">
              {t.vehicle.base10hLabel}
            </span>
            <span className="font-mono-num text-xl font-bold text-blue-700">
              {selectedRoutePrice !== null
                ? formatKRW(selectedRoutePrice, lang)
                : t.vehicle.separateQuote}
            </span>
          </div>
        </div>

        {/* 요금 안내 */}
        <div className="mt-2.5 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs text-slate-700">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
          <div className="leading-relaxed">
            <span className="font-semibold text-slate-900">
              {t.vehicle.pricingNoticeTitle}
            </span>
            <span className="mx-1.5 text-slate-300" aria-hidden="true">
              ·
            </span>
            <span>{t.vehicle.pricingNoticeBody}</span>
          </div>
        </div>
      </div>

      {/* 연락처 */}
      <div>
        <label
          htmlFor="vehicle-contact"
          className="mb-1.5 block text-sm font-semibold text-slate-900"
        >
          {t.vehicle.contactLabel}
        </label>
        <input
          id="vehicle-contact"
          type="text"
          value={form.contact}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, contact: e.target.value }));
            if (errors.contact) {
              setErrors((prev) => ({ ...prev, contact: undefined }));
            }
          }}
          placeholder={t.vehicle.contactPlaceholder}
          className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />
        {errors.contact && (
          <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.contact}</p>
        )}
      </div>

      <FormActionButtons
        lang={lang}
        submitLabel={t.actions.submitLabels.vehicle}
        whatsappHref={buildWhatsAppHref(createVehicleSubmission(form, lang))}
        submittedBooking={submittedBooking}
        onViewSubmittedDetail={onViewSubmittedDetail}
      />
    </form>
  );
}
