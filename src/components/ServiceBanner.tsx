import { useState } from 'react';
import { CarFront, Luggage, PlaneLanding, Ticket } from 'lucide-react';
import airportBannerImg from '../assets/images/airport_transfer_photo_1796095886240.jpg';
import lotteWorldBannerImg from '../assets/images/lotte_world_banner_1796092620300.jpg';
import luggageBannerImg from '../assets/images/luggage_service_banner_1796092619349.jpg';
import vehicleBannerImg from '../assets/images/vehicle_service_banner_1796092619340.jpg';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { ServiceCategoryId } from '../types/booking';

interface ServiceBannerProps {
  categoryId: ServiceCategoryId;
  lang: Language;
}

const IMAGE_MAP: Partial<Record<ServiceCategoryId, string>> = {
  airport: airportBannerImg,
  vehicle: vehicleBannerImg,
  luggage: luggageBannerImg,
  lotteworld: lotteWorldBannerImg,
};

function CategoryIcon({ categoryId }: { categoryId: ServiceCategoryId }) {
  const iconClass = 'h-5 w-5 text-white/90';
  switch (categoryId) {
    case 'airport':
      return <PlaneLanding className={iconClass} />;
    case 'vehicle':
      return <CarFront className={iconClass} />;
    case 'luggage':
      return <Luggage className={iconClass} />;
    case 'lotteworld':
      return <Ticket className={iconClass} />;
  }
}

export function ServiceBanner({ categoryId, lang }: ServiceBannerProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const category = TRANSLATIONS[lang].categories[categoryId];
  const imageSrc = IMAGE_MAP[categoryId];
  const showImage = Boolean(imageSrc && !failedImages[categoryId]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900">
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        {showImage ? (
          <img
            src={imageSrc}
            alt={category.label}
            referrerPolicy="no-referrer"
            onError={() =>
              setFailedImages((prev) => ({
                ...prev,
                [categoryId]: true,
              }))
            }
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="relative h-full w-full bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
            <svg
              viewBox="0 0 640 360"
              className="h-full w-full opacity-90"
              aria-hidden="true"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <linearGradient id="skyGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0F172A" />
                  <stop offset="55%" stopColor="#1E3A8A" />
                  <stop offset="100%" stopColor="#0F172A" />
                </linearGradient>
              </defs>
              <rect width="640" height="360" fill="url(#skyGrad)" />
            </svg>
          </div>
        )}

        {/* Measured readability scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <div className="flex items-center gap-2 text-xs text-slate-200/90">
            <CategoryIcon categoryId={categoryId} />
            <span>{category.meta}</span>
          </div>
          <h2 className="mt-1.5 text-xl font-bold tracking-tight text-white sm:text-2xl text-balance">
            {category.label}
          </h2>
          <p className="mt-1 text-xs text-slate-200/90 sm:text-sm">
            {category.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
