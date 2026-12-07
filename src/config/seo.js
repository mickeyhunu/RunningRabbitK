export const siteMetadata = {
  name: "강남 달리는토끼 공식 홈페이지 | Running Rabbit Official",
  baseUrl: "https://gangnamdaltokki.com",
  language: "ko",
  description:
    "강남 달토 · 달리는토끼 공식 홈페이지. 프리미엄 라운지 & 카라오케 공간, 투명한 예약, 합법적이고 안전한 운영, 달토출근부·달토엔트리·달토웨이팅·달토초이스톡 확인 동선을 안내합니다.",
  keywords: [
    "달토",
    "강남달토",
    "강남 달토",
    "러닝래빗",
    "러닝레빗",
    "달리는토끼",
    "삼정호텔",
    "달리는토끼 후기",
    "달리는토끼 영업진",
    "달리는토끼 주대",
    "달토출근부",
    "달토 엔트리",
    "달토엔트리",
    "달토웨이팅",
    "달토 초이스톡",
    "달토초이스톡",
    "강남 달리는토끼",
    "Running Rabbit",
    "프리미엄 라운지",
    "강남 라운지",
    "공식 홈페이지",
  ],
};

// 화면(home.html)에 노출된 정보와 동일하게 유지해야 하는 업장 기본 정보(NAP).
// 구조화 데이터(JSON-LD), llms.txt 등 검색엔진·AI 답변 엔진용 데이터는 모두 이 값을 사용합니다.
export const businessProfile = {
  name: "강남달토 (달리는토끼)",
  legalName: "주식회사 달리는토끼",
  alternateName: ["달토", "강남달토", "강남 달토", "달리는토끼", "러닝래빗", "러닝레빗", "런닝래빗", "런닝레빗", "Running Rabbit"],
  description:
    "서울 강남구 역삼동 삼정호텔 지하에 위치한 하이퍼블릭 가라오케 달리는토끼(Running Rabbit, 약칭 달토) 공식 홈페이지. 달토출근부·달토엔트리·달토웨이팅·달토초이스톡 확인, 강남 전 지역 무료 픽업과 발렛파킹을 안내합니다.",
  telephone: "+82-10-5733-8710",
  telephoneDisplay: "010-5733-8710",
  taxID: "316-81-29110",
  foundingDate: "2020",
  address: {
    streetAddress: "봉은사로 150 삼정호텔 지하",
    addressLocality: "강남구",
    addressRegion: "서울특별시",
    addressCountry: "KR",
    display: "서울특별시 강남구 봉은사로 150 삼정호텔 지하 (역삼동 604-11)",
  },
  geo: { latitude: 37.501198, longitude: 127.038474 },
  opens: "18:00",
  closes: "15:00",
  hoursDisplay: "매일 오후 6시 ~ 익일 오후 3시, 365일 연중무휴",
  nearbyStations: ["강남역", "역삼역", "신논현역", "언주역"],
  priceRange: "₩₩₩",
  mapUrl: "https://map.kakao.com/link/search/서울특별시%20강남구%20봉은사로%20150",
  image: `${siteMetadata.baseUrl}/og-image.jpg`,
  logo: `${siteMetadata.baseUrl}/icon-512.png`,
  amenities: ["강남 전 지역 무료 픽업 (예약 고객)", "무료 발렛파킹 (예약 고객)", "프라이빗 룸", "최신 음향·조명 시설"],
};

