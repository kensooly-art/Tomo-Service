export type ServiceCategoryId = 'airport' | 'vehicle' | 'luggage' | 'lotteworld';

export type AirportTerminal = 'T1' | 'T2';

export type VehicleId = 'carnival' | 'staria' | 'solati';

export type VehicleRouteId =
  | 'seoul_city'
  | 'gyeonggi_area'
  | 'chuncheon_area'
  | 'jeonju'
  | 'gangwon_seorak'
  | 'custom';

export interface VehicleRateRow {
  id: Exclude<VehicleRouteId, 'custom'>;
  itinerary: string;
  englishLabel: string;
  prices: Record<VehicleId, number>;
}

export type LuggageRouteId = 'airport_delivery' | 'busan_delivery' | 'group_delivery';

export interface VehicleOption {
  id: VehicleId;
  name: string;
  seatsLabel: string;
  maxPassengers: number;
  maxBags?: number;
  capacitySummary: string;
  price?: number;
}

export interface LuggageRouteOption {
  id: LuggageRouteId;
  title: string;
  routeLabel: string;
  priceLabel: string;
  description: string;
  unitPrices: {
    under20: number;
    under28: number;
    over30: number;
  } | null;
}

export interface AirportFormData {
  applicantName: string;
  terminal: AirportTerminal;
  flightNumber: string;
  pickupHotel: string;
  pickupDate: string;
  pickupTime: string;
  passengers: number;
  bags: number;
  vehicle: VehicleId;
  contact: string;
}

export interface VehicleFormData {
  applicantName: string;
  routeId: VehicleRouteId;
  destination: string;
  pickupHotel: string;
  pickupDate: string;
  pickupTime: string;
  passengers: number;
  vehicle: VehicleId;
  contact: string;
}

export interface LuggageFormData {
  applicantName: string;
  hotelName: string;
  pickupDate: string;
  pickupTime: string;
  route: LuggageRouteId;
  bagsUnder20: number;
  bagsUnder28: number;
  bagsOver30: number;
  contact: string;
}

export interface LotteWorldFormData {
  adults: number;
  children: number;
  visitDate: string;
  contact: string;
}

export interface SubmittedBooking {
  id: string;
  category: ServiceCategoryId;
  categoryLabel: string;
  mailTitle: string;
  summaryRows: Array<{ label: string; value: string; highlight?: boolean }>;
  emailBody: string;
  createdAt: string;
}

export const MAIL_TITLE = 'tomo korea travel';
export const AFTER_HOURS_NOTICE =
  '모든 서비스 6시간 이후 서비스 신청은 별도 추가비용이 발생합니다.';
export const VEHICLE_PRICING_NOTICE =
  '차량서비스는 기본 10시간 기준이며, 위치, 차량, 인원에 따라 금액이 다릅니다.';

export const SERVICE_CATEGORIES: Array<{
  id: ServiceCategoryId;
  label: string;
  shortLabel: string;
  subtitle: string;
  meta: string;
  leadTimeNotice: string;
}> = [
  {
    id: 'airport',
    label: '공항 서비스',
    shortLabel: '공항',
    subtitle: '인천공항 T1·T2 ↔ 호텔 전용 픽업·샌딩',
    meta: '전용 차량 · 항공편 연동 · 최소 24시간 이전 신청',
    leadTimeNotice: '최소 24시간 이전 신청',
  },
  {
    id: 'vehicle',
    label: '차량 서비스',
    shortLabel: '차량',
    subtitle: '기본 10시간 기준 · 위치·차량·인원별 맞춤 프라이빗 차량',
    meta: '7인승 · 9인승 · 14인승 · 기본 10시간 기준',
    leadTimeNotice: '최소 24시간 이전 신청',
  },
  {
    id: 'luggage',
    label: '케리어 배송 서비스',
    shortLabel: '케리어',
    subtitle: '호텔·공항·부산 간 안전한 수하물 당일 배송',
    meta: '공항배송 · 부산배송 · 최소 24시간 이전 신청',
    leadTimeNotice: '최소 24시간 이전 신청',
  },
  {
    id: 'lotteworld',
    label: '롯데월드 자유이용권 구매',
    shortLabel: '롯데월드',
    subtitle: '성인·아동 종일 자유이용권 특별 할인 예매',
    meta: '성인 45,000원 · 아동 33,000원 · 당일 신청 가능',
    leadTimeNotice: '당일 신청 가능',
  },
];

