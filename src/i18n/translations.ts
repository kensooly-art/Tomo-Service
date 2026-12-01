import {
  AirportTerminal,
  LuggageRouteId,
  ServiceCategoryId,
  VehicleId,
  VehicleRouteId,
} from '../types/booking';

export type Language = 'ko' | 'en' | 'ja' | 'ch';

export const LANGUAGE_OPTIONS: Array<{
  code: Language;
  shortLabel: string;
  nativeLabel: string;
  htmlLang: string;
}> = [
  { code: 'ko', shortLabel: 'Ko', nativeLabel: '한국어', htmlLang: 'ko' },
  { code: 'en', shortLabel: 'En', nativeLabel: 'English', htmlLang: 'en' },
  { code: 'ja', shortLabel: 'Ja', nativeLabel: '日本語', htmlLang: 'ja' },
  { code: 'ch', shortLabel: 'Ch', nativeLabel: '中文', htmlLang: 'zh' },
];

export interface TranslationBundle {
  languageBarLabel: string;
  historyButton: string;
  heroEyebrow: string;
  heroTitle: string;
  selectedProductPrefix: string;
  formSuffix: string;
  afterHoursNotice: string;
  currencyUnit: string;
  notEntered: string;
  noneApplicable: string;
  unspecified: string;
  unitPerson: string;
  unitBag: string;
  categories: Record<
    ServiceCategoryId,
    {
      label: string;
      shortLabel: string;
      subtitle: string;
      meta: string;
      leadTimeNotice: string;
    }
  >;
  actions: {
    submitLabels: Record<ServiceCategoryId, string>;
    whatsappInquiry: string;
    helperPrefix: string;
    helperMiddle: string;
    helperSuffix: string;
    completionTitle: string;
    completionDesc: string;
    completionStep1: string;
    completionStep2: string;
    whatsappConfirmBtn: string;
    viewSubmittedDetail: string;
    reopenEmailApp: string;
    whatsappConfirmHeader: string;
    whatsappConfirmFooter: string;
  };
  validation: {
    applicantName: string;
    flightNumber: string;
    pickupHotel: string;
    hotelName: string;
    destination: string;
    pickupTime: string;
    contact: string;
    totalBags: string;
    lotteTickets: string;
  };
  airport: {
    terminalLabel: string;
    terminalPrefix: string;
    applicantNameLabel: string;
    applicantNamePlaceholder: string;
    flightLabel: string;
    flightPlaceholder: string;
    hotelLabel: string;
    hotelPlaceholder: string;
    pickupTimeLabel: string;
    dateAria: string;
    timeAria: string;
    nightApplied: string;
    nightGuideTitle: string;
    nightGuideDesc: string;
    passengersLabel: string;
    passengersHelper: string;
    bagsLabel: string;
    bagsHelper: string;
    vehicleLabel: string;
    vehicleSub: string;
    overCapacityTag: string;
    conflictWarning: (pax: number, bags: number) => string;
    switchVehicle: (name: string) => string;
    baseFareLabel: (vehicleName: string) => string;
    nightSurchargeLabel: string;
    totalEstimatedLabel: string;
    contactLabel: string;
    contactPlaceholder: string;
    vehicles: Record<VehicleId, { name: string; capacity: string }>;
    mailSummary: {
      header: string;
      service: string;
      applicant: string;
      airport: string;
      flight: string;
      hotel: string;
      time: string;
      passengers: string;
      bags: string;
      vehicle: string;
      nightSurcharge: string;
      nightAppliedVal: (amount: string) => string;
      totalFare: string;
      contact: string;
      footerNote: string;
    };
  };
  vehicle: {
    rateTableTitle: string;
    rateTableBadge: string;
    rateTableSubtitle: string;
    colCourse: string;
    colCarnival: string;
    colCarnivalPax: string;
    colStaria: string;
    colStariaPax: string;
    colSolati: string;
    colSolatiPax: string;
    overtimeRow: string;
    includeNotice: string;
    pricingNoticeTitle: string;
    pricingNoticeBody: string;
    applicantNameLabel: string;
    applicantNamePlaceholder: string;
    destinationLabel: string;
    destinationPlaceholder: string;
    hotelLabel: string;
    hotelPlaceholder: string;
    pickupTimeLabel: string;
    passengersLabel: string;
    passengersHelper: string;
    vehicleLabel: string;
    vehicleSub: string;
    overCapacityTag: string;
    conflictWarning: (pax: number) => string;
    switchVehicle: (name: string) => string;
    summaryCourse: (vehicleName: string) => string;
    customCourse: string;
    overtimeLabel: string;
    base10hLabel: string;
    separateQuote: string;
    contactLabel: string;
    contactPlaceholder: string;
    vehicles: Record<VehicleId, { name: string; capacity: string }>;
    routes: Record<Exclude<VehicleRouteId, 'custom'>, { title: string; sub: string }>;
    mailSummary: {
      header: string;
      service: string;
      applicant: string;
      course: string;
      destination: string;
      hotel: string;
      time: string;
      passengers: string;
      vehicle: string;
      base10h: string;
      overtime: string;
      contact: string;
      leadTimeNote: string;
    };
  };
  luggage: {
    intentAirportTitle: string;
    intentAirportDesc: string;
    intentBusanTitle: string;
    intentBusanDesc: string;
    intentGroupTitle: string;
    intentGroupDesc: string;
    applicantNameLabel: string;
    applicantNamePlaceholder: string;
    hotelLabel: string;
    hotelPlaceholder: string;
    pickupTimeLabel: string;
    routeLabel: string;
    routes: Record<
      LuggageRouteId,
      { title: string; routeText: string; priceText: string; desc: string }
    >;
    quantityLabel: string;
    totalBagsCount: (count: number) => string;
    under20Label: string;
    under20Helper: (priceText: string | null) => string;
    under28Label: string;
    under28Helper: (priceText: string | null) => string;
    over30Label: string;
    over30Helper: (priceText: string | null) => string;
    totalAmountTitle: (routeTitle: string, count: number) => string;
    groupQuoteLabel: string;
    contactLabel: string;
    contactPlaceholder: string;
    mailSummary: {
      header: string;
      service: string;
      applicant: string;
      hotel: string;
      time: string;
      route: string;
      under20: string;
      under28: string;
      over30: string;
      totalBags: string;
      totalPrice: string;
      perUnit: (unit: string, sub: string) => string;
      contact: string;
      leadTimeNote: string;
    };
  };
  lotteworld: {
    adultCardLabel: string;
    childCardLabel: string;
    peopleLabel: string;
    adultLabel: string;
    childLabel: string;
    visitDateLabel: string;
    regularTotalLabel: (count: number) => string;
    discountLabel: string;
    finalTotalLabel: string;
    contactLabel: string;
    contactPlaceholder: string;
    mailSummary: {
      header: string;
      service: string;
      visitDate: string;
      adultRow: string;
      childRow: string;
      discountRow: string;
      finalRow: string;
      contact: string;
      priceNote: string;
      leadTimeNote: string;
    };
  };
  sheets: {
    preparedTitle: string;
    recipientLabel: string;
    subjectLabel: string;
    sendWhatsapp: string;
    sendMail: string;
    copyContent: string;
    copied: string;
    closeAria: string;
    historyTitle: string;
    historySubtitle: string;
    clearAll: string;
    emptyHistoryTitle: string;
    emptyHistoryDesc: string;
    viewDetail: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  ko: {
    languageBarLabel: '언어 선택',
    historyButton: '신청내역',
    heroEyebrow: '스마트폰 간편 예약 · 메일 및 왓츠앱 전송',
    heroTitle: '원하시는 상품을 선택해 주세요',
    selectedProductPrefix: '선택된 상품',
    formSuffix: '신청서',
    afterHoursNotice: '모든 서비스 6시간 이후 서비스 신청은 별도 추가비용이 발생합니다.',
    currencyUnit: '원',
    notEntered: '미입력',
    noneApplicable: '해당 없음',
    unspecified: '미지정',
    unitPerson: '명',
    unitBag: '개',
    categories: {
      airport: {
        label: '공항 서비스',
        shortLabel: '공항',
        subtitle: '인천공항 T1·T2 ↔ 호텔 전용 픽업·샌딩',
        meta: '전용 차량 · 항공편 연동 · 최소 24시간 이전 신청',
        leadTimeNotice: '최소 24시간 이전 신청',
      },
      vehicle: {
        label: '차량 서비스',
        shortLabel: '차량',
        subtitle: '기본 10시간 기준 · 위치·차량·인원별 맞춤 프라이빗 차량',
        meta: '7인승 · 9인승 · 14인승 · 기본 10시간 기준',
        leadTimeNotice: '최소 24시간 이전 신청',
      },
      luggage: {
        label: '케리어 배송 서비스',
        shortLabel: '케리어',
        subtitle: '호텔·공항·부산 간 안전한 수하물 당일 배송',
        meta: '공항배송 · 부산배송 · 최소 24시간 이전 신청',
        leadTimeNotice: '최소 24시간 이전 신청',
      },
      lotteworld: {
        label: '롯데월드 자유이용권 구매',
        shortLabel: '롯데월드',
        subtitle: '성인·아동 종일 자유이용권 특별 할인 예매',
        meta: '성인 45,000원 · 아동 33,000원 · 당일 신청 가능',
        leadTimeNotice: '당일 신청 가능',
      },
    },
    actions: {
      submitLabels: {
        airport: '공항 서비스 신청하기',
        vehicle: '차량 서비스 신청하기',
        luggage: '케리어 배송 신청하기',
        lotteworld: '롯데월드 자유이용권 신청하기',
      },
      whatsappInquiry: '왓츠앱 바로 문의하기',
      helperPrefix: '신청하기는',
      helperMiddle: '메일로, 왓츠앱 문의는 작성 내용과 함께',
      helperSuffix: '로 전달됩니다.',
      completionTitle: '서비스 신청이 완료되었습니다',
      completionDesc:
        '신청 내용이 접수되었으며 아래 왓츠앱 버튼으로 신청 내역을 보내주시면 담당자가 확인 후 왓츠앱으로 최종 확정 메시지를 드립니다.',
      completionStep1: '1. 신청 완료 및 메일 접수 준비 (glt-yk@hotmail.com)',
      completionStep2: '2. 왓츠앱 전송 → 담당자 재확인 후 확정 메시지 수신',
      whatsappConfirmBtn: '왓츠앱으로 신청 재확인 및 확정받기',
      viewSubmittedDetail: '신청 내역 확인 / 복사',
      reopenEmailApp: '메일 앱 다시 열기',
      whatsappConfirmHeader: '[서비스 신청 완료 · 확정 요청]',
      whatsappConfirmFooter:
        '※ 위 내용으로 서비스 신청 완료했습니다. 담당자 확인 후 왓츠앱으로 확정 메시지 부탁드립니다.',
    },
    validation: {
      applicantName: '신청자 이름을 입력해 주세요.',
      flightNumber: '항공편명을 입력해 주세요. (예: KE123)',
      pickupHotel: '픽업 또는 하차 호텔명을 입력해 주세요.',
      hotelName: '호텔명을 입력해 주세요.',
      destination: '목적지를 입력해 주세요.',
      pickupTime: '픽업 날짜와 시간을 선택해 주세요.',
      contact: '연락 가능한 전화번호, 카카오톡 ID 또는 이메일을 입력해 주세요.',
      totalBags: '케리어 수량을 1개 이상 선택해 주세요.',
      lotteTickets: '성인 또는 아동 인원을 1명 이상 선택해 주세요.',
    },
    airport: {
      terminalLabel: '공항선택',
      terminalPrefix: '인천공항',
      applicantNameLabel: '신청자 이름',
      applicantNamePlaceholder: '성함을 입력해 주세요',
      flightLabel: '항공편명',
      flightPlaceholder: '예: KE123 / OZ201',
      hotelLabel: '픽업호텔',
      hotelPlaceholder: '예: 롯데호텔 서울 명동',
      pickupTimeLabel: '픽업시간',
      dateAria: '픽업 날짜',
      timeAria: '픽업 시각',
      nightApplied: '심야 할증 구간 적용 (+20,000원)',
      nightGuideTitle: '심야 할증 안내',
      nightGuideDesc: '22:00~06:00 할증구간 20,000원 추가',
      passengersLabel: '인원',
      passengersHelper: '최대 10명',
      bagsLabel: '가방개수',
      bagsHelper: '기내용·위탁 포함 최대 18개',
      vehicleLabel: '차량선택',
      vehicleSub: '인원 및 수하물 기준',
      overCapacityTag: '· 용량 초과',
      conflictWarning: (pax, bags) =>
        `현재 ${pax}명 · 가방 ${bags}개는 선택한 차량 기준을 초과합니다.`,
      switchVehicle: (name) => `${name} 변경`,
      baseFareLabel: (name) => `기본 요금 (${name})`,
      nightSurchargeLabel: '심야 할증 (22:00~06:00)',
      totalEstimatedLabel: '총 예상 요금',
      contactLabel: '연락처',
      contactPlaceholder: '휴대폰 번호, 카카오톡 ID 또는 이메일',
      vehicles: {
        carnival: { name: '7인승 카니발', capacity: '탑승인원 최대 1~4명 · 가방 최대 6개' },
        staria: { name: '9인승 스타리어', capacity: '탑승인원 최대 1~6명 · 가방 최대 8개' },
        solati: { name: '14인승 솔라티', capacity: '탑승인원 최대 1~10명 · 가방 최대 18개' },
      },
      mailSummary: {
        header: '공항 서비스 예약 신청',
        service: '신청 서비스',
        applicant: '신청자 이름',
        airport: '공항 선택',
        flight: '항공편명',
        hotel: '픽업 호텔',
        time: '픽업 시간',
        passengers: '탑승 인원',
        bags: '가방 개수',
        vehicle: '선택 차량',
        nightSurcharge: '심야 할증 (22:00~06:00)',
        nightAppliedVal: (amt) => `적용 (+${amt} 추가)`,
        totalFare: '총 예상 요금',
        contact: '연락처',
        footerNote: '* 안내: 최소 24시간 이전 신청 / 22:00~06:00 할증구간 20,000원 추가',
      },
    },
    vehicle: {
      rateTableTitle: '차량 서비스 요금표 (기본 10시간 기준)',
      rateTableBadge: '코스 선택 가능',
      rateTableSubtitle:
        '서울 및 주요 근교(수원·포천·춘천·전주·속초/설악산) 맞춤 운행 · 원하시는 코스를 누르면 자동 선택됩니다',
      colCourse: '코스 (10시간)',
      colCarnival: '카니발 7인승',
      colCarnivalPax: '4~5인',
      colStaria: '스타리어 9인승',
      colStariaPax: '5~7인',
      colSolati: '솔라티 14인승',
      colSolatiPax: '8~12인',
      overtimeRow: '추가 시간 (1시간당)',
      includeNotice:
        '포함: 차량 · 유류비 · 기사님 · 통행료 · 주차비 · 기사 중식 · 팁 (19:00 이후 운행 시 기사 석식비 10,000원 추가)',
      pricingNoticeTitle: '이용 및 요금 안내',
      pricingNoticeBody:
        '차량서비스는 기본 10시간 기준이며, 위치, 차량, 인원에 따라 금액이 다릅니다.',
      applicantNameLabel: '신청자 이름',
      applicantNamePlaceholder: '성함을 입력해 주세요',
      destinationLabel: '목적지',
      destinationPlaceholder: '예: 남이섬, 에버랜드, 경복궁',
      hotelLabel: '픽업호텔',
      hotelPlaceholder: '출발하실 호텔명 또는 주소를 입력해 주세요',
      pickupTimeLabel: '픽업시간',
      passengersLabel: '인원',
      passengersHelper: '최대 12명',
      vehicleLabel: '차량선택',
      vehicleSub: '탑승 인원별 선택',
      overCapacityTag: '· 인원 초과',
      conflictWarning: (pax) =>
        `현재 탑승 인원(${pax}명)이 선택한 차량 정원을 초과합니다.`,
      switchVehicle: (name) => `${name} 변경`,
      summaryCourse: (name) => `선택 코스 · ${name}`,
      customCourse: '맞춤 일정',
      overtimeLabel: '추가 시간 (1시간당)',
      base10hLabel: '기본 10시간 요금',
      separateQuote: '별도 견적',
      contactLabel: '연락처',
      contactPlaceholder: '휴대폰 번호, 카카오톡 ID 또는 이메일',
      vehicles: {
        carnival: { name: '7인승 카니발', capacity: '탑승인원 최대 1~4명' },
        staria: { name: '9인승 스타리어', capacity: '탑승인원 최대 1~6명' },
        solati: { name: '14인승 솔라티', capacity: '탑승인원 최대 1~12명' },
      },
      routes: {
        seoul_city: { title: '서울 시티투어', sub: 'SEOUL CITY TOUR' },
        gyeonggi_area: { title: '서울 - 경기도 일대', sub: '수원 · 포천 등' },
        chuncheon_area: { title: '서울 - 춘천 일대', sub: 'SEOUL - CHUNCHEON' },
        jeonju: { title: '서울 - 전주', sub: 'SEOUL - JEONJU' },
        gangwon_seorak: { title: '서울 - 강원도·설악산', sub: '속초 · 설악산 등' },
      },
      mailSummary: {
        header: '차량 서비스 예약 신청',
        service: '신청 서비스',
        applicant: '신청자 이름',
        course: '선택 코스',
        destination: '목적지',
        hotel: '픽업 호텔',
        time: '픽업 시간',
        passengers: '탑승 인원',
        vehicle: '선택 차량',
        base10h: '기본 요금 (10시간)',
        overtime: '추가 시간 (1시간당)',
        contact: '연락처',
        leadTimeNote: '* 안내: 최소 24시간 이전 신청',
      },
    },
    luggage: {
      intentAirportTitle: '공항배송 (호텔-공항)',
      intentAirportDesc:
        '호텔 체크인 후 출국 시간까지 자유로운 여행의 마무리, 바로 공항으로 이동 후 케리어 수령',
      intentBusanTitle: '부산배송 (서울호텔 → 부산호텔)',
      intentBusanDesc: 'KTX 이용 시 자유로운 이용 및 안전한 여행',
      intentGroupTitle: '단체배송',
      intentGroupDesc: '단체배송은 케리어 20개 이상 기준 (별도문의)',
      applicantNameLabel: '신청자 이름',
      applicantNamePlaceholder: '성함을 입력해 주세요',
      hotelLabel: '호텔명',
      hotelPlaceholder: '예: 신라스테이 광화문',
      pickupTimeLabel: '픽업시간',
      routeLabel: '배송 서비스 선택',
      routes: {
        airport_delivery: {
          title: '공항배송',
          routeText: '호텔 - 공항',
          priceText: '20인치 이하 18,000원 · 28인치 이하 25,000원 · 30인치 이상 30,000원',
          desc: '호텔 체크인 후 출국 시간까지 자유로운 여행의 마무리, 바로 공항으로 이동 후 케리어 수령',
        },
        busan_delivery: {
          title: '부산배송',
          routeText: '서울호텔 - 부산호텔',
          priceText: '20인치 이하 25,000원 · 28인치 이하 30,000원 · 30인치 이상 40,000원',
          desc: 'KTX 이용 시 자유로운 이용 및 안전한 여행',
        },
        group_delivery: {
          title: '단체 배송',
          routeText: '케리어 20개 이상',
          priceText: '별도문의',
          desc: '단체배송은 케리어 20개 이상 기준 · 일정에 맞춘 전용 픽업 및 안전 배송',
        },
      },
      quantityLabel: '케리어 수량',
      totalBagsCount: (count) => `총 ${count}개`,
      under20Label: '20인치 이하',
      under20Helper: (price) => (price ? `기내용 소형 · 개당 ${price}` : '기내용 소형 · 별도문의'),
      under28Label: '28인치 이하',
      under28Helper: (price) => (price ? `중·대형 · 개당 ${price}` : '중·대형 · 별도문의'),
      over30Label: '30인치 이상',
      over30Helper: (price) => (price ? `특대형 · 개당 ${price}` : '특대형 · 별도문의'),
      totalAmountTitle: (title, count) => `총 금액 (${title} · ${count}개)`,
      groupQuoteLabel: '별도문의 (맞춤 견적 안내)',
      contactLabel: '연락처',
      contactPlaceholder: '휴대폰 번호, 카카오톡 ID 또는 이메일',
      mailSummary: {
        header: '케리어 배송 서비스 신청',
        service: '신청 서비스',
        applicant: '신청자 이름',
        hotel: '호텔명',
        time: '픽업 시간',
        route: '배송 구분',
        under20: '20인치 이하',
        under28: '28인치 이하',
        over30: '30인치 이상',
        totalBags: '총 케리어 수량',
        totalPrice: '총 금액',
        perUnit: (unit, sub) => `개당 ${unit} · ${sub}`,
        contact: '연락처',
        leadTimeNote: '* 안내: 최소 24시간 이전 신청',
      },
    },
    lotteworld: {
      adultCardLabel: '성인 자유이용권',
      childCardLabel: '아동 자유이용권',
      peopleLabel: '인원수 (성인 · 아동 구분)',
      adultLabel: '성인',
      childLabel: '아동',
      visitDateLabel: '방문 예정일',
      regularTotalLabel: (count) => `정상가 합계 (${count}명)`,
      discountLabel: '할인 혜택',
      finalTotalLabel: '총 결제 예상 금액',
      contactLabel: '연락처',
      contactPlaceholder: '티켓 수령하실 휴대폰 번호, 카카오톡 ID 또는 이메일',
      mailSummary: {
        header: '롯데월드 자유이용권 구매 신청',
        service: '신청 서비스',
        visitDate: '방문 예정일',
        adultRow: '성인 (할인가 45,000원)',
        childRow: '아동 (할인가 33,000원)',
        discountRow: '총 할인 금액',
        finalRow: '최종 결제 예상 금액',
        contact: '연락처',
        priceNote: '단가 안내: 성인 67,000원 -> 45,000원 / 아동 50,000원 -> 33,000원',
        leadTimeNote: '* 안내: 당일 신청 가능',
      },
    },
    sheets: {
      preparedTitle: '신청 내역이 준비되었습니다',
      recipientLabel: '수신',
      subjectLabel: '제목',
      sendWhatsapp: '왓츠앱으로 신청 내역 전송 (+82 10-2598-6084)',
      sendMail: '메일 앱으로 보내기',
      copyContent: '신청 내용 복사',
      copied: '복사 완료',
      closeAria: '닫기',
      historyTitle: '최근 신청 내역',
      historySubtitle: '이 기기에 저장된 예약 요청 목록입니다',
      clearAll: '비우기',
      emptyHistoryTitle: '아직 신청한 내역이 없습니다',
      emptyHistoryDesc: '원하시는 서비스를 선택해 예약 신청서를 작성해 보세요.',
      viewDetail: '상세보기',
    },
  },

  en: {
    languageBarLabel: 'Language',
    historyButton: 'History',
    heroEyebrow: 'Mobile Concierge · Email & WhatsApp Booking',
    heroTitle: 'Select a service to book',
    selectedProductPrefix: 'Selected Service',
    formSuffix: 'Form',
    afterHoursNotice:
      'Bookings made within 6 hours or after hours are subject to an additional surcharge.',
    currencyUnit: 'KRW',
    notEntered: 'Not entered',
    noneApplicable: 'None',
    unspecified: 'Unspecified',
    unitPerson: 'pax',
    unitBag: 'bags',
    categories: {
      airport: {
        label: 'Airport Service',
        shortLabel: 'Airport',
        subtitle: 'Private pickup & drop-off between Incheon Airport T1/T2 and your hotel',
        meta: 'Private Van · Flight Tracking · Book at least 24h in advance',
        leadTimeNotice: 'Book 24h+ in advance',
      },
      vehicle: {
        label: 'Vehicle Service',
        shortLabel: 'Vehicle',
        subtitle: '10-hour base private charter tailored by destination, vehicle & group size',
        meta: '7-Seat · 9-Seat · 14-Seat · 10-Hour Base',
        leadTimeNotice: 'Book 24h+ in advance',
      },
      luggage: {
        label: 'Luggage Delivery',
        shortLabel: 'Luggage',
        subtitle: 'Safe same-day suitcase delivery between hotels, airport & Busan',
        meta: 'Airport · Busan KTX · Book at least 24h in advance',
        leadTimeNotice: 'Book 24h+ in advance',
      },
      lotteworld: {
        label: 'Lotte World Pass',
        shortLabel: 'Lotte World',
        subtitle: 'Discounted full-day All-Pass tickets for adults & children',
        meta: 'Adult ₩45,000 · Child ₩33,000 · Same-day booking',
        leadTimeNotice: 'Same-day available',
      },
    },
    actions: {
      submitLabels: {
        airport: 'Submit Airport Booking',
        vehicle: 'Submit Vehicle Booking',
        luggage: 'Submit Luggage Delivery',
        lotteworld: 'Submit Ticket Order',
      },
      whatsappInquiry: 'Inquire via WhatsApp',
      helperPrefix: 'Submit sends details to',
      helperMiddle: 'and WhatsApp sends your filled form to',
      helperSuffix: '.',
      completionTitle: 'Service Request Completed',
      completionDesc:
        'Your booking request has been submitted. Tap the WhatsApp button below so our manager can re-verify your details and send your final confirmation via WhatsApp.',
      completionStep1: '1. Request submitted & email prepared (glt-yk@hotmail.com)',
      completionStep2: '2. Send via WhatsApp → Receive manager confirmation message',
      whatsappConfirmBtn: 'Verify & Confirm via WhatsApp',
      viewSubmittedDetail: 'View / Copy Details',
      reopenEmailApp: 'Open Email App',
      whatsappConfirmHeader: '[Booking Submitted · Confirmation Request]',
      whatsappConfirmFooter:
        '* I have submitted this booking request. Please re-verify and send confirmation via WhatsApp.',
    },
    validation: {
      applicantName: 'Please enter the applicant name.',
      flightNumber: 'Please enter your flight number (e.g. KE123).',
      pickupHotel: 'Please enter the pickup or drop-off hotel.',
      hotelName: 'Please enter your hotel name.',
      destination: 'Please enter your destination.',
      pickupTime: 'Please select pickup date and time.',
      contact: 'Please enter your phone number, Messenger ID, or email.',
      totalBags: 'Please select at least 1 suitcase.',
      lotteTickets: 'Please select at least 1 adult or child ticket.',
    },
    airport: {
      terminalLabel: 'Airport Terminal',
      terminalPrefix: 'Incheon',
      applicantNameLabel: 'Applicant Name',
      applicantNamePlaceholder: 'Enter full name',
      flightLabel: 'Flight Number',
      flightPlaceholder: 'e.g. KE123 / OZ201',
      hotelLabel: 'Pickup Hotel',
      hotelPlaceholder: 'e.g. Lotte Hotel Seoul Myeongdong',
      pickupTimeLabel: 'Pickup Date & Time',
      dateAria: 'Pickup date',
      timeAria: 'Pickup time',
      nightApplied: 'Night surcharge applied (+₩20,000)',
      nightGuideTitle: 'Night Surcharge Info',
      nightGuideDesc: '22:00~06:00 late-night surcharge +₩20,000',
      passengersLabel: 'Passengers',
      passengersHelper: 'Max 10 pax',
      bagsLabel: 'Suitcases',
      bagsHelper: 'Carry-on & checked max 18',
      vehicleLabel: 'Select Vehicle',
      vehicleSub: 'By passengers & luggage',
      overCapacityTag: '· Over capacity',
      conflictWarning: (pax, bags) =>
        `${pax} pax & ${bags} bags exceed the selected vehicle limit.`,
      switchVehicle: (name) => `Switch to ${name}`,
      baseFareLabel: (name) => `Base Fare (${name})`,
      nightSurchargeLabel: 'Night Surcharge (22:00~06:00)',
      totalEstimatedLabel: 'Estimated Total',
      contactLabel: 'Contact Info',
      contactPlaceholder: 'Phone, WhatsApp, KakaoTalk ID or Email',
      vehicles: {
        carnival: { name: '7-Seat Carnival', capacity: 'Max 1~4 pax · Max 6 bags' },
        staria: { name: '9-Seat Staria', capacity: 'Max 1~6 pax · Max 8 bags' },
        solati: { name: '14-Seat Solati', capacity: 'Max 1~10 pax · Max 18 bags' },
      },
      mailSummary: {
        header: 'Airport Transfer Booking',
        service: 'Service',
        applicant: 'Applicant Name',
        airport: 'Terminal',
        flight: 'Flight Number',
        hotel: 'Pickup Hotel',
        time: 'Pickup Time',
        passengers: 'Passengers',
        bags: 'Suitcases',
        vehicle: 'Vehicle',
        nightSurcharge: 'Night Surcharge (22:00~06:00)',
        nightAppliedVal: (amt) => `Applied (+${amt})`,
        totalFare: 'Estimated Total',
        contact: 'Contact',
        footerNote: '* Notice: Book 24h+ in advance / 22:00~06:00 night surcharge +₩20,000',
      },
    },
    vehicle: {
      rateTableTitle: 'Private Vehicle Rate Chart (10-Hour Base)',
      rateTableBadge: 'Tap to select',
      rateTableSubtitle:
        'Flexible Seoul & nearby destinations (Suwon, Pocheon, Chuncheon, Jeonju, Sokcho/Seorak) · Tap any route to auto-fill',
      colCourse: 'Itinerary (10h)',
      colCarnival: 'Carnival 7-Seat',
      colCarnivalPax: '4-5 PAX',
      colStaria: 'Staria 9-Seat',
      colStariaPax: '5-7 PAX',
      colSolati: 'Solati 14-Seat',
      colSolatiPax: '8-12 PAX',
      overtimeRow: 'Overtime (1 Hour)',
      includeNotice:
        'Includes: Vehicle · Fuel · Driver · Tolls · Parking · Driver Lunch · Tip (After 19:00 driver dinner +₩10,000)',
      pricingNoticeTitle: 'Pricing Policy',
      pricingNoticeBody:
        '10-hour base charter; final rates vary by destination, vehicle type, and passenger count.',
      applicantNameLabel: 'Applicant Name',
      applicantNamePlaceholder: 'Enter full name',
      destinationLabel: 'Destination',
      destinationPlaceholder: 'e.g. Nami Island, Everland, Gyeongbokgung',
      hotelLabel: 'Pickup Hotel',
      hotelPlaceholder: 'Enter departure hotel name or address',
      pickupTimeLabel: 'Pickup Date & Time',
      passengersLabel: 'Passengers',
      passengersHelper: 'Max 12 pax',
      vehicleLabel: 'Select Vehicle',
      vehicleSub: 'By group size',
      overCapacityTag: '· Over limit',
      conflictWarning: (pax) =>
        `${pax} passengers exceed the selected vehicle capacity.`,
      switchVehicle: (name) => `Switch to ${name}`,
      summaryCourse: (name) => `Selected Route · ${name}`,
      customCourse: 'Custom Itinerary',
      overtimeLabel: 'Overtime (Per Hour)',
      base10hLabel: '10-Hour Base Fare',
      separateQuote: 'Custom Quote',
      contactLabel: 'Contact Info',
      contactPlaceholder: 'Phone, WhatsApp, KakaoTalk ID or Email',
      vehicles: {
        carnival: { name: '7-Seat Carnival', capacity: 'Max 1~4 pax' },
        staria: { name: '9-Seat Staria', capacity: 'Max 1~6 pax' },
        solati: { name: '14-Seat Solati', capacity: 'Max 1~12 pax' },
      },
      routes: {
        seoul_city: { title: 'Seoul City Tour', sub: '10-Hour Seoul' },
        gyeonggi_area: { title: 'Seoul - Gyeonggi Area', sub: 'Suwon, Pocheon, etc.' },
        chuncheon_area: { title: 'Seoul - Chuncheon Area', sub: 'Nami Island, etc.' },
        jeonju: { title: 'Seoul - Jeonju', sub: 'Hanok Village, etc.' },
        gangwon_seorak: { title: 'Seoul - Gangwon / Mt. Seorak', sub: 'Sokcho, Seorak' },
      },
      mailSummary: {
        header: 'Private Vehicle Charter Booking',
        service: 'Service',
        applicant: 'Applicant Name',
        course: 'Selected Route',
        destination: 'Destination',
        hotel: 'Pickup Hotel',
        time: 'Pickup Time',
        passengers: 'Passengers',
        vehicle: 'Vehicle',
        base10h: '10-Hour Base Fare',
        overtime: 'Overtime (1h)',
        contact: 'Contact',
        leadTimeNote: '* Notice: Book at least 24h in advance',
      },
    },
    luggage: {
      intentAirportTitle: 'Airport Delivery (Hotel → Airport)',
      intentAirportDesc:
        'Enjoy a hands-free final day after check-out and pick up your suitcases right at the airport',
      intentBusanTitle: 'Busan Delivery (Seoul Hotel → Busan Hotel)',
      intentBusanDesc: 'Travel light and safely when taking the KTX to Busan',
      intentGroupTitle: 'Group Delivery',
      intentGroupDesc: 'For 20+ suitcases (custom quote upon inquiry)',
      applicantNameLabel: 'Applicant Name',
      applicantNamePlaceholder: 'Enter full name',
      hotelLabel: 'Hotel Name',
      hotelPlaceholder: 'e.g. Shilla Stay Gwanghwamun',
      pickupTimeLabel: 'Pickup Date & Time',
      routeLabel: 'Delivery Route',
      routes: {
        airport_delivery: {
          title: 'Airport Delivery',
          routeText: 'Hotel - Airport',
          priceText: '≤20" ₩18,000 · ≤28" ₩25,000 · ≥30" ₩30,000',
          desc: 'Hands-free travel after check-out until departure; collect your luggage at the airport',
        },
        busan_delivery: {
          title: 'Busan Delivery',
          routeText: 'Seoul Hotel - Busan Hotel',
          priceText: '≤20" ₩25,000 · ≤28" ₩30,000 · ≥30" ₩40,000',
          desc: 'Stress-free & safe KTX travel without heavy luggage',
        },
        group_delivery: {
          title: 'Group Delivery',
          routeText: '20+ Suitcases',
          priceText: 'Custom Quote',
          desc: 'Dedicated pickup and bulk delivery for groups with 20+ suitcases',
        },
      },
      quantityLabel: 'Luggage Quantity',
      totalBagsCount: (count) => `Total ${count} bags`,
      under20Label: '20" or smaller',
      under20Helper: (price) => (price ? `Cabin size · ${price}/bag` : 'Cabin size · Custom quote'),
      under28Label: '28" or smaller',
      under28Helper: (price) => (price ? `Medium/Large · ${price}/bag` : 'Medium/Large · Custom quote'),
      over30Label: '30" or larger',
      over30Helper: (price) => (price ? `Oversized · ${price}/bag` : 'Oversized · Custom quote'),
      totalAmountTitle: (title, count) => `Total (${title} · ${count} bags)`,
      groupQuoteLabel: 'Custom Quote (Upon Inquiry)',
      contactLabel: 'Contact Info',
      contactPlaceholder: 'Phone, WhatsApp, KakaoTalk ID or Email',
      mailSummary: {
        header: 'Luggage Delivery Booking',
        service: 'Service',
        applicant: 'Applicant Name',
        hotel: 'Hotel Name',
        time: 'Pickup Time',
        route: 'Delivery Route',
        under20: '20" or smaller',
        under28: '28" or smaller',
        over30: '30" or larger',
        totalBags: 'Total Suitcases',
        totalPrice: 'Total Amount',
        perUnit: (unit, sub) => `${unit}/bag · ${sub}`,
        contact: 'Contact',
        leadTimeNote: '* Notice: Book at least 24h in advance',
      },
    },
    lotteworld: {
      adultCardLabel: 'Adult All-Day Pass',
      childCardLabel: 'Child All-Day Pass',
      peopleLabel: 'Tickets (Adult & Child)',
      adultLabel: 'Adult',
      childLabel: 'Child',
      visitDateLabel: 'Visit Date',
      regularTotalLabel: (count) => `Regular Total (${count} pax)`,
      discountLabel: 'Total Savings',
      finalTotalLabel: 'Estimated Final Total',
      contactLabel: 'Contact Info',
      contactPlaceholder: 'Phone, WhatsApp, KakaoTalk ID or Email for e-tickets',
      mailSummary: {
        header: 'Lotte World All-Pass Ticket Order',
        service: 'Service',
        visitDate: 'Visit Date',
        adultRow: 'Adult (₩45,000)',
        childRow: 'Child (₩33,000)',
        discountRow: 'Total Discount',
        finalRow: 'Final Estimated Total',
        contact: 'Contact',
        priceNote: 'Rate: Adult ₩67,000 -> ₩45,000 / Child ₩50,000 -> ₩33,000',
        leadTimeNote: '* Notice: Same-day booking available',
      },
    },
    sheets: {
      preparedTitle: 'Your booking summary is ready',
      recipientLabel: 'To',
      subjectLabel: 'Subject',
      sendWhatsapp: 'Send via WhatsApp (+82 10-2598-6084)',
      sendMail: 'Open Email App',
      copyContent: 'Copy Details',
      copied: 'Copied',
      closeAria: 'Close',
      historyTitle: 'Recent Bookings',
      historySubtitle: 'Saved on this device',
      clearAll: 'Clear',
      emptyHistoryTitle: 'No bookings yet',
      emptyHistoryDesc: 'Select a service to submit your reservation request.',
      viewDetail: 'View',
    },
  },

  ja: {
    languageBarLabel: '言語選択',
    historyButton: '予約履歴',
    heroEyebrow: 'スマホ専用予約 · メール・WhatsApp送信対応',
    heroTitle: 'ご希望の商品をお選びください',
    selectedProductPrefix: '選択中の商品',
    formSuffix: '申込フォーム',
    afterHoursNotice:
      '全サービス、6時間以降のお申し込みには別途追加料金が発生いたします。',
    currencyUnit: 'ウォン',
    notEntered: '未入力',
    noneApplicable: '該当なし',
    unspecified: '未指定',
    unitPerson: '名',
    unitBag: '個',
    categories: {
      airport: {
        label: '空港送迎サービス',
        shortLabel: '空港',
        subtitle: '仁川空港 T1・T2 ↔ ホテル専用送迎',
        meta: '専用車両 · 便名連動 · 最低24時間前まで予約',
        leadTimeNotice: '最低24時間前まで予約',
      },
      vehicle: {
        label: 'チャーター車サービス',
        shortLabel: '車両',
        subtitle: '基本10時間基準 · 目的地・車種・人数別の専用車',
        meta: '7人乗り · 9人乗り · 14人乗り · 基本10時間',
        leadTimeNotice: '最低24時間前まで予約',
      },
      luggage: {
        label: 'スーツケース配送',
        shortLabel: '配送',
        subtitle: 'ホテル・空港・釜山間の安全な当日手荷物配送',
        meta: '空港配送 · 釜山配送 · 最低24時間前まで予約',
        leadTimeNotice: '最低24時間前まで予約',
      },
      lotteworld: {
        label: 'ロッテワールドパス',
        shortLabel: 'ロッテ',
        subtitle: '大人・子ども1日フリーパス特別割引購入',
        meta: '大人 45,000ウォン · 子ども 33,000ウォン · 当日予約可',
        leadTimeNotice: '当日予約可能',
      },
    },
    actions: {
      submitLabels: {
        airport: '空港送迎を申し込む',
        vehicle: 'チャーター車を申し込む',
        luggage: 'スーツケース配送を申し込む',
        lotteworld: 'ロッテワールド券を申し込む',
      },
      whatsappInquiry: 'WhatsAppで今すぐ問い合わせ',
      helperPrefix: '申し込みは',
      helperMiddle: 'へメール送信、WhatsAppは入力内容と共に',
      helperSuffix: 'へ送信されます。',
      completionTitle: 'サービスのお申し込みが完了しました',
      completionDesc:
        'お申し込みが受け付けられました。下のWhatsAppボタンから申込内容を送信いただくと、担当者が再確認のうえWhatsAppで最終確定メッセージをお送りします。',
      completionStep1: '1. 申込完了・メール送信準備完了 (glt-yk@hotmail.com)',
      completionStep2: '2. WhatsApp送信 → 担当者による再確認後、確定メッセージ受信',
      whatsappConfirmBtn: 'WhatsAppで再確認・確定を受ける',
      viewSubmittedDetail: '申込内容の確認・コピー',
      reopenEmailApp: 'メールアプリを開く',
      whatsappConfirmHeader: '[申込完了 · 確定リクエスト]',
      whatsappConfirmFooter:
        '※ 上記の内容で申し込みを完了しました。担当者様にてご確認後、WhatsAppで確定メッセージをお願いいたします。',
    },
    validation: {
      applicantName: 'お名前をご入力ください。',
      flightNumber: '便名をご入力ください。（例: KE123）',
      pickupHotel: 'お迎え・お送り先のホテル名をご入力ください。',
      hotelName: 'ホテル名をご入力ください。',
      destination: '目的地をご入力ください。',
      pickupTime: 'お迎え日時を選択してください。',
      contact: 'ご連絡可能な電話番号、LINE/カカオID、またはメールをご入力ください。',
      totalBags: 'スーツケースを1個以上選択してください。',
      lotteTickets: '大人または子どもを1名以上選択してください。',
    },
    airport: {
      terminalLabel: '空港ターミナル選択',
      terminalPrefix: '仁川空港',
      applicantNameLabel: 'お名前',
      applicantNamePlaceholder: 'お名前をご入力ください',
      flightLabel: '便名',
      flightPlaceholder: '例: KE123 / OZ201',
      hotelLabel: 'ピックアップホテル',
      hotelPlaceholder: '例: ロッテホテルソウル明洞',
      pickupTimeLabel: 'ピックアップ日時',
      dateAria: 'お迎え日',
      timeAria: 'お迎え時刻',
      nightApplied: '深夜割増区間適用 (+20,000ウォン)',
      nightGuideTitle: '深夜割増のご案内',
      nightGuideDesc: '22:00~06:00 割増区間 20,000ウォン追加',
      passengersLabel: '人数',
      passengersHelper: '最大10名',
      bagsLabel: '荷物数',
      bagsHelper: '機内持込・受託含め最大18個',
      vehicleLabel: '車両選択',
      vehicleSub: '人数・荷物基準',
      overCapacityTag: '· 定員超過',
      conflictWarning: (pax, bags) =>
        `現在 ${pax}名 · 荷物 ${bags}個は選択車両の基準を超えています。`,
      switchVehicle: (name) => `${name}に変更`,
      baseFareLabel: (name) => `基本料金 (${name})`,
      nightSurchargeLabel: '深夜割増 (22:00~06:00)',
      totalEstimatedLabel: '合計予想料金',
      contactLabel: '連絡先',
      contactPlaceholder: '携帯番号、LINE/カカオID、またはメール',
      vehicles: {
        carnival: { name: '7人乗り カーニバル', capacity: '最大1~4名 · 荷物最大6個' },
        staria: { name: '9人乗り スターリア', capacity: '最大1~6名 · 荷物最大8個' },
        solati: { name: '14人乗り ソラティ', capacity: '最大1~10名 · 荷物最大18個' },
      },
      mailSummary: {
        header: '空港送迎サービス申込',
        service: '申込サービス',
        applicant: 'お名前',
        airport: '空港選択',
        flight: '便名',
        hotel: 'ピックアップホテル',
        time: 'ピックアップ日時',
        passengers: '乗車人数',
        bags: '荷物数',
        vehicle: '選択車両',
        nightSurcharge: '深夜割増 (22:00~06:00)',
        nightAppliedVal: (amt) => `適用 (+${amt} 追加)`,
        totalFare: '合計予想料金',
        contact: '連絡先',
        footerNote: '* 案内: 最低24時間前まで予約 / 22:00~06:00 割増区間 20,000ウォン追加',
      },
    },
    vehicle: {
      rateTableTitle: 'チャーター車料金表 (基本10時間基準)',
      rateTableBadge: 'コース選択可',
      rateTableSubtitle:
        'ソウル及び主要近郊(水原・抱川・春川・全州・束草/雪岳山)対応 · コースをタップすると自動入力されます',
      colCourse: 'コース (10時間)',
      colCarnival: 'カーニバル 7人',
      colCarnivalPax: '4~5名',
      colStaria: 'スターリア 9人',
      colStariaPax: '5~7名',
      colSolati: 'ソラティ 14人',
      colSolatiPax: '8~12名',
      overtimeRow: '延長料金 (1時間)',
      includeNotice:
        '含む: 車両・燃料代・運転手・高速代・駐車代・運転手昼食・チップ (19:00以降は運転手夕食代 10,000ウォン追加)',
      pricingNoticeTitle: 'ご利用・料金案内',
      pricingNoticeBody:
        'チャーター車は基本10時間基準で、場所・車種・人数により料金が異なります。',
      applicantNameLabel: 'お名前',
      applicantNamePlaceholder: 'お名前をご入力ください',
      destinationLabel: '目的地',
      destinationPlaceholder: '例: 南怡島、エバーランド、景福宮',
      hotelLabel: 'ピックアップホテル',
      hotelPlaceholder: '出発ホテル名または住所をご入力ください',
      pickupTimeLabel: 'ピックアップ日時',
      passengersLabel: '人数',
      passengersHelper: '最大12名',
      vehicleLabel: '車両選択',
      vehicleSub: '乗車人数別',
      overCapacityTag: '· 定員超過',
      conflictWarning: (pax) =>
        `現在の乗車人数(${pax}名)が選択車両の定員を超えています。`,
      switchVehicle: (name) => `${name}に変更`,
      summaryCourse: (name) => `選択コース · ${name}`,
      customCourse: 'カスタム日程',
      overtimeLabel: '延長料金 (1時間あたり)',
      base10hLabel: '基本10時間料金',
      separateQuote: '別途お見積り',
      contactLabel: '連絡先',
      contactPlaceholder: '携帯番号、LINE/カカオID、またはメール',
      vehicles: {
        carnival: { name: '7人乗り カーニバル', capacity: '最大1~4名' },
        staria: { name: '9人乗り スターリア', capacity: '最大1~6名' },
        solati: { name: '14人乗り ソラティ', capacity: '最大1~12名' },
      },
      routes: {
        seoul_city: { title: 'ソウル市内観光', sub: 'SEOUL CITY TOUR' },
        gyeonggi_area: { title: 'ソウル - 京畿道エリア', sub: '水原・抱川など' },
        chuncheon_area: { title: 'ソウル - 春川エリア', sub: '南怡島など' },
        jeonju: { title: 'ソウル - 全州', sub: '韓屋村など' },
        gangwon_seorak: { title: 'ソウル - 江原道・雪岳山', sub: '束草・雪岳山' },
      },
      mailSummary: {
        header: 'チャーター車サービス申込',
        service: '申込サービス',
        applicant: 'お名前',
        course: '選択コース',
        destination: '目的地',
        hotel: 'ピックアップホテル',
        time: 'ピックアップ日時',
        passengers: '乗車人数',
        vehicle: '選択車両',
        base10h: '基本料金 (10時間)',
        overtime: '延長料金 (1時間あたり)',
        contact: '連絡先',
        leadTimeNote: '* 案内: 最低24時間前まで予約',
      },
    },
    luggage: {
      intentAirportTitle: '空港配送 (ホテル → 空港)',
      intentAirportDesc:
        'チェックアウト後、出国時間まで手ぶらで自由に観光し、空港でそのままスーツケースを受け取れます',
      intentBusanTitle: '釜山配送 (ソウルホテル → 釜山ホテル)',
      intentBusanDesc: 'KTX利用時も手ぶらで自由かつ安全なご旅行が可能',
      intentGroupTitle: '団体配送',
      intentGroupDesc: '団体配送はスーツケース20個以上基準（別途お問い合わせ）',
      applicantNameLabel: 'お名前',
      applicantNamePlaceholder: 'お名前をご入力ください',
      hotelLabel: 'ホテル名',
      hotelPlaceholder: '例: 新羅ステイ光化門',
      pickupTimeLabel: 'ピックアップ日時',
      routeLabel: '配送ルート選択',
      routes: {
        airport_delivery: {
          title: '空港配送',
          routeText: 'ホテル - 空港',
          priceText: '20インチ以下 18,000ウォン · 28インチ以下 25,000ウォン · 30インチ以上 30,000ウォン',
          desc: 'チェックアウト後、出国時間まで手ぶらで自由に観光し、空港でそのままお受け取り',
        },
        busan_delivery: {
          title: '釜山配送',
          routeText: 'ソウルホテル - 釜山ホテル',
          priceText: '20インチ以下 25,000ウォン · 28インチ以下 30,000ウォン · 30インチ以上 40,000ウォン',
          desc: 'KTX利用時も手ぶらで自由かつ安全な旅行',
        },
        group_delivery: {
          title: '団体配送',
          routeText: 'スーツケース20個以上',
          priceText: '別途お見積り',
          desc: 'スーツケース20個以上基準 · スケジュールに合わせた専用配送',
        },
      },
      quantityLabel: 'スーツケース数量',
      totalBagsCount: (count) => `合計 ${count}個`,
      under20Label: '20インチ以下',
      under20Helper: (price) => (price ? `機内持込サイズ · 1個 ${price}` : '機内持込サイズ · 別途見積'),
      under28Label: '28インチ以下',
      under28Helper: (price) => (price ? `中・大型 · 1個 ${price}` : '中・大型 · 別途見積'),
      over30Label: '30インチ以上',
      over30Helper: (price) => (price ? `特大サイズ · 1個 ${price}` : '特大サイズ · 別途見積'),
      totalAmountTitle: (title, count) => `合計金額 (${title} · ${count}個)`,
      groupQuoteLabel: '別途お見積り (個別案内)',
      contactLabel: '連絡先',
      contactPlaceholder: '携帯番号、LINE/カカオID、またはメール',
      mailSummary: {
        header: 'スーツケース配送申込',
        service: '申込サービス',
        applicant: 'お名前',
        hotel: 'ホテル名',
        time: 'ピックアップ日時',
        route: '配送区分',
        under20: '20インチ以下',
        under28: '28インチ以下',
        over30: '30インチ以上',
        totalBags: '合計数量',
        totalPrice: '合計金額',
        perUnit: (unit, sub) => `1個 ${unit} · ${sub}`,
        contact: '連絡先',
        leadTimeNote: '* 案内: 最低24時間前まで予約',
      },
    },
    lotteworld: {
      adultCardLabel: '大人 フリーパス',
      childCardLabel: '子ども フリーパス',
      peopleLabel: '人数 (大人 · 子ども区分)',
      adultLabel: '大人',
      childLabel: '子ども',
      visitDateLabel: '訪問予定日',
      regularTotalLabel: (count) => `通常価格合計 (${count}名)`,
      discountLabel: '割引額',
      finalTotalLabel: 'お支払い予定合計',
      contactLabel: '連絡先',
      contactPlaceholder: 'チケット受取用の携帯番号、LINE/カカオID、またはメール',
      mailSummary: {
        header: 'ロッテワールド フリーパス購入申込',
        service: '申込サービス',
        visitDate: '訪問予定日',
        adultRow: '大人 (割引価格 45,000ウォン)',
        childRow: '子ども (割引価格 33,000ウォン)',
        discountRow: '合計割引額',
        finalRow: 'お支払い予定合計',
        contact: '連絡先',
        priceNote: '単価: 大人 67,000 -> 45,000ウォン / 子ども 50,000 -> 33,000ウォン',
        leadTimeNote: '* 案内: 当日予約可能',
      },
    },
    sheets: {
      preparedTitle: '申込内容が準備されました',
      recipientLabel: '宛先',
      subjectLabel: '件名',
      sendWhatsapp: 'WhatsAppで申込内容を送信 (+82 10-2598-6084)',
      sendMail: 'メールアプリで送信',
      copyContent: '申込内容をコピー',
      copied: 'コピー完了',
      closeAria: '閉じる',
      historyTitle: '最近の予約履歴',
      historySubtitle: 'この端末に保存された履歴です',
      clearAll: 'すべて削除',
      emptyHistoryTitle: '予約履歴がありません',
      emptyHistoryDesc: 'ご希望のサービスを選んで申込書を作成してください。',
      viewDetail: '詳細を見る',
    },
  },

  ch: {
    languageBarLabel: '语言选择',
    historyButton: '预订记录',
    heroEyebrow: '手机专属预订 · 支持邮件与 WhatsApp 发送',
    heroTitle: '请选择您需要的服务项目',
    selectedProductPrefix: '已选服务',
    formSuffix: '申请表',
    afterHoursNotice: '所有服务于6小时之后申请将产生额外附加费用。',
    currencyUnit: '韩元',
    notEntered: '未填写',
    noneApplicable: '无',
    unspecified: '未指定',
    unitPerson: '人',
    unitBag: '件',
    categories: {
      airport: {
        label: '机场接送服务',
        shortLabel: '机场',
        subtitle: '仁川机场 T1/T2 ↔ 酒店专车接送机',
        meta: '专车服务 · 航班联动 · 至少提前24小时预订',
        leadTimeNotice: '至少提前24小时预订',
      },
      vehicle: {
        label: '包车服务',
        shortLabel: '包车',
        subtitle: '基础10小时 · 按地区、车型与人数定制专车',
        meta: '7座 · 9座 · 14座 · 基础10小时',
        leadTimeNotice: '至少提前24小时预订',
      },
      luggage: {
        label: '行李配送服务',
        shortLabel: '行李',
        subtitle: '酒店、机场与釜山之间安全当日行李托运',
        meta: '机场配送 · 釜山配送 · 至少提前24小时预订',
        leadTimeNotice: '至少提前24小时预订',
      },
      lotteworld: {
        label: '乐天世界通票购买',
        shortLabel: '乐天世界',
        subtitle: '成人与儿童全日通票特惠预订',
        meta: '成人 45,000韩元 · 儿童 33,000韩元 · 可当日预订',
        leadTimeNotice: '可当日预订',
      },
    },
    actions: {
      submitLabels: {
        airport: '提交机场接送申请',
        vehicle: '提交包车服务申请',
        luggage: '提交行李配送申请',
        lotteworld: '提交乐天世界购票申请',
      },
      whatsappInquiry: '通过 WhatsApp 立即咨询',
      helperPrefix: '点击申请将发送至邮箱',
      helperMiddle: '，点击 WhatsApp 咨询将连同填写内容发送至',
      helperSuffix: '。',
      completionTitle: '服务申请已完成',
      completionDesc:
        '您的服务申请已提交。请点击下方 WhatsApp 按钮将申请内容发送给负责人，负责人再次核对后将通过 WhatsApp 向您发送最终确认消息。',
      completionStep1: '1. 申请完成并准备发送邮件 (glt-yk@hotmail.com)',
      completionStep2: '2. 发送至 WhatsApp → 负责人核对后发送确认消息',
      whatsappConfirmBtn: '通过 WhatsApp 核对并获取确认',
      viewSubmittedDetail: '查看 / 复制申请内容',
      reopenEmailApp: '打开邮件应用',
      whatsappConfirmHeader: '[服务申请完成 · 请求确认]',
      whatsappConfirmFooter:
        '※ 已按以上内容提交服务申请，请负责人核对后通过 WhatsApp 回复最终确认消息。',
    },
    validation: {
      applicantName: '请输入申请人姓名。',
      flightNumber: '请输入航班号。（例：KE123）',
      pickupHotel: '请输入接送酒店名称。',
      hotelName: '请输入酒店名称。',
      destination: '请输入目的地。',
      pickupTime: '请选择接送日期和时间。',
      contact: '请输入联系电话、微信/KakaoTalk ID 或电子邮箱。',
      totalBags: '请至少选择 1 件行李。',
      lotteTickets: '请至少选择 1 位成人或儿童。',
    },
    airport: {
      terminalLabel: '选择航站楼',
      terminalPrefix: '仁川机场',
      applicantNameLabel: '申请人姓名',
      applicantNamePlaceholder: '请输入您的姓名',
      flightLabel: '航班号',
      flightPlaceholder: '例：KE123 / OZ201',
      hotelLabel: '接送酒店',
      hotelPlaceholder: '例：首尔明洞乐天酒店',
      pickupTimeLabel: '接送日期与时间',
      dateAria: '接送日期',
      timeAria: '接送时间',
      nightApplied: '适用夜间附加费 (+20,000韩元)',
      nightGuideTitle: '夜间附加费说明',
      nightGuideDesc: '22:00~06:00 夜间时段加收 20,000韩元',
      passengersLabel: '乘车人数',
      passengersHelper: '最多10人',
      bagsLabel: '行李数量',
      bagsHelper: '含随身及托运行李最多18件',
      vehicleLabel: '选择车型',
      vehicleSub: '按人数与行李数量选择',
      overCapacityTag: '· 超出容量',
      conflictWarning: (pax, bags) =>
        `当前 ${pax}人 · ${bags}件行李已超出所选车型容量限制。`,
      switchVehicle: (name) => `更换为 ${name}`,
      baseFareLabel: (name) => `基础费用 (${name})`,
      nightSurchargeLabel: '夜间附加费 (22:00~06:00)',
      totalEstimatedLabel: '预计总费用',
      contactLabel: '联系方式',
      contactPlaceholder: '手机号、微信/KakaoTalk ID 或邮箱',
      vehicles: {
        carnival: { name: '7座 嘉华 Carnival', capacity: '最多 1~4人 · 行李最多6件' },
        staria: { name: '9座 Staria', capacity: '最多 1~6人 · 行李最多8件' },
        solati: { name: '14座 Solati', capacity: '最多 1~10人 · 行李最多18件' },
      },
      mailSummary: {
        header: '机场接送服务申请',
        service: '申请服务',
        applicant: '申请人姓名',
        airport: '选择机场',
        flight: '航班号',
        hotel: '接送酒店',
        time: '接送时间',
        passengers: '乘车人数',
        bags: '行李数量',
        vehicle: '选择车型',
        nightSurcharge: '夜间附加费 (22:00~06:00)',
        nightAppliedVal: (amt) => `适用 (+${amt})`,
        totalFare: '预计总费用',
        contact: '联系方式',
        footerNote: '* 提示：至少提前24小时预订 / 22:00~06:00 夜间加收 20,000韩元',
      },
    },
    vehicle: {
      rateTableTitle: '包车服务价格表 (基础10小时)',
      rateTableBadge: '点击选择路线',
      rateTableSubtitle:
        '首尔及周边热门景点（水原、抱川、春川、全州、束草/雪岳山）定制包车 · 点击路线即可自动填入',
      colCourse: '路线 (10小时)',
      colCarnival: '嘉华 7座',
      colCarnivalPax: '4~5人',
      colStaria: 'Staria 9座',
      colStariaPax: '5~7人',
      colSolati: 'Solati 14座',
      colSolatiPax: '8~12人',
      overtimeRow: '超时费 (每1小时)',
      includeNotice:
        '费用包含：车辆、油费、司机、过路费、停车费、司机午餐、小费（19:00后用车需加收司机晚餐费 10,000韩元）',
      pricingNoticeTitle: '用车与计价说明',
      pricingNoticeBody: '包车服务以基础10小时为准，价格因地区、车型和人数而异。',
      applicantNameLabel: '申请人姓名',
      applicantNamePlaceholder: '请输入您的姓名',
      destinationLabel: '目的地',
      destinationPlaceholder: '例：南怡岛、爱宝乐园、景福宫',
      hotelLabel: '上车酒店',
      hotelPlaceholder: '请输入出发酒店名称或地址',
      pickupTimeLabel: '上车日期与时间',
      passengersLabel: '乘车人数',
      passengersHelper: '最多12人',
      vehicleLabel: '选择车型',
      vehicleSub: '按乘车人数选择',
      overCapacityTag: '· 超出定员',
      conflictWarning: (pax) => `当前乘车人数(${pax}人)已超出所选车型限载人数。`,
      switchVehicle: (name) => `更换为 ${name}`,
      summaryCourse: (name) => `已选路线 · ${name}`,
      customCourse: '定制路线',
      overtimeLabel: '超时费 (每小时)',
      base10hLabel: '基础10小时费用',
      separateQuote: '另行报价',
      contactLabel: '联系方式',
      contactPlaceholder: '手机号、微信/KakaoTalk ID 或邮箱',
      vehicles: {
        carnival: { name: '7座 嘉华 Carnival', capacity: '最多 1~4人' },
        staria: { name: '9座 Staria', capacity: '最多 1~6人' },
        solati: { name: '14座 Solati', capacity: '最多 1~12人' },
      },
      routes: {
        seoul_city: { title: '首尔市区游', sub: 'SEOUL CITY TOUR' },
        gyeonggi_area: { title: '首尔 - 京畿道周边', sub: '水原 · 抱川等' },
        chuncheon_area: { title: '首尔 - 春川周边', sub: '南怡岛等' },
        jeonju: { title: '首尔 - 全州', sub: '韩屋村等' },
        gangwon_seorak: { title: '首尔 - 江原道·雪岳山', sub: '束草 · 雪岳山' },
      },
      mailSummary: {
        header: '包车服务预约申请',
        service: '申请服务',
        applicant: '申请人姓名',
        course: '选择路线',
        destination: '目的地',
        hotel: '上车酒店',
        time: '上车时间',
        passengers: '乘车人数',
        vehicle: '选择车型',
        base10h: '基础费用 (10小时)',
        overtime: '超时费 (每小时)',
        contact: '联系方式',
        leadTimeNote: '* 提示：至少提前24小时预订',
      },
    },
    luggage: {
      intentAirportTitle: '机场配送 (酒店 → 机场)',
      intentAirportDesc: '退房后至登机前轻松畅游，抵达机场即可直接领取行李',
      intentBusanTitle: '釜山配送 (首尔酒店 → 釜山酒店)',
      intentBusanDesc: '乘坐 KTX 高铁时无需携带重物，享受自由安全的旅程',
      intentGroupTitle: '团体配送',
      intentGroupDesc: '团体配送适用于20件以上行李（价格另议）',
      applicantNameLabel: '申请人姓名',
      applicantNamePlaceholder: '请输入您的姓名',
      hotelLabel: '酒店名称',
      hotelPlaceholder: '例：光化门新罗舒泰酒店',
      pickupTimeLabel: '取件日期与时间',
      routeLabel: '选择配送路线',
      routes: {
        airport_delivery: {
          title: '机场配送',
          routeText: '酒店 - 机场',
          priceText: '20寸以下 18,000韩元 · 28寸以下 25,000韩元 · 30寸以上 30,000韩元',
          desc: '退房后至登机前轻松畅游，抵达机场直接领取行李',
        },
        busan_delivery: {
          title: '釜山配送',
          routeText: '首尔酒店 - 釜山酒店',
          priceText: '20寸以下 25,000韩元 · 28寸以下 30,000韩元 · 30寸以上 40,000韩元',
          desc: '乘坐 KTX 时自由出行、安全无忧的旅程',
        },
        group_delivery: {
          title: '团体配送',
          routeText: '20件以上行李',
          priceText: '另行咨询',
          desc: '适用于20件以上团体行李 · 按行程专人取件安全送达',
        },
      },
      quantityLabel: '行李数量',
      totalBagsCount: (count) => `共 ${count} 件`,
      under20Label: '20寸及以下',
      under20Helper: (price) => (price ? `登机箱 · 每件 ${price}` : '登机箱 · 另行咨询'),
      under28Label: '28寸及以下',
      under28Helper: (price) => (price ? `中大号箱 · 每件 ${price}` : '中大号箱 · 另行咨询'),
      over30Label: '30寸及以上',
      over30Helper: (price) => (price ? `超大行李箱 · 每件 ${price}` : '超大行李箱 · 另行咨询'),
      totalAmountTitle: (title, count) => `总金额 (${title} · ${count}件)`,
      groupQuoteLabel: '另行咨询 (专人报价)',
      contactLabel: '联系方式',
      contactPlaceholder: '手机号、微信/KakaoTalk ID 或邮箱',
      mailSummary: {
        header: '行李配送服务申请',
        service: '申请服务',
        applicant: '申请人姓名',
        hotel: '酒店名称',
        time: '取件时间',
        route: '配送类型',
        under20: '20寸及以下',
        under28: '28寸及以下',
        over30: '30寸及以上',
        totalBags: '行李总数',
        totalPrice: '总金额',
        perUnit: (unit, sub) => `每件 ${unit} · ${sub}`,
        contact: '联系方式',
        leadTimeNote: '* 提示：至少提前24小时预订',
      },
    },
    lotteworld: {
      adultCardLabel: '成人全日通票',
      childCardLabel: '儿童全日通票',
      peopleLabel: '购票人数 (成人 · 儿童)',
      adultLabel: '成人',
      childLabel: '儿童',
      visitDateLabel: '预计游玩日期',
      regularTotalLabel: (count) => `原价合计 (${count}人)`,
      discountLabel: '优惠减免',
      finalTotalLabel: '预计支付总额',
      contactLabel: '联系方式',
      contactPlaceholder: '接收门票的手机号、微信/KakaoTalk ID 或邮箱',
      mailSummary: {
        header: '乐天世界通票购买申请',
        service: '申请服务',
        visitDate: '预计游玩日期',
        adultRow: '成人 (特惠价 45,000韩元)',
        childRow: '儿童 (特惠价 33,000韩元)',
        discountRow: '优惠总额',
        finalRow: '预计支付总额',
        contact: '联系方式',
        priceNote: '单价：成人 67,000 -> 45,000韩元 / 儿童 50,000 -> 33,000韩元',
        leadTimeNote: '* 提示：可当日预订',
      },
    },
    sheets: {
      preparedTitle: '您的申请内容已准备就绪',
      recipientLabel: '收件人',
      subjectLabel: '主题',
      sendWhatsapp: '通过 WhatsApp 发送 (+82 10-2598-6084)',
      sendMail: '打开邮件应用发送',
      copyContent: '复制申请内容',
      copied: '已复制',
      closeAria: '关闭',
      historyTitle: '最近预订记录',
      historySubtitle: '保存在当前设备中的申请列表',
      clearAll: '清空',
      emptyHistoryTitle: '暂无预订记录',
      emptyHistoryDesc: '请选择需要的服务填写申请表。',
      viewDetail: '查看详情',
    },
  },
};