export const ogImage = {
  url: `${siteMetadata.baseUrl}/og-image.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "강남 달토 달리는토끼(Running Rabbit) 삼정호텔 지하 입구",
};

// 화면의 FAQ 영역(#faq)과 문구를 일치시켜야 합니다. (구조화 데이터는 화면에 보이는 내용과 같아야 함)
export const faqItems = [
  {
    question: "강남 달토 위치가 어디인가요?",
    answer:
      "서울특별시 강남구 역삼동 604-11 삼정호텔 지하에 위치합니다. 강남역·역삼역·신논현역·언주역 모두 도보로 이동 가능한 최적의 접근성입니다.",
  },
  {
    question: "강남 달토 가격(주대)은 얼마인가요?",
    answer:
      "가격은 인원수, 시간대, 코스 구성에 따라 달라집니다. 정확한 가격은 대표 지예은에게 직접 문의해 주시면 친절하게 안내해드립니다. 010-5733-8710",
  },
  {
    question: "달토는 365일 연중무휴로 운영하나요?",
    answer: "네, 공휴일 포함 365일 연중무휴로 운영합니다. 매일 오후 6시 오픈하여 익일 오후 3시까지 1·2부 통합 운영됩니다.",
  },
  {
    question: "픽업 서비스가 있나요?",
    answer:
      "예약 고객에 한해 강남 전 지역 고급 승용차 무료 픽업 서비스를 제공합니다. 자가용 이용 고객에게는 호텔 발렛파킹도 무료로 지원합니다.",
  },
  {
    question: "달토·달리는토끼·런닝래빗 같은 곳인가요?",
    answer:
      "네, 동일한 업장입니다. 정식 상호는 '주식회사 달리는토끼'이며, 영문명 'Running Rabbit'을 한국어로 줄여 '달토'로 불립니다.",
  },
  {
    question: "혼자 방문해도 되나요?",
    answer:
      "가능합니다. 1인 전용 패키지도 운영 중이며, 매니저 수 배정도 조정 가능합니다. 방문 전 전화 상담을 통해 최적의 코스를 안내받으세요.",
  },
];

// 예전 키워드 랜딩 페이지 주소들. 홈과 본문이 동일해 중복·도어웨이 페이지로 평가될 위험이 있어
// 별도 페이지로 색인시키지 않고 홈의 관련 섹션으로 301 이동시킵니다(기존 색인·외부 링크 평가는 홈으로 이전).
export const legacyLandingRedirects = {
  dalto: "/",
  "gangnam-dalto": "/",
  "running-rabbit": "/",
  "dalineun-tokki": "/",
  "gangnam-hyperpublic": "/",
  "gangnam-karaoke": "/",
  "samjeong-hotel": "/#location",
  "yeoksam-karaoke": "/#location",
  reviews: "/#reviews",
  staff: "/#about",
  price: "/#pricing",
  "dalto-entry": "/#live-info",
  "dalto-waiting": "/#live-info",
  "dalto-choice-talk": "/#live-info",
  "gangnam-pickup": "/#features",
};

// lastmod는 컨트롤러에서 실제 페이지/설정 파일 수정 시각으로 계산합니다.
export const sitemapEntries = [
  {
    loc: `${siteMetadata.baseUrl}/`,
    changefreq: "daily",
    priority: "1.0",
    images: [
      { loc: ogImage.url, title: ogImage.alt },
      { loc: `${siteMetadata.baseUrl}/images/dalto/달토입구.png`, title: "강남 달토 입구" },
      { loc: `${siteMetadata.baseUrl}/images/dalto/달토룸1.png`, title: "달토 프라이빗 룸 시설 1" },
      { loc: `${siteMetadata.baseUrl}/images/dalto/달토룸2.png`, title: "달토 프라이빗 룸 시설 2" },
      { loc: `${siteMetadata.baseUrl}/images/dalto/달토룸3.png`, title: "달토 프라이빗 룸 시설 3" },
    ],
  },
];

export const rssFeedMetadata = {
  path: "/rss.xml",
  title: "강남달토 실시간 정보·후기 RSS",
  description: "강남달토 달리는토끼 공식 사이트의 달토출근부, 달토엔트리, 달토웨이팅, 달토초이스톡 및 커뮤니티 후기 최신 업데이트입니다.",
  managingEditor: "Running Rabbit Official",
  ttlMinutes: 30,
};
