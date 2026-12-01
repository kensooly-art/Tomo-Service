import { useEffect, useRef, useState } from 'react';
import {
  CarFront,
  Clock,
  Globe,
  History,
  Luggage,
  PlaneLanding,
  Ticket,
} from 'lucide-react';
import { ServiceBanner } from './components/ServiceBanner';
import { HistorySheet, SubmissionSheet } from './components/SubmissionSheet';
import { AirportServiceForm } from './components/forms/AirportServiceForm';
import { LotteWorldForm } from './components/forms/LotteWorldForm';
import { LuggageServiceForm } from './components/forms/LuggageServiceForm';
import { VehicleServiceForm } from './components/forms/VehicleServiceForm';
import { LANGUAGE_OPTIONS, Language, TRANSLATIONS } from './i18n/translations';
import {
  SERVICE_CATEGORIES,
  ServiceCategoryId,
  SubmittedBooking,
} from './types/booking';
import { buildMailtoHref } from './utils/emailFormatter';

const STORAGE_KEY = 'tomo_korea_travel_bookings_v1';
const LANG_STORAGE_KEY = 'tomo_korea_travel_lang_v1';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ko' || saved === 'en' || saved === 'ja' || saved === 'ch') {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'ko';
}

function CategoryNavIcon({
  categoryId,
  active,
}: {
  categoryId: ServiceCategoryId;
  active: boolean;
}) {
  const className = `h-5 w-5 transition-colors ${
    active ? 'text-blue-700' : 'text-slate-500'
  }`;
  switch (categoryId) {
    case 'airport':
      return <PlaneLanding className={className} />;
    case 'vehicle':
      return <CarFront className={className} />;
    case 'luggage':
      return <Luggage className={className} />;
    case 'lotteworld':
      return <Ticket className={className} />;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategoryId>('airport');
  const [activeSubmission, setActiveSubmission] = useState<SubmittedBooking | null>(null);
  const [latestSubmissions, setLatestSubmissions] = useState<
    Partial<Record<ServiceCategoryId, SubmittedBooking>>
  >({});
  const [historyOpen, setHistoryOpen] = useState(false);
  const [history, setHistory] = useState<SubmittedBooking[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SubmittedBooking[]) : [];
    } catch {
      return [];
    }
  });

  const formSectionRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
    const option = LANGUAGE_OPTIONS.find((item) => item.code === lang);
    if (option) {
      document.documentElement.lang = option.htmlLang;
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  const handleSelectCategory = (categoryId: ServiceCategoryId) => {
    setSelectedCategory(categoryId);
    if (window.innerWidth < 1024 && formSectionRef.current) {
      formSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookingSubmit = (booking: SubmittedBooking) => {
    setHistory((prev) => [booking, ...prev].slice(0, 20));
    setLatestSubmissions((prev) => ({ ...prev, [booking.category]: booking }));

    const mailLink = document.createElement('a');
    mailLink.href = buildMailtoHref(booking);
    mailLink.style.display = 'none';
    document.body.appendChild(mailLink);
    mailLink.click();
    document.body.removeChild(mailLink);
  };

  const activeCategoryMeta = t.categories[selectedCategory];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Compact Sticky Top Bar (<=56px on mobile) */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg font-extrabold uppercase tracking-tight text-slate-900 whitespace-nowrap shrink-0 sm:text-2xl"
          >
            TOMO KOREA TRAVEL
          </a>

          <nav
            aria-label={t.heroTitle}
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleSelectCategory(category.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'font-semibold text-blue-700 underline decoration-2 underline-offset-8'
                      : 'hover:text-slate-900'
                  }`}
                >
                  {t.categories[category.id].label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setHistoryOpen(true)}
            className="flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <History className="h-3.5 w-3.5 text-slate-500" />
            <span>
              {t.historyButton}
              {history.length > 0 ? ` (${history.length})` : ''}
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="mx-auto max-w-6xl px-4 pt-3 pb-24 sm:px-6 sm:pt-6 lg:pb-14">
        {/* Top Language Selector Bar (Ko, En, Ja, Ch with Globe icon) */}
        <div className="mb-4 flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 sm:mb-6 sm:px-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0">
            <Globe className="h-4 w-4 text-blue-700 shrink-0" />
            <span>{t.languageBarLabel}</span>
          </div>

          <div
            role="group"
            aria-label={t.languageBarLabel}
            className="grid grid-cols-4 gap-1 rounded-xl bg-slate-100 p-1"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const active = lang === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  aria-pressed={active}
                  aria-label={`${option.shortLabel} (${option.nativeLabel})`}
                  title={option.nativeLabel}
                  onClick={() => setLang(option.code)}
                  className={`flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-1 text-xs transition-all whitespace-nowrap sm:px-3 ${
                    active
                      ? 'bg-white font-bold text-blue-700 shadow-sm ring-1 ring-slate-200/80'
                      : 'font-medium text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>{option.shortLabel}</span>
                  <span className="hidden sm:inline text-[11px] font-normal opacity-80">
                    {option.nativeLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left Column: Primary Category Selector + Active Visual Banner */}
          <aside className="space-y-4 lg:sticky lg:top-22 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-slate-500">{t.heroEyebrow}</p>
              <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl text-balance">
                {t.heroTitle}
              </h1>
            </div>

            {/* 4 Major Categories Selector */}
            <div
              role="tablist"
              aria-label={t.heroTitle}
              className="grid grid-cols-2 gap-2.5"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const active = selectedCategory === category.id;
                const catText = t.categories[category.id];
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectCategory(category.id)}
                    className={`flex min-h-[76px] flex-col justify-between rounded-2xl border p-3.5 text-left transition-all active:scale-[0.98] ${
                      active
                        ? 'border-blue-600 bg-blue-50/80 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <CategoryNavIcon categoryId={category.id} active={active} />
                    </div>
                    <div className="mt-2.5">
                      <div
                        className={`text-sm font-bold leading-snug ${
                          active ? 'text-blue-950' : 'text-slate-900'
                        }`}
                      >
                        {catText.label}
                      </div>
                      <div className="mt-0.5 text-[11px] font-medium text-slate-500">
                        {catText.leadTimeNotice}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Category Visual Banner (ONLY selected category is shown) */}
            <div className="hidden lg:block">
              <ServiceBanner categoryId={selectedCategory} lang={lang} />
            </div>
          </aside>

          {/* Right Column: ONLY Selected Category Content & Form */}
          <section
            ref={formSectionRef}
            aria-label={activeCategoryMeta.label}
            className="scroll-mt-16 space-y-4 lg:col-span-7"
          >
            {/* Mobile Banner for Selected Category */}
            <div className="lg:hidden">
              <ServiceBanner categoryId={selectedCategory} lang={lang} />
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7">
              <div className="mb-5 border-b border-slate-100 pb-4">
                <div className="text-xs font-medium text-blue-700">
                  {t.selectedProductPrefix} · {activeCategoryMeta.leadTimeNotice}
                </div>
                <h2 className="mt-0.5 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                  {activeCategoryMeta.label} {t.formSuffix}
                </h2>
                <p className="mt-1 text-xs text-slate-500">{activeCategoryMeta.subtitle}</p>

                <div className="mt-3 flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                  <div className="leading-relaxed">
                    <span className="font-semibold text-slate-900">
                      {activeCategoryMeta.leadTimeNotice}
                    </span>
                    <span className="mx-1.5 text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span>{t.afterHoursNotice}</span>
                  </div>
                </div>
              </div>

              {/* Strict Single-Category Output */}
              {selectedCategory === 'airport' && (
                <AirportServiceForm
                  lang={lang}
                  submittedBooking={latestSubmissions.airport ?? null}
                  onSubmitBooking={handleBookingSubmit}
                  onViewSubmittedDetail={(booking) => setActiveSubmission(booking)}
                />
              )}
              {selectedCategory === 'vehicle' && (
                <VehicleServiceForm
                  lang={lang}
                  submittedBooking={latestSubmissions.vehicle ?? null}
                  onSubmitBooking={handleBookingSubmit}
                  onViewSubmittedDetail={(booking) => setActiveSubmission(booking)}
                />
              )}
              {selectedCategory === 'luggage' && (
                <LuggageServiceForm
                  lang={lang}
                  submittedBooking={latestSubmissions.luggage ?? null}
                  onSubmitBooking={handleBookingSubmit}
                  onViewSubmittedDetail={(booking) => setActiveSubmission(booking)}
                />
              )}
              {selectedCategory === 'lotteworld' && (
                <LotteWorldForm
                  lang={lang}
                  submittedBooking={latestSubmissions.lotteworld ?? null}
                  onSubmitBooking={handleBookingSubmit}
                  onViewSubmittedDetail={(booking) => setActiveSubmission(booking)}
                />
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Mobile Bottom Thumb-Zone Navigation Bar (<=60px height) */}
      <nav
        aria-label={t.heroTitle}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md lg:hidden pb-safe"
      >
        <div className="mx-auto grid h-15 max-w-md grid-cols-4 items-center">
          {SERVICE_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            const catText = t.categories[category.id];
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleSelectCategory(category.id)}
                className="flex min-h-[48px] flex-col items-center justify-center gap-1 px-1 transition-colors"
              >
                <CategoryNavIcon categoryId={category.id} active={active} />
                <span
                  className={`text-[11px] leading-none whitespace-nowrap ${
                    active ? 'font-bold text-blue-700' : 'font-medium text-slate-600'
                  }`}
                >
                  {catText.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Modals / Bottom Sheets */}
      <SubmissionSheet
        booking={activeSubmission}
        lang={lang}
        onClose={() => setActiveSubmission(null)}
      />

      <HistorySheet
        isOpen={historyOpen}
        lang={lang}
        bookings={history}
        onClose={() => setHistoryOpen(false)}
        onSelectBooking={(booking) => {
          setHistoryOpen(false);
          setActiveSubmission(booking);
        }}
        onClearHistory={() => setHistory([])}
      />
    </div>
  );
}