export const AIRPORT_VEHICLES: VehicleOption[] = [
  {
    id: 'carnival',
    name: '7인승 카니발',
    seatsLabel: '최대 1~4명 · 가방 최대 6개',
    maxPassengers: 4,
    maxBags: 6,
    capacitySummary: '탑승인원 최대 1~4명 · 가방 최대 6개',
    price: 89000,
  },
  {
    id: 'staria',
    name: '9인승 스타리어',
    seatsLabel: '최대 1~6명 · 가방 최대 8개',
    maxPassengers: 6,
    maxBags: 8,
    capacitySummary: '탑승인원 최대 1~6명 · 가방 최대 8개',
    price: 89000,
  },
  {
    id: 'solati',
    name: '14인승 솔라티',
    seatsLabel: '최대 1~10명 · 가방 최대 18개',
    maxPassengers: 10,
    maxBags: 18,
    capacitySummary: '탑승인원 최대 1~10명 · 가방 최대 18개',
    price: 199000,
  },
];

export const VEHICLE_SERVICE_VEHICLES: VehicleOption[] = [
  {
    id: 'carnival',
    name: '7인승 카니발',
    seatsLabel: '탑승인원 최대 1~4명',
    maxPassengers: 4,
    capacitySummary: '탑승인원 최대 1~4명',
  },
  {
    id: 'staria',
    name: '9인승 스타리어',
    seatsLabel: '탑승인원 최대 1~6명',
    maxPassengers: 6,
    capacitySummary: '탑승인원 최대 1~6명',
  },
  {
    id: 'solati',
    name: '14인승 솔라티',
    seatsLabel: '탑승인원 최대 1~12명',
    maxPassengers: 12,
    capacitySummary: '탑승인원 최대 1~12명',
  },
];

export const VEHICLE_RATE_TABLE: VehicleRateRow[] = [
  {
    id: 'seoul_city',
    itinerary: '서울 시티투어 (10시간)',
    englishLabel: 'SEOUL CITY TOUR',
    prices: { carnival: 290000, staria: 290000, solati: 400000 },
  },
  {
    id: 'gyeonggi_area',
    itinerary: '서울 - 경기도 일대 (10시간)',
    englishLabel: '수원 · 포천 등',
    prices: { carnival: 340000, staria: 340000, solati: 450000 },
  },
  {
    id: 'chuncheon_area',
    itinerary: '서울 - 춘천 일대 (10시간)',
    englishLabel: 'SEOUL - CHUNCHEON AREA',
    prices: { carnival: 360000, staria: 360000, solati: 480000 },
  },
  {
    id: 'jeonju',
    itinerary: '서울 - 전주 (10시간)',
    englishLabel: 'SEOUL - JEONJU',
    prices: { carnival: 400000, staria: 400000, solati: 550000 },
  },
  {
    id: 'gangwon_seorak',
    itinerary: '서울 - 강원도·설악산 (10시간)',
    englishLabel: '속초 · 설악산 등',
    prices: { carnival: 400000, staria: 400000, solati: 550000 },
  },
];

export const VEHICLE_OVERTIME_RATES: Record<VehicleId, number> = {
  carnival: 30000,
  staria: 30000,
  solati: 40000,
};

export const VEHICLE_INCLUDE_NOTICE =
  '포함: 차량 · 유류비 · 기사님 · 통행료 · 주차비 · 기사 중식 · 팁 (19:00 이후 운행 시 기사 석식비 10,000원 추가)';

export const LUGGAGE_ROUTES: LuggageRouteOption[] = [
  {
    id: 'airport_delivery',
    title: '공항배송',
    routeLabel: '호텔 - 공항',
    priceLabel: '20인치 이하 18,000원 · 28인치 이하 25,000원 · 30인치 이상 30,000원',
    description:
      '호텔 체크인 후 출국 시간까지 자유로운 여행의 마무리, 바로 공항으로 이동 후 케리어 수령',
    unitPrices: {
      under20: 18000,
      under28: 25000,
      over30: 30000,
    },
  },
  {
    id: 'busan_delivery',
    title: '부산배송',
    routeLabel: '서울호텔 - 부산호텔',
    priceLabel: '20인치 이하 25,000원 · 28인치 이하 30,000원 · 30인치 이상 40,000원',
    description: 'KTX 이용 시 자유로운 이용 및 안전한 여행',
    unitPrices: {
      under20: 25000,
      under28: 30000,
      over30: 40000,
    },
  },
  {
    id: 'group_delivery',
    title: '단체 배송',
    routeLabel: '케리어 20개 이상',
    priceLabel: '별도문의',
    description: '단체배송은 케리어 20개 이상 기준 · 일정에 맞춘 전용 픽업 및 안전 배송',
    unitPrices: null,
  },
];

export const LOTTE_WORLD_PRICING = {
  adult: {
    regular: 67000,
    discounted: 45000,
  },
  child: {
    regular: 50000,
    discounted: 33000,
  },
};
