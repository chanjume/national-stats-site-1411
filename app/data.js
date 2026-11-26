// Vietnam in Numbers — the figures this site shows.
//
// Every figure below was checked against a published source before it was
// written here; the Sources page names the source and year for each one.
// Province populations and areas are the figures stated in Resolution
// 202/2025/QH15 of the National Assembly (12 June 2025), the law that
// merged Vietnam's 63 provinces and cities into 34. Province GRDP is from
// Decision 759/QD-TTg (April 2025), the government's merger plan.

export const COUNTRY = {
  name: 'Vietnam',
  vietnamese: 'Việt Nam',
  capital: 'Hanoi',
  iso: 'VNM',
  updated: '26 November 2026',
};

// Headline indicators, all for 2025 unless noted.
export const HEADLINE = [
  { key: 'population', label: 'Population', value: '101.6 million', note: '2025 · World Bank · 16th in the world', rank: '#16 of 217' },
  { key: 'gdp', label: 'GDP', value: '$514.7 billion', note: '2025, current US$ · World Bank · 32nd in the world', rank: '#32 of 214' },
  { key: 'gdpPc', label: 'GDP per person', value: '$5,066', note: '2025, current US$ · World Bank', rank: '' },
  { key: 'growth', label: 'Real GDP growth', value: '+8.0%', note: '2025 · World Bank · fastest since 2022', rank: '' },
  { key: 'inflation', label: 'Consumer price inflation', value: '3.3%', note: '2025 · World Bank', rank: '' },
  { key: 'unemployment', label: 'Unemployment', value: '1.5%', note: '2025, ILO modelled · % of labour force', rank: '' },
];

// Six-year series, 2020–2025. World Bank, World Development Indicators.
export const YEARS = [2020, 2021, 2022, 2023, 2024, 2025];
export const SERIES = {
  gdp: { label: 'GDP, current US$ (billion)', values: [346.6, 366.5, 413.4, 433.8, 476.3, 514.7] },
  growth: { label: 'Real GDP growth (% a year)', values: [2.9, 2.6, 8.5, 5.0, 7.0, 8.0] },
  population: { label: 'Population (million)', values: [98.08, 98.94, 99.68, 100.4, 101.0, 101.6] },
  inflation: { label: 'Consumer price inflation (% a year)', values: [3.2, 1.8, 3.2, 3.3, 3.6, 3.3] },
  unemployment: { label: 'Unemployment, ILO modelled (% of labour force)', values: [2.1, 2.4, 1.6, 1.6, 1.6, 1.5] },
};

// People — World Bank WDI 2025 unless noted.
export const PEOPLE = [
  { label: 'Population', value: '101.6 million', year: '2025', source: 'World Bank, WDI' },
  { label: 'Population growth', value: '+0.6% a year', year: '2025', source: 'World Bank, WDI' },
  { label: 'Life expectancy at birth', value: '74.7 years', year: '2025', source: 'World Bank, WDI' },
  { label: 'Urban population', value: '38.8% of people', year: '2025', source: 'World Bank, WDI' },
  { label: 'Labour force', value: '57.0 million people', year: '2025', source: 'General Statistics Office' },
  { label: 'Unemployment (ILO modelled)', value: '1.5% of labour force', year: '2025', source: 'World Bank / ILO' },
  { label: 'GDP per person (PPP)', value: '$18,090', year: '2025', source: 'World Bank, WDI' },
  { label: 'GNI per person (Atlas method)', value: '$4,970', year: '2025', source: 'World Bank, WDI' },
];

// Foreign trade, full year 2025. National Statistics Office (GSO),
// press release 5 January 2026.
export const TRADE = {
  exports: { value: 475.04, change: '+17.0%' },
  imports: { value: 455.01, change: '+19.4%' },
  total: { value: 930.05, change: '+18.2%' },
  surplus: { value: 20.03, change: '4th straight annual surplus' },
  topProducts: [
    { name: 'Computers, electronics and components', value: 107.5, change: '+48.4%' },
    { name: 'Machinery, equipment, tools and spare parts', value: 59.0, change: '+13.2%' },
    { name: 'Telephones and components', value: 56.7, change: '+5.2%' },
  ],
  exportStructure: [
    { name: 'Processed and manufactured goods', value: 421.47, share: '88.7%' },
    { name: 'Agriculture and forestry products', value: 39.46, share: '8.3%' },
    { name: 'Seafood', value: 11.29, share: '2.4%' },
    { name: 'Fuels and minerals', value: 2.83, share: '0.6%' },
  ],
  partners: [
    { name: 'United States', detail: 'Largest export market · exports $153.2bn · surplus $133.9bn' },
    { name: 'China', detail: 'Largest import source · imports $186.0bn · deficit $115.6bn' },
    { name: 'European Union', detail: 'Trade surplus $38.6bn' },
    { name: 'Japan', detail: 'Trade surplus $2.1bn' },
    { name: 'South Korea', detail: 'Trade deficit $31.6bn' },
    { name: 'ASEAN', detail: 'Trade deficit $14.2bn' },
  ],
  notes: [
    '36 product groups each exported over $1bn, together 94% of exports; 8 groups over $10bn, 70.2%.',
    'Foreign-invested firms shipped $367.09bn (77.3% of exports); domestic firms $107.95bn (22.7%).',
    'Production inputs were 93.6% of imports; consumer goods only 6.4%.',
  ],
};

