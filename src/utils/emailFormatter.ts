import { Language, TRANSLATIONS } from '../i18n/translations';
import {
  AIRPORT_VEHICLES,
  AirportFormData,
  LOTTE_WORLD_PRICING,
  LUGGAGE_ROUTES,
  LotteWorldFormData,
  LuggageFormData,
  MAIL_TITLE,
  SubmittedBooking,
  VEHICLE_OVERTIME_RATES,
  VEHICLE_RATE_TABLE,
  VEHICLE_SERVICE_VEHICLES,
  VehicleFormData,
} from '../types/booking';

export const NIGHT_SURCHARGE_AMOUNT = 20000;
export const WHATSAPP_NUMBER = '821025986084';
export const RECIPIENT_EMAIL = 'glt-yk@hotmail.com';

export function isNightSurchargeTime(timeStr: string): boolean {
  if (!timeStr || !timeStr.includes(':')) return false;
  const [hourRaw, minuteRaw] = timeStr.split(':');
  const hour = Number(hourRaw);
  const minute = Number(minuteRaw);
  if (Number.isNaN(hour) || Number.isNaN(minute)) return false;
  return hour >= 22 || hour < 6 || (hour === 6 && minute === 0);
}

export function formatKRW(amount: number, lang: Language = 'ko'): string {
  const formatted = amount.toLocaleString('en-US');
  switch (lang) {
    case 'en':
      return `₩${formatted}`;
    case 'ja':
      return `${formatted}ウォン`;
    case 'ch':
      return `${formatted}韩元`;
    case 'ko':
    default:
      return `${formatted}원`;
  }
}

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function buildMailtoHref(booking: SubmittedBooking): string {
  const subject = encodeURIComponent(booking.mailTitle);
  const body = encodeURIComponent(booking.emailBody);
  return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
}

