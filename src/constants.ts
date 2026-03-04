import { Product, Category, GoldPrice, ChartData, InternationalPrice } from './types';

export const CATEGORIES: Category[] = ['골드바', '실버바', '아기돌제품', '카드바', '맞춤제작'];

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: '1',
    name: '프리미엄 골드바 100g',
    category: '골드바',
    price: 12500000,
    image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=800&auto=format&fit=crop',
    description: '999.9% 순도의 국제 공인 골드바입니다. 투자 가치가 매우 높습니다.',
    isBest: true,
  },
  {
    id: '2',
    name: '순금 골드바 37.5g (10돈)',
    category: '골드바',
    price: 4680000,
    image: 'https://images.unsplash.com/photo-1589750670744-dc963320c742?q=80&w=800&auto=format&fit=crop',
    description: '가장 대중적인 10돈 골드바입니다. 선물용 및 투자용으로 적합합니다.',
    isNew: true,
  },
  {
    id: '3',
    name: '실버바 1kg',
    category: '실버바',
    price: 1450000,
    image: 'https://images.unsplash.com/photo-1618409399922-04197670bbd8?q=80&w=800&auto=format&fit=crop',
    description: '999.9% 순은 실버바입니다. 안정적인 자산 배분을 위해 추천합니다.',
    isBest: true,
  },
  {
    id: 's1',
    name: '프리미엄 실버바 500g',
    category: '실버바',
    price: 750000,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    description: '투자 입문용으로 적합한 500g 실버바입니다.',
  },
  {
    id: 's2',
    name: '실버 코인 세트',
    category: '실버바',
    price: 320000,
    image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=800&auto=format&fit=crop',
    description: '수집 가치가 높은 한정판 실버 코인 세트입니다.',
    isNew: true,
  },
  {
    id: '4',
    name: '아기 돌반지 3.75g (1돈)',
    category: '아기돌제품',
    price: 485000,
    image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=800&auto=format&fit=crop',
    description: '소중한 아이의 첫 생일을 축하하는 순금 돌반지입니다.',
    isBest: true,
  },
  {
    id: 'b1',
    name: '아기 돌팔찌 11.25g (3돈)',
    category: '아기돌제품',
    price: 1420000,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop',
    description: '고급스러운 디자인의 순금 돌팔찌입니다.',
  },
  {
    id: 'b2',
    name: '순금 아기 수저 세트',
    category: '아기돌제품',
    price: 980000,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    description: '아이의 건강한 성장을 기원하는 순금 수저입니다.',
    isNew: true,
  },
  {
    id: '5',
    name: '카드형 골드바 1g',
    category: '카드바',
    price: 145000,
    image: 'https://images.unsplash.com/photo-1589750670744-dc963320c742?q=80&w=800&auto=format&fit=crop',
    description: '지갑에 쏙 들어가는 카드 형태의 미니 골드바입니다.',
  },
  {
    id: 'c1',
    name: '생일 축하 카드바 1.875g',
    category: '카드바',
    price: 265000,
    image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=800&auto=format&fit=crop',
    description: '특별한 날을 기념하는 메시지 카드형 골드바입니다.',
    isNew: true,
  },
  {
    id: 'c2',
    name: '기업용 로고 카드바',
    category: '카드바',
    price: 0,
    image: 'https://images.unsplash.com/photo-1589750670744-dc963320c742?q=80&w=800&auto=format&fit=crop',
    description: '기업 홍보 및 근속 기념을 위한 맞춤형 카드바입니다.',
  },
  {
    id: '6',
    name: '맞춤 제작 순금 메달',
    category: '맞춤제작',
    price: 0,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    description: '고객님이 원하시는 디자인으로 제작해 드리는 커스텀 메달입니다. 가격은 상담 후 결정됩니다.',
  },
];

export const SAMPLE_GOLD_PRICES: GoldPrice[] = [
  { id: '1', name: '순금 시세 (24K)', nameEn: '24K Gold Price', buyPrice: 450000, sellPrice: 410000, change: 'up', changeValue: 2500 },
  { id: '2', name: '18K 시세', nameEn: '18K Gold Price', buyPrice: 335000, sellPrice: 301000, change: 'up', changeValue: 1800 },
  { id: '3', name: '14K 시세', nameEn: '14K Gold Price', buyPrice: 262000, sellPrice: 233000, change: 'down', changeValue: 1200 },
  { id: '4', name: '백금 시세', nameEn: 'Platinum Price', buyPrice: 185000, sellPrice: 155000, change: 'none', changeValue: 0 },
  { id: '5', name: '은 시세', nameEn: 'Silver Price', buyPrice: 5800, sellPrice: 4700, change: 'up', changeValue: 50 },
];

export const DAILY_CHART_DATA: ChartData[] = [
  { date: '09:00', price: 449000 },
  { date: '11:00', price: 449500 },
  { date: '13:00', price: 448800 },
  { date: '15:00', price: 450200 },
  { date: '17:00', price: 450000 },
];

export const WEEKLY_CHART_DATA: ChartData[] = [
  { date: '02-25', price: 442000 },
  { date: '02-26', price: 445000 },
  { date: '02-27', price: 443000 },
  { date: '02-28', price: 447000 },
  { date: '03-01', price: 448500 },
  { date: '03-02', price: 449000 },
  { date: '03-03', price: 450000 },
];

export const MONTHLY_CHART_DATA: ChartData[] = [
  { date: '02-01', price: 435000 },
  { date: '02-08', price: 438000 },
  { date: '02-15', price: 441000 },
  { date: '02-22', price: 440000 },
  { date: '03-01', price: 448500 },
  { date: '03-03', price: 450000 },
];

export const SAMPLE_CHART_DATA: ChartData[] = WEEKLY_CHART_DATA;

export const SAMPLE_INTERNATIONAL_PRICE: InternationalPrice = {
  goldUsd: 2150.45,
  silverUsd: 24.12,
  exchangeRate: 1345.50,
};

export const TRANSLATIONS = {
  ko: {
    goldPrice: '시세 안내',
    buyPrice: '내가 살 때',
    sellPrice: '내가 팔 때',
    domesticPrice: '국내 시세',
    internationalPrice: '국제 시세',
    exchangeRate: '환율',
    referenceNote: '국제 시세 기준 참고용',
    contentTitle: '금 함량 정보',
    day: '일간',
    week: '주간',
    month: '월간',
    products: '제품 컬렉션',
    admin: '관리자',
  },
  en: {
    goldPrice: 'Gold Price',
    buyPrice: 'Buy Price',
    sellPrice: 'Sell Price',
    domesticPrice: 'Domestic Price',
    internationalPrice: 'International Price',
    exchangeRate: 'Exchange Rate',
    referenceNote: 'For reference based on international market',
    contentTitle: 'Gold Content Info',
    day: 'Daily',
    week: 'Weekly',
    month: 'Monthly',
    products: 'Collections',
    admin: 'Admin',
  }
};