// What drove growth in 2025: each sector's share of the increase in
// value added. General Statistics Office, via Shinhan Securities,
// Vietnam Macro Update, January 2026.
export const GROWTH_SHARES = [
  { name: 'Services', share: 51.08 },
  { name: 'Industry and construction', share: 43.62 },
  { name: 'Agriculture, forestry and fisheries', share: 5.30 },
];
export const INDUSTRY = [
  { label: 'Industrial production index', value: '+9.2% in 2025', note: 'Highest since 2019 · GSO' },
  { label: 'Manufacturing output', value: '+10.5% in 2025', note: 'GSO' },
  { label: 'Disbursed foreign direct investment', value: '$27.6 billion in 2025', note: 'GSO' },
];

// The 34 provinces and centrally governed cities, in the order Resolution
// 202/2025/QH15 lists them. Population and area are the figures the
// Resolution states. GRDP is billion VND, Decision 759/QD-TTg (April 2025).
// type: 'city' = centrally governed city, 'province' = province.
// region: one of Vietnam's seven regions.
export const PROVINCES = [
  { slug: 'cao-bang', name: 'Cao Bằng', type: 'province', region: 'Northeast', capital: 'Thục Phán', area: 6700, population: 573119, grdp: 25204, mergedFrom: 'Unchanged' },
  { slug: 'lang-son', name: 'Lạng Sơn', type: 'province', region: 'Northeast', capital: 'Lương Văn Tri', area: 8310, population: 881384, grdp: 49736, mergedFrom: 'Unchanged' },
  { slug: 'phu-tho', name: 'Phú Thọ', type: 'province', region: 'Northeast', capital: 'Việt Trì', area: 9361, population: 4022638, grdp: 354580, mergedFrom: 'Phú Thọ, Vĩnh Phúc and Hòa Bình' },
  { slug: 'quang-ninh', name: 'Quảng Ninh', type: 'province', region: 'Northeast', capital: 'Hạ Long', area: 6208, population: 1497477, grdp: 347534, mergedFrom: 'Unchanged' },
  { slug: 'thai-nguyen', name: 'Thái Nguyên', type: 'province', region: 'Northeast', capital: 'Phan Đình Phùng', area: 8376, population: 1799489, grdp: 185614, mergedFrom: 'Thái Nguyên and Bắc Kạn' },
  { slug: 'tuyen-quang', name: 'Tuyên Quang', type: 'province', region: 'Northeast', capital: 'Minh Xuân', area: 13796, population: 1865270, grdp: 86247, mergedFrom: 'Tuyên Quang and Hà Giang' },
  { slug: 'lao-cai', name: 'Lào Cai', type: 'province', region: 'Northwest', capital: 'Yên Bái', area: 13257, population: 1778785, grdp: 125886, mergedFrom: 'Lào Cai and Yên Bái' },
  { slug: 'dien-bien', name: 'Điện Biên', type: 'province', region: 'Northwest', capital: 'Điện Biên Phủ', area: 9540, population: 673091, grdp: 31663, mergedFrom: 'Unchanged' },
  { slug: 'lai-chau', name: 'Lai Châu', type: 'province', region: 'Northwest', capital: 'Tân Phong', area: 9069, population: 512601, grdp: 31025, mergedFrom: 'Unchanged' },
  { slug: 'son-la', name: 'Sơn La', type: 'province', region: 'Northwest', capital: 'Chiềng Cơi', area: 14110, population: 1404587, grdp: 76626, mergedFrom: 'Unchanged' },
  { slug: 'bac-ninh', name: 'Bắc Ninh', type: 'province', region: 'Red River Delta', capital: 'Bắc Giang', area: 4719, population: 3619433, grdp: 439776, mergedFrom: 'Bắc Ninh and Bắc Giang' },
  { slug: 'hung-yen', name: 'Hưng Yên', type: 'province', region: 'Red River Delta', capital: 'Phố Hiến', area: 2515, population: 3567943, grdp: 292603, mergedFrom: 'Hưng Yên and Thái Bình' },
  { slug: 'ninh-binh', name: 'Ninh Bình', type: 'province', region: 'Red River Delta', capital: 'Hoa Lư', area: 3943, population: 4412464, grdp: 310282, mergedFrom: 'Ninh Bình, Nam Định and Hà Nam' },
  { slug: 'hanoi', name: 'Hà Nội', type: 'city', region: 'Red River Delta', capital: 'Hoàn Kiếm', area: 3360, population: 8807523, grdp: 1425521, mergedFrom: 'Unchanged' },
  { slug: 'haiphong', name: 'Hải Phòng', type: 'city', region: 'Red River Delta', capital: 'Thủy Nguyên', area: 3195, population: 4664124, grdp: 658381, mergedFrom: 'Hải Phòng and Hải Dương' },
  { slug: 'ha-tinh', name: 'Hà Tĩnh', type: 'province', region: 'North Central', capital: 'Thành Sen', area: 5994, population: 1622901, grdp: 112855, mergedFrom: 'Unchanged' },
  { slug: 'nghe-an', name: 'Nghệ An', type: 'province', region: 'North Central', capital: 'Trường Vinh', area: 16486, population: 3831694, grdp: 216994, mergedFrom: 'Unchanged' },
  { slug: 'quang-tri', name: 'Quảng Trị', type: 'province', region: 'North Central', capital: 'Đồng Hới', area: 12700, population: 1870845, grdp: 113687, mergedFrom: 'Quảng Bình and Quảng Trị' },
  { slug: 'thanh-hoa', name: 'Thanh Hóa', type: 'province', region: 'North Central', capital: 'Hạc Thành', area: 11115, population: 4324783, grdp: 316995, mergedFrom: 'Unchanged' },
  { slug: 'hue', name: 'Huế', type: 'city', region: 'North Central', capital: 'Thuận Hóa', area: 4947, population: 1432986, grdp: 80967, mergedFrom: 'Unchanged' },
  { slug: 'dak-lak', name: 'Đắk Lắk', type: 'province', region: 'South Central Coast & Central Highlands', capital: 'Buôn Ma Thuột', area: 18096, population: 3346853, grdp: 203923, mergedFrom: 'Đắk Lắk and Phú Yên' },
  { slug: 'gia-lai', name: 'Gia Lai', type: 'province', region: 'South Central Coast & Central Highlands', capital: 'Quy Nhơn', area: 21577, population: 3583693, grdp: 242008, mergedFrom: 'Gia Lai and Bình Định' },
  { slug: 'lam-dong', name: 'Lâm Đồng', type: 'province', region: 'South Central Coast & Central Highlands', capital: 'Xuân Hương – Đà Lạt', area: 24233, population: 3872999, grdp: 319887, mergedFrom: 'Lâm Đồng, Đắk Nông and Bình Thuận' },
  { slug: 'khanh-hoa', name: 'Khánh Hòa', type: 'province', region: 'South Central Coast & Central Highlands', capital: 'Nha Trang', area: 8556, population: 2243554, grdp: 188921, mergedFrom: 'Khánh Hòa and Ninh Thuận' },
  { slug: 'quang-ngai', name: 'Quảng Ngãi', type: 'province', region: 'South Central Coast & Central Highlands', capital: 'Cẩm Thành', area: 14833, population: 2161755, grdp: 173527, mergedFrom: 'Quảng Ngãi and Kon Tum' },
  { slug: 'da-nang', name: 'Đà Nẵng', type: 'city', region: 'South Central Coast & Central Highlands', capital: 'Hải Châu', area: 11833, population: 3065628, grdp: 279926, mergedFrom: 'Đà Nẵng and Quảng Nam' },
  { slug: 'dong-nai', name: 'Đồng Nai', type: 'province', region: 'Southeast', capital: 'Trấn Biên', area: 12737, population: 4491408, grdp: 609176, mergedFrom: 'Đồng Nai and Bình Phước' },
  { slug: 'tay-ninh', name: 'Tây Ninh', type: 'province', region: 'Southeast', capital: 'Long An', area: 8537, population: 3254170, grdp: 312466, mergedFrom: 'Tây Ninh and Long An' },
  { slug: 'ho-chi-minh-city', name: 'Hồ Chí Minh City', type: 'city', region: 'Southeast', capital: 'District 1', area: 6773, population: 14002598, grdp: 2715782, mergedFrom: 'Hồ Chí Minh City, Bình Dương and Bà Rịa–Vũng Tàu' },
  { slug: 'an-giang', name: 'An Giang', type: 'province', region: 'Mekong Delta', capital: 'Rạch Giá', area: 9889, population: 4952238, grdp: 271346, mergedFrom: 'An Giang and Kiên Giang' },
  { slug: 'ca-mau', name: 'Cà Mau', type: 'province', region: 'Mekong Delta', capital: 'Tân Thành', area: 7942, population: 2606672, grdp: 153160, mergedFrom: 'Cà Mau and Bạc Liêu' },
  { slug: 'dong-thap', name: 'Đồng Tháp', type: 'province', region: 'Mekong Delta', capital: 'Mỹ Tho', area: 5939, population: 4370046, grdp: 260036, mergedFrom: 'Đồng Tháp and Tiền Giang' },
  { slug: 'vinh-long', name: 'Vĩnh Long', type: 'province', region: 'Mekong Delta', capital: 'Long Châu', area: 6296, population: 4257581, grdp: 254480, mergedFrom: 'Vĩnh Long, Bến Tre and Trà Vinh' },
  { slug: 'can-tho', name: 'Cần Thơ', type: 'city', region: 'Mekong Delta', capital: 'Ninh Kiều', area: 6361, population: 4199824, grdp: 281675, mergedFrom: 'Cần Thơ, Sóc Trăng and Hậu Giang' },
];