export function buildWhatsAppHref(booking: SubmittedBooking): string {
  const text = encodeURIComponent(booking.emailBody);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function buildWhatsAppConfirmationHref(
  booking: SubmittedBooking,
  lang: Language = 'ko'
): string {
  const t = TRANSLATIONS[lang];
  const text = encodeURIComponent(
    `${t.actions.whatsappConfirmHeader}\n${booking.emailBody}\n\n${t.actions.whatsappConfirmFooter}`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function createAirportSubmission(
  data: AirportFormData,
  lang: Language = 'ko'
): SubmittedBooking {
  const t = TRANSLATIONS[lang];
  const vehicle = AIRPORT_VEHICLES.find((v) => v.id === data.vehicle) ?? AIRPORT_VEHICLES[0];
  const vehicleText = t.airport.vehicles[vehicle.id];
  const nightSurcharge = isNightSurchargeTime(data.pickupTime);
  const dateTimeText = `${data.pickupDate} ${data.pickupTime}`.trim() || t.notEntered;
  const basePrice = vehicle.price ?? 0;
  const totalPrice = basePrice + (nightSurcharge ? NIGHT_SURCHARGE_AMOUNT : 0);

  const summaryRows: SubmittedBooking['summaryRows'] = [
    { label: t.airport.mailSummary.service, value: t.categories.airport.label },
    { label: t.airport.mailSummary.applicant, value: data.applicantName.trim() || t.notEntered },
    {
      label: t.airport.mailSummary.airport,
      value: `${t.airport.terminalPrefix} ${data.terminal}`,
    },
    {
      label: t.airport.mailSummary.flight,
      value: data.flightNumber.trim().toUpperCase() || t.notEntered,
    },
    { label: t.airport.mailSummary.hotel, value: data.pickupHotel.trim() || t.notEntered },
    { label: t.airport.mailSummary.time, value: dateTimeText },
    { label: t.airport.mailSummary.passengers, value: `${data.passengers}${t.unitPerson}` },
    { label: t.airport.mailSummary.bags, value: `${data.bags}${t.unitBag}` },
    {
      label: t.airport.mailSummary.vehicle,
      value: `${vehicleText.name} (${formatKRW(basePrice, lang)} · ${vehicleText.capacity})`,
    },
    {
      label: t.airport.mailSummary.nightSurcharge,
      value: nightSurcharge
        ? t.airport.mailSummary.nightAppliedVal(formatKRW(NIGHT_SURCHARGE_AMOUNT, lang))
        : t.noneApplicable,
      highlight: nightSurcharge,
    },
    { label: t.airport.mailSummary.totalFare, value: formatKRW(totalPrice, lang), highlight: true },
    { label: t.airport.mailSummary.contact, value: data.contact.trim() || t.notEntered },
  ];

  const emailBody = [
    `[${MAIL_TITLE}] ${t.airport.mailSummary.header}`,
    '----------------------------------------',
    ...summaryRows.map((row) => `${row.label}: ${row.value}`),
    '----------------------------------------',
    t.airport.mailSummary.footerNote,
    `* ${t.afterHoursNotice}`,
  ].join('\n');

  return {
    id: `booking-${Date.now()}`,
    category: 'airport',
    categoryLabel: t.categories.airport.label,
    mailTitle: MAIL_TITLE,
    summaryRows,
    emailBody,
    createdAt: new Date().toISOString(),
  };
}

export function createVehicleSubmission(
  data: VehicleFormData,
  lang: Language = 'ko'
): SubmittedBooking {
  const t = TRANSLATIONS[lang];
  const vehicle =
    VEHICLE_SERVICE_VEHICLES.find((v) => v.id === data.vehicle) ?? VEHICLE_SERVICE_VEHICLES[0];
  const vehicleText = t.vehicle.vehicles[vehicle.id];
  const dateTimeText = `${data.pickupDate} ${data.pickupTime}`.trim() || t.notEntered;
  const matchedRoute = VEHICLE_RATE_TABLE.find((r) => r.id === data.routeId);
  const routeLabel = matchedRoute ? t.vehicle.routes[matchedRoute.id].title : t.vehicle.customCourse;
  const routePrice = matchedRoute ? matchedRoute.prices[vehicle.id] : null;
  const overtimeRate = VEHICLE_OVERTIME_RATES[vehicle.id];

  const summaryRows: SubmittedBooking['summaryRows'] = [
    { label: t.vehicle.mailSummary.service, value: t.categories.vehicle.label },
    { label: t.vehicle.mailSummary.applicant, value: data.applicantName.trim() || t.notEntered },
    { label: t.vehicle.mailSummary.course, value: routeLabel },
    { label: t.vehicle.mailSummary.destination, value: data.destination.trim() || t.notEntered },
    { label: t.vehicle.mailSummary.hotel, value: data.pickupHotel.trim() || t.notEntered },
    { label: t.vehicle.mailSummary.time, value: dateTimeText },
    { label: t.vehicle.mailSummary.passengers, value: `${data.passengers}${t.unitPerson}` },
    {
      label: t.vehicle.mailSummary.vehicle,
      value: `${vehicleText.name} (${vehicleText.capacity})`,
    },
    {
      label: t.vehicle.mailSummary.base10h,
      value: routePrice !== null ? formatKRW(routePrice, lang) : t.vehicle.separateQuote,
      highlight: routePrice !== null,
    },
    {
      label: t.vehicle.mailSummary.overtime,
      value: formatKRW(overtimeRate, lang),
    },
    { label: t.vehicle.mailSummary.contact, value: data.contact.trim() || t.notEntered },
  ];

  const emailBody = [
    `[${MAIL_TITLE}] ${t.vehicle.mailSummary.header}`,
    '----------------------------------------',
    ...summaryRows.map((row) => `${row.label}: ${row.value}`),
    '----------------------------------------',
    `* ${t.vehicle.includeNotice}`,
    `* ${t.vehicle.pricingNoticeBody}`,
    t.vehicle.mailSummary.leadTimeNote,
    `* ${t.afterHoursNotice}`,
  ].join('\n');

  return {
    id: `booking-${Date.now()}`,
    category: 'vehicle',
    categoryLabel: t.categories.vehicle.label,
    mailTitle: MAIL_TITLE,
    summaryRows,
    emailBody,
    createdAt: new Date().toISOString(),
  };
}

export function createLuggageSubmission(
  data: LuggageFormData,
  lang: Language = 'ko'
): SubmittedBooking {
  const t = TRANSLATIONS[lang];
  const route = LUGGAGE_ROUTES.find((r) => r.id === data.route) ?? LUGGAGE_ROUTES[0];
  const routeText = t.luggage.routes[route.id];
  const dateTimeText = `${data.pickupDate} ${data.pickupTime}`.trim() || t.notEntered;
  const totalBags = data.bagsUnder20 + data.bagsUnder28 + data.bagsOver30;

  const prices = route.unitPrices;
  const subUnder20 = prices ? data.bagsUnder20 * prices.under20 : null;
  const subUnder28 = prices ? data.bagsUnder28 * prices.under28 : null;
  const subOver30 = prices ? data.bagsOver30 * prices.over30 : null;
  const totalPrice =
    subUnder20 !== null && subUnder28 !== null && subOver30 !== null
      ? subUnder20 + subUnder28 + subOver30
      : null;

  const summaryRows: SubmittedBooking['summaryRows'] = [
    { label: t.luggage.mailSummary.service, value: t.categories.luggage.label },
    { label: t.luggage.mailSummary.applicant, value: data.applicantName.trim() || t.notEntered },
    { label: t.luggage.mailSummary.hotel, value: data.hotelName.trim() || t.notEntered },
    { label: t.luggage.mailSummary.time, value: dateTimeText },
    {
      label: t.luggage.mailSummary.route,
      value: `${routeText.title} (${routeText.routeText})`,
    },
    {
      label: t.luggage.mailSummary.under20,
      value:
        prices && subUnder20 !== null
          ? `${data.bagsUnder20}${t.unitBag} (${t.luggage.mailSummary.perUnit(
              formatKRW(prices.under20, lang),
              formatKRW(subUnder20, lang)
            )})`
          : `${data.bagsUnder20}${t.unitBag}`,
    },
    {
      label: t.luggage.mailSummary.under28,
      value:
        prices && subUnder28 !== null
          ? `${data.bagsUnder28}${t.unitBag} (${t.luggage.mailSummary.perUnit(
              formatKRW(prices.under28, lang),
              formatKRW(subUnder28, lang)
            )})`
          : `${data.bagsUnder28}${t.unitBag}`,
    },
    {
      label: t.luggage.mailSummary.over30,
      value:
        prices && subOver30 !== null
          ? `${data.bagsOver30}${t.unitBag} (${t.luggage.mailSummary.perUnit(
              formatKRW(prices.over30, lang),
              formatKRW(subOver30, lang)
            )})`
          : `${data.bagsOver30}${t.unitBag}`,
    },
    { label: t.luggage.mailSummary.totalBags, value: `${totalBags}${t.unitBag}` },
    {
      label: t.luggage.mailSummary.totalPrice,
      value: totalPrice !== null ? formatKRW(totalPrice, lang) : t.luggage.groupQuoteLabel,
      highlight: true,
    },
    { label: t.luggage.mailSummary.contact, value: data.contact.trim() || t.notEntered },
  ];

  const emailBody = [
    `[${MAIL_TITLE}] ${t.luggage.mailSummary.header}`,
    '----------------------------------------',
    ...summaryRows.map((row) => `${row.label}: ${row.value}`),
    '----------------------------------------',
    t.luggage.mailSummary.leadTimeNote,
    `* ${t.afterHoursNotice}`,
  ].join('\n');

  return {
    id: `booking-${Date.now()}`,
    category: 'luggage',
    categoryLabel: t.categories.luggage.label,
    mailTitle: MAIL_TITLE,
    summaryRows,
    emailBody,
    createdAt: new Date().toISOString(),
  };
}

export function createLotteWorldSubmission(
  data: LotteWorldFormData,
  lang: Language = 'ko'
): SubmittedBooking {
  const t = TRANSLATIONS[lang];
  const adultTotal = data.adults * LOTTE_WORLD_PRICING.adult.discounted;
  const childTotal = data.children * LOTTE_WORLD_PRICING.child.discounted;
  const regularTotal =
    data.adults * LOTTE_WORLD_PRICING.adult.regular +
    data.children * LOTTE_WORLD_PRICING.child.regular;
  const finalTotal = adultTotal + childTotal;
  const totalSaved = regularTotal - finalTotal;

  const summaryRows: SubmittedBooking['summaryRows'] = [
    { label: t.lotteworld.mailSummary.service, value: t.categories.lotteworld.label },
    { label: t.lotteworld.mailSummary.visitDate, value: data.visitDate || t.unspecified },
    {
      label: t.lotteworld.mailSummary.adultRow,
      value: `${data.adults}${t.unitPerson} · ${formatKRW(adultTotal, lang)}`,
    },
    {
      label: t.lotteworld.mailSummary.childRow,
      value: `${data.children}${t.unitPerson} · ${formatKRW(childTotal, lang)}`,
    },
    { label: t.lotteworld.mailSummary.discountRow, value: `-${formatKRW(totalSaved, lang)}` },
    { label: t.lotteworld.mailSummary.finalRow, value: formatKRW(finalTotal, lang), highlight: true },
    { label: t.lotteworld.mailSummary.contact, value: data.contact.trim() || t.notEntered },
  ];

  const emailBody = [
    `[${MAIL_TITLE}] ${t.lotteworld.mailSummary.header}`,
    '----------------------------------------',
    ...summaryRows.map((row) => `${row.label}: ${row.value}`),
    '----------------------------------------',
    t.lotteworld.mailSummary.priceNote,
    t.lotteworld.mailSummary.leadTimeNote,
    `* ${t.afterHoursNotice}`,
  ].join('\n');

  return {
    id: `booking-${Date.now()}`,
    category: 'lotteworld',
    categoryLabel: t.categories.lotteworld.label,
    mailTitle: MAIL_TITLE,
    summaryRows,
    emailBody,
    createdAt: new Date().toISOString(),
  };
}