export const REGIONS = [
  'Northwest',
  'Northeast',
  'Red River Delta',
  'North Central',
  'South Central Coast & Central Highlands',
  'Southeast',
  'Mekong Delta',
];

export const REGION_NOTES = {
  Northwest: 'Mountain provinces along the borders with China and Laos.',
  Northeast: 'Mountain provinces north of the Red River Delta, four bordering China.',
  'Red River Delta': 'The smallest region by area and the densest: five provinces and cities around Hanoi.',
  'North Central': 'Coastal provinces of the narrow central strip, each stretching from the sea to Laos.',
  'South Central Coast & Central Highlands': 'Coastal and highland provinces of the southern half of central Vietnam.',
  Southeast: 'Lowland southern Vietnam north of the Mekong Delta, including Hồ Chí Minh City.',
  'Mekong Delta': 'Vietnam’s southernmost region, the small but populous provinces of the Mekong Delta.',
};

// Sources, in the order the site cites them.
export const SOURCES = [
  { name: 'World Bank, World Development Indicators', what: 'Population, GDP, GDP per person, GDP (PPP), growth, inflation, unemployment, life expectancy, urban share — all 2025 values. Accessed November 2026.', url: 'data.worldbank.org' },
  { name: 'National Statistics Office (GSO) of Vietnam', what: 'Foreign trade 2025: exports $475.04bn, imports $455.01bn, surplus $20.03bn; top products and partners. Press release, 5 January 2026.', url: 'gso.gov.vn' },
  { name: 'Resolution 202/2025/QH15, National Assembly', what: 'Population and area of each of the 34 provinces and cities after the 1 July 2025 merger. Passed 12 June 2025.', url: 'National Assembly of Vietnam' },
  { name: 'Decision 759/QD-TTg, Government of Vietnam', what: 'GRDP (economic scale, billion VND) of each new province and city in the merger plan. April 2025.', url: 'Government of Vietnam' },
  { name: 'General Statistics Office, via Shinhan Securities', what: 'Sector shares of 2025 growth; industrial production +9.2%; manufacturing +10.5%; disbursed FDI $27.6bn. Vietnam Macro Update, January 2026.', url: 'shinhansec.com.vn' },
];

export function density(p) {
  return Math.round(p.population / p.area);
}

export function regionTotals(region) {
  const list = PROVINCES.filter((p) => p.region === region);
  const population = list.reduce((s, p) => s + p.population, 0);
  const area = list.reduce((s, p) => s + p.area, 0);
  const grdp = list.reduce((s, p) => s + p.grdp, 0);
  return { name: region, count: list.length, population, area, grdp, density: Math.round(population / area), provinces: list };
}

export function fmt(n) {
  return n.toLocaleString('en-US');
}

export function fmtCompact(n) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}m`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(0)}k`;
  return String(n);
}
