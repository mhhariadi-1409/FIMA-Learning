export interface IndonesianCityMeta {
  name: string;
  province: string;
  lat: number;
  lng: number;
  tzOffset: 7 | 8 | 9;
  tzLabel: 'WIB' | 'WITA' | 'WIT';
  aliases?: string[];
}

export interface PrayerScheduleResult {
  cityName: string;
  province: string;
  tzLabel: 'WIB' | 'WITA' | 'WIT';
  tzOffset: 7 | 8 | 9;
  dateLabel: string;
  source: 'kemenag_api' | 'kalkulasi_astronomi';
  timings: {
    subuh: string;
    terbit: string;
    dzuhur: string;
    ashar: string;
    maghrib: string;
    isya: string;
  };
}

export const INDONESIA_CITIES: IndonesianCityMeta[] = [
  // NTB & Lombok (Prioritas tinggi untuk santri NTB)
  {
    name: 'Kab. Lombok Timur',
    province: 'Nusa Tenggara Barat',
    lat: -8.65,
    lng: 116.5333,
    tzOffset: 8,
    tzLabel: 'WITA',
    aliases: ['lombok timur', 'selong', 'wanasaba', 'aikmel', 'masbagik', 'pringgabaya'],
  },
  {
    name: 'Kota Mataram',
    province: 'Nusa Tenggara Barat',
    lat: -8.5833,
    lng: 116.1167,
    tzOffset: 8,
    tzLabel: 'WITA',
    aliases: ['mataram', 'ampenan', 'cakranegara'],
  },
  {
    name: 'Kab. Lombok Barat',
    province: 'Nusa Tenggara Barat',
    lat: -8.68,
    lng: 116.12,
    tzOffset: 8,
    tzLabel: 'WITA',
    aliases: ['lombok barat', 'gerung', 'senggigi', 'narmada'],
  },
  {
    name: 'Kab. Lombok Tengah',
    province: 'Nusa Tenggara Barat',
    lat: -8.705,
    lng: 116.27,
    tzOffset: 8,
    tzLabel: 'WITA',
    aliases: ['lombok tengah', 'praya', 'mandalika', 'kuta lombok'],
  },
  {
    name: 'Kab. Lombok Utara',
    province: 'Nusa Tenggara Barat',
    lat: -8.35,
    lng: 116.16,
    tzOffset: 8,
    tzLabel: 'WITA',
    aliases: ['lombok utara', 'tanjung', 'bayan', 'senaru'],
  },
  {
    name: 'Kab. Sumbawa',
    province: 'Nusa Tenggara Barat',
    lat: -8.5,
    lng: 117.42,
    tzOffset: 8,
    tzLabel: 'WITA',
    aliases: ['sumbawa', 'sumbawa besar'],
  },
  {
    name: 'Kab. Sumbawa Barat',
    province: 'Nusa Tenggara Barat',
    lat: -8.75,
    lng: 116.85,
    tzOffset: 8,
    tzLabel: 'WITA',
    aliases: ['sumbawa barat', 'taliwang'],
  },
  {
    name: 'Kab. Dompu',
    province: 'Nusa Tenggara Barat',
    lat: -8.53,
    lng: 118.46,
    tzOffset: 8,
    tzLabel: 'WITA',
    aliases: ['dompu'],
  },
  {
    name: 'Kota Bima',
    province: 'Nusa Tenggara Barat',
    lat: -8.46,
    lng: 118.7267,
    tzOffset: 8,
    tzLabel: 'WITA',
    aliases: ['bima', 'raba'],
  },

  // DKI Jakarta & Banten
  { name: 'Kota Jakarta Pusat', province: 'DKI Jakarta', lat: -6.2088, lng: 106.8456, tzOffset: 7, tzLabel: 'WIB', aliases: ['jakarta', 'dki jakarta', 'jakarta selatan', 'jakarta timur', 'jakarta barat', 'jakarta utara'] },
  { name: 'Kota Tangerang', province: 'Banten', lat: -6.1783, lng: 106.6319, tzOffset: 7, tzLabel: 'WIB', aliases: ['tangerang'] },
  { name: 'Kota Tangerang Selatan', province: 'Banten', lat: -6.2886, lng: 106.7179, tzOffset: 7, tzLabel: 'WIB', aliases: ['tangsel', 'serpong', 'ciputat'] },
  { name: 'Kota Serang', province: 'Banten', lat: -6.1104, lng: 106.164, tzOffset: 7, tzLabel: 'WIB', aliases: ['serang'] },
  { name: 'Kota Cilegon', province: 'Banten', lat: -6.0023, lng: 106.0112, tzOffset: 7, tzLabel: 'WIB', aliases: ['cilegon'] },
  { name: 'Kab. Lebak', province: 'Banten', lat: -6.5644, lng: 106.2522, tzOffset: 7, tzLabel: 'WIB', aliases: ['lebak', 'rangkasbitung'] },

  // Jawa Barat
  { name: 'Kota Bandung', province: 'Jawa Barat', lat: -6.9175, lng: 107.6191, tzOffset: 7, tzLabel: 'WIB', aliases: ['bandung'] },
  { name: 'Kota Bogor', province: 'Jawa Barat', lat: -6.5971, lng: 106.806, tzOffset: 7, tzLabel: 'WIB', aliases: ['bogor', 'cibinong'] },
  { name: 'Kota Depok', province: 'Jawa Barat', lat: -6.4025, lng: 106.7942, tzOffset: 7, tzLabel: 'WIB', aliases: ['depok'] },
  { name: 'Kota Bekasi', province: 'Jawa Barat', lat: -6.2383, lng: 106.9756, tzOffset: 7, tzLabel: 'WIB', aliases: ['bekasi', 'cikarang'] },
  { name: 'Kota Cirebon', province: 'Jawa Barat', lat: -6.732, lng: 108.5523, tzOffset: 7, tzLabel: 'WIB', aliases: ['cirebon'] },
  { name: 'Kota Tasikmalaya', province: 'Jawa Barat', lat: -7.3274, lng: 108.2207, tzOffset: 7, tzLabel: 'WIB', aliases: ['tasikmalaya'] },
  { name: 'Kab. Garut', province: 'Jawa Barat', lat: -7.2279, lng: 107.9087, tzOffset: 7, tzLabel: 'WIB', aliases: ['garut'] },
  { name: 'Kota Sukabumi', province: 'Jawa Barat', lat: -6.9277, lng: 106.93, tzOffset: 7, tzLabel: 'WIB', aliases: ['sukabumi'] },
  { name: 'Kab. Karawang', province: 'Jawa Barat', lat: -6.3227, lng: 107.3376, tzOffset: 7, tzLabel: 'WIB', aliases: ['karawang'] },
  { name: 'Kab. Cianjur', province: 'Jawa Barat', lat: -6.8168, lng: 107.1425, tzOffset: 7, tzLabel: 'WIB', aliases: ['cianjur'] },

  // Jawa Tengah & DIY
  { name: 'Kota Semarang', province: 'Jawa Tengah', lat: -6.9667, lng: 110.4167, tzOffset: 7, tzLabel: 'WIB', aliases: ['semarang'] },
  { name: 'Kota Surakarta', province: 'Jawa Tengah', lat: -7.5755, lng: 110.8243, tzOffset: 7, tzLabel: 'WIB', aliases: ['solo', 'surakarta'] },
  { name: 'Kota Magelang', province: 'Jawa Tengah', lat: -7.4797, lng: 110.2177, tzOffset: 7, tzLabel: 'WIB', aliases: ['magelang'] },
  { name: 'Kota Pekalongan', province: 'Jawa Tengah', lat: -6.8898, lng: 109.6746, tzOffset: 7, tzLabel: 'WIB', aliases: ['pekalongan'] },
  { name: 'Kota Tegal', province: 'Jawa Tengah', lat: -6.8694, lng: 109.1402, tzOffset: 7, tzLabel: 'WIB', aliases: ['tegal'] },
  { name: 'Kab. Banyumas', province: 'Jawa Tengah', lat: -7.4314, lng: 109.2478, tzOffset: 7, tzLabel: 'WIB', aliases: ['purwokerto', 'banyumas'] },
  { name: 'Kab. Kudus', province: 'Jawa Tengah', lat: -6.8048, lng: 110.8405, tzOffset: 7, tzLabel: 'WIB', aliases: ['kudus'] },
  { name: 'Kota Yogyakarta', province: 'DI Yogyakarta', lat: -7.7956, lng: 110.3695, tzOffset: 7, tzLabel: 'WIB', aliases: ['yogyakarta', 'jogja', 'sleman', 'bantul'] },

  // Jawa Timur
  { name: 'Kota Surabaya', province: 'Jawa Timur', lat: -7.2575, lng: 112.7521, tzOffset: 7, tzLabel: 'WIB', aliases: ['surabaya', 'sidoarjo'] },
  { name: 'Kota Malang', province: 'Jawa Timur', lat: -7.9666, lng: 112.6326, tzOffset: 7, tzLabel: 'WIB', aliases: ['malang', 'batu'] },
  { name: 'Kota Kediri', province: 'Jawa Timur', lat: -7.848, lng: 112.0178, tzOffset: 7, tzLabel: 'WIB', aliases: ['kediri', 'pare'] },
  { name: 'Kab. Jombang', province: 'Jawa Timur', lat: -7.546, lng: 112.2331, tzOffset: 7, tzLabel: 'WIB', aliases: ['jombang'] },
  { name: 'Kab. Gresik', province: 'Jawa Timur', lat: -7.1566, lng: 112.6555, tzOffset: 7, tzLabel: 'WIB', aliases: ['gresik'] },
  { name: 'Kab. Banyuwangi', province: 'Jawa Timur', lat: -8.2192, lng: 114.3691, tzOffset: 7, tzLabel: 'WIB', aliases: ['banyuwangi'] },
  { name: 'Kab. Jember', province: 'Jawa Timur', lat: -8.1845, lng: 113.6681, tzOffset: 7, tzLabel: 'WIB', aliases: ['jember'] },
  { name: 'Kab. Sumenep', province: 'Jawa Timur', lat: -7.0076, lng: 113.8617, tzOffset: 7, tzLabel: 'WIB', aliases: ['sumenep', 'madura', 'pamekasan'] },
  { name: 'Kota Madiun', province: 'Jawa Timur', lat: -7.6298, lng: 111.5239, tzOffset: 7, tzLabel: 'WIB', aliases: ['madiun'] },

  // Sumatera
  { name: 'Kota Banda Aceh', province: 'Aceh', lat: 5.5483, lng: 95.3238, tzOffset: 7, tzLabel: 'WIB', aliases: ['aceh', 'banda aceh'] },
  { name: 'Kota Lhokseumawe', province: 'Aceh', lat: 5.1801, lng: 97.1507, tzOffset: 7, tzLabel: 'WIB', aliases: ['lhokseumawe'] },
  { name: 'Kota Medan', province: 'Sumatera Utara', lat: 3.5952, lng: 98.6722, tzOffset: 7, tzLabel: 'WIB', aliases: ['medan', 'deli serdang'] },
  { name: 'Kota Pematangsiantar', province: 'Sumatera Utara', lat: 2.9595, lng: 99.0687, tzOffset: 7, tzLabel: 'WIB', aliases: ['siantar', 'pematangsiantar'] },
  { name: 'Kota Padang', province: 'Sumatera Barat', lat: -0.9471, lng: 100.4172, tzOffset: 7, tzLabel: 'WIB', aliases: ['padang'] },
  { name: 'Kota Bukittinggi', province: 'Sumatera Barat', lat: -0.3056, lng: 100.3692, tzOffset: 7, tzLabel: 'WIB', aliases: ['bukittinggi'] },
  { name: 'Kota Pekanbaru', province: 'Riau', lat: 0.5071, lng: 101.4478, tzOffset: 7, tzLabel: 'WIB', aliases: ['pekanbaru', 'riau'] },
  { name: 'Kota Batam', province: 'Kepulauan Riau', lat: 1.0456, lng: 104.0305, tzOffset: 7, tzLabel: 'WIB', aliases: ['batam'] },
  { name: 'Kota Tanjungpinang', province: 'Kepulauan Riau', lat: 0.9188, lng: 104.4553, tzOffset: 7, tzLabel: 'WIB', aliases: ['tanjungpinang'] },
  { name: 'Kota Jambi', province: 'Jambi', lat: -1.6101, lng: 103.6131, tzOffset: 7, tzLabel: 'WIB', aliases: ['jambi'] },
  { name: 'Kota Palembang', province: 'Sumatera Selatan', lat: -2.9761, lng: 104.7754, tzOffset: 7, tzLabel: 'WIB', aliases: ['palembang'] },
  { name: 'Kota Bengkulu', province: 'Bengkulu', lat: -3.7928, lng: 102.2608, tzOffset: 7, tzLabel: 'WIB', aliases: ['bengkulu'] },
  { name: 'Kota Bandar Lampung', province: 'Lampung', lat: -5.4292, lng: 105.261, tzOffset: 7, tzLabel: 'WIB', aliases: ['lampung', 'bandar lampung'] },
  { name: 'Kota Pangkalpinang', province: 'Bangka Belitung', lat: -2.1316, lng: 106.1169, tzOffset: 7, tzLabel: 'WIB', aliases: ['pangkalpinang', 'bangka'] },

  // Bali & NTT
  { name: 'Kota Denpasar', province: 'Bali', lat: -8.6705, lng: 115.2126, tzOffset: 8, tzLabel: 'WITA', aliases: ['denpasar', 'bali', 'badung'] },
  { name: 'Kab. Buleleng', province: 'Bali', lat: -8.112, lng: 115.0882, tzOffset: 8, tzLabel: 'WITA', aliases: ['singaraja', 'buleleng'] },
  { name: 'Kota Kupang', province: 'Nusa Tenggara Timur', lat: -10.1772, lng: 123.607, tzOffset: 8, tzLabel: 'WITA', aliases: ['kupang'] },
  { name: 'Kab. Manggarai Barat', province: 'Nusa Tenggara Timur', lat: -8.4964, lng: 119.8877, tzOffset: 8, tzLabel: 'WITA', aliases: ['labuan bajo', 'manggarai barat'] },

  // Kalimantan
  { name: 'Kota Pontianak', province: 'Kalimantan Barat', lat: -0.0263, lng: 109.3425, tzOffset: 7, tzLabel: 'WIB', aliases: ['pontianak'] },
  { name: 'Kota Singkawang', province: 'Kalimantan Barat', lat: 0.9092, lng: 108.9846, tzOffset: 7, tzLabel: 'WIB', aliases: ['singkawang'] },
  { name: 'Kota Palangka Raya', province: 'Kalimantan Tengah', lat: -2.2161, lng: 113.9139, tzOffset: 7, tzLabel: 'WIB', aliases: ['palangkaraya', 'palangka raya'] },
  { name: 'Kota Banjarmasin', province: 'Kalimantan Selatan', lat: -3.3194, lng: 114.5908, tzOffset: 8, tzLabel: 'WITA', aliases: ['banjarmasin', 'martapura', 'banjarbaru'] },
  { name: 'Kota Samarinda', province: 'Kalimantan Timur', lat: -0.5022, lng: 117.1536, tzOffset: 8, tzLabel: 'WITA', aliases: ['samarinda'] },
  { name: 'Kota Balikpapan', province: 'Kalimantan Timur', lat: -1.2379, lng: 116.8529, tzOffset: 8, tzLabel: 'WITA', aliases: ['balikpapan', 'ikn', 'nusantara'] },
  { name: 'Kota Tarakan', province: 'Kalimantan Utara', lat: 3.3, lng: 117.6333, tzOffset: 8, tzLabel: 'WITA', aliases: ['tarakan'] },

  // Sulawesi
  { name: 'Kota Makassar', province: 'Sulawesi Selatan', lat: -5.1477, lng: 119.4327, tzOffset: 8, tzLabel: 'WITA', aliases: ['makassar', 'gowa'] },
  { name: 'Kota Parepare', province: 'Sulawesi Selatan', lat: -4.0167, lng: 119.6236, tzOffset: 8, tzLabel: 'WITA', aliases: ['parepare'] },
  { name: 'Kota Palu', province: 'Sulawesi Tengah', lat: -0.8917, lng: 119.8707, tzOffset: 8, tzLabel: 'WITA', aliases: ['palu'] },
  { name: 'Kota Kendari', province: 'Sulawesi Tenggara', lat: -3.9985, lng: 122.5129, tzOffset: 8, tzLabel: 'WITA', aliases: ['kendari'] },
  { name: 'Kota Manado', province: 'Sulawesi Utara', lat: 1.4748, lng: 124.8421, tzOffset: 8, tzLabel: 'WITA', aliases: ['manado'] },
  { name: 'Kota Gorontalo', province: 'Gorontalo', lat: 0.5435, lng: 123.0568, tzOffset: 8, tzLabel: 'WITA', aliases: ['gorontalo'] },
  { name: 'Kab. Mamuju', province: 'Sulawesi Barat', lat: -2.677, lng: 118.8879, tzOffset: 8, tzLabel: 'WITA', aliases: ['mamuju'] },

  // Maluku & Papua
  { name: 'Kota Ambon', province: 'Maluku', lat: -3.6954, lng: 128.1814, tzOffset: 9, tzLabel: 'WIT', aliases: ['ambon'] },
  { name: 'Kota Ternate', province: 'Maluku Utara', lat: 0.7893, lng: 127.3637, tzOffset: 9, tzLabel: 'WIT', aliases: ['ternate'] },
  { name: 'Kota Jayapura', province: 'Papua', lat: -2.5916, lng: 140.669, tzOffset: 9, tzLabel: 'WIT', aliases: ['jayapura'] },
  { name: 'Kota Sorong', province: 'Papua Barat Daya', lat: -0.8762, lng: 131.2558, tzOffset: 9, tzLabel: 'WIT', aliases: ['sorong'] },
  { name: 'Kab. Manokwari', province: 'Papua Barat', lat: -0.8615, lng: 134.062, tzOffset: 9, tzLabel: 'WIT', aliases: ['manokwari'] },
  { name: 'Kab. Merauke', province: 'Papua Selatan', lat: -8.4932, lng: 140.4018, tzOffset: 9, tzLabel: 'WIT', aliases: ['merauke'] },
];

export const DEFAULT_PRAYER_CITY = 'Kab. Lombok Timur';

function normalizeCityQuery(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\b(kabupaten|kab\.?|kota)\b/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function findIndonesianCity(rawQuery: string): IndonesianCityMeta | null {
  const clean = normalizeCityQuery(rawQuery);
  if (!clean) return null;

  for (const city of INDONESIA_CITIES) {
    const cityNorm = normalizeCityQuery(city.name);
    if (cityNorm === clean) return city;
    if (city.aliases?.some((a) => normalizeCityQuery(a) === clean)) return city;
  }

  for (const city of INDONESIA_CITIES) {
    const cityNorm = normalizeCityQuery(city.name);
    if (cityNorm.includes(clean) || clean.includes(cityNorm)) return city;
    if (
      city.aliases?.some((a) => {
        const aliasNorm = normalizeCityQuery(a);
        return aliasNorm.includes(clean) || clean.includes(aliasNorm);
      })
    ) {
      return city;
    }
  }

  return null;
}

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

function fixAngle(a: number): number {
  const res = a - 360 * Math.floor(a / 360);
  return res < 0 ? res + 360 : res;
}

function fixHour(h: number): number {
  const res = h - 24 * Math.floor(h / 24);
  return res < 0 ? res + 24 : res;
}

function julianDate(year: number, month: number, day: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524.5;
}

function formatHourToHHMM(hoursFloat: number): string {
  const normalized = fixHour(hoursFloat + 0.5 / 60);
  const h = Math.floor(normalized);
  const m = Math.floor((normalized - h) * 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function inferTzFromLongitude(lng: number): { tzOffset: 7 | 8 | 9; tzLabel: 'WIB' | 'WITA' | 'WIT' } {
  if (lng >= 125.5) return { tzOffset: 9, tzLabel: 'WIT' };
  if (lng >= 114.5) return { tzOffset: 8, tzLabel: 'WITA' };
  return { tzOffset: 7, tzLabel: 'WIB' };
}

/**
 * Kemenag RI standard astronomical calculation:
 * Fajr = 20 deg, Isha = 18 deg, Asr = Shafi'i (1x shadow), ihtiyat +2 min (-2 min for sunrise).
 */
export function calculateKemenagPrayerTimes(
  cityName: string,
  province: string,
  lat: number,
  lng: number,
  tzOffset: 7 | 8 | 9,
  tzLabel: 'WIB' | 'WITA' | 'WIT',
  now = new Date()
): PrayerScheduleResult {
  const utcMs = now.getTime() + tzOffset * 3600 * 1000;
  const localDate = new Date(utcMs);
  const y = localDate.getUTCFullYear();
  const m = localDate.getUTCMonth() + 1;
  const d = localDate.getUTCDate();

  const jd = julianDate(y, m, d) + 0.5 - tzOffset / 24;
  const days = jd - 2451545.0;

  const g = fixAngle(357.529 + 0.98560028 * days);
  const q = fixAngle(280.459 + 0.98564736 * days);
  const L = fixAngle(q + 1.915 * Math.sin(g * DEG2RAD) + 0.02 * Math.sin(2 * g * DEG2RAD));
  const e = 23.439 - 0.00000036 * days;

  const raRad = Math.atan2(
    Math.cos(e * DEG2RAD) * Math.sin(L * DEG2RAD),
    Math.cos(L * DEG2RAD)
  );
  const raHours = fixHour((raRad * RAD2DEG) / 15);
  const declRad = Math.asin(Math.sin(e * DEG2RAD) * Math.sin(L * DEG2RAD));
  let eqT = q / 15 - raHours;
  if (eqT > 12) eqT -= 24;
  if (eqT < -12) eqT += 24;

  const dhuhr = 12 + tzOffset - lng / 15 - eqT;

  const hourAngleForAltitude = (altDeg: number): number => {
    const cosHA =
      (Math.sin(altDeg * DEG2RAD) - Math.sin(lat * DEG2RAD) * Math.sin(declRad)) /
      (Math.cos(lat * DEG2RAD) * Math.cos(declRad));
    const clamped = Math.max(-1, Math.min(1, cosHA));
    return (Math.acos(clamped) * RAD2DEG) / 15;
  };

  const sunHorizonAlt = -0.8333;
  const asrAltDeg =
    Math.atan(1 / (1 + Math.tan(Math.abs(lat * DEG2RAD - declRad)))) * RAD2DEG;

  const ihtiyat = 2 / 60;
  const subuh = dhuhr - hourAngleForAltitude(-20) + ihtiyat;
  const terbit = dhuhr - hourAngleForAltitude(sunHorizonAlt) - ihtiyat;
  const dzuhur = dhuhr + ihtiyat;
  const ashar = dhuhr + hourAngleForAltitude(asrAltDeg) + ihtiyat;
  const maghrib = dhuhr + hourAngleForAltitude(sunHorizonAlt) + ihtiyat;
  const isya = dhuhr + hourAngleForAltitude(-18) + ihtiyat;

  const dateLabel = new Intl.DateTimeFormat('id-ID', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(localDate);

  return {
    cityName,
    province,
    tzLabel,
    tzOffset,
    dateLabel,
    source: 'kalkulasi_astronomi',
    timings: {
      subuh: formatHourToHHMM(subuh),
      terbit: formatHourToHHMM(terbit),
      dzuhur: formatHourToHHMM(dzuhur),
      ashar: formatHourToHHMM(ashar),
      maghrib: formatHourToHHMM(maghrib),
      isya: formatHourToHHMM(isya),
    },
  };
}

export function getLocalPrayerTimesByCity(cityQuery: string, now = new Date()): PrayerScheduleResult {
  const matched = findIndonesianCity(cityQuery) || findIndonesianCity(DEFAULT_PRAYER_CITY)!;
  return calculateKemenagPrayerTimes(
    matched.name,
    matched.province,
    matched.lat,
    matched.lng,
    matched.tzOffset,
    matched.tzLabel,
    now
  );
}

export async function fetchPrayerTimesForIndonesianCity(
  cityQuery: string,
  isOnline: boolean
): Promise<PrayerScheduleResult> {
  const trimmed = cityQuery.trim() || DEFAULT_PRAYER_CITY;
  const localMatch = findIndonesianCity(trimmed);

  if (!isOnline) {
    if (!localMatch) {
      throw new Error(
        `Kota "${trimmed}" tidak ada di daftar offline. Coba kota/kabupaten utama seperti Lombok Timur, Mataram, Jakarta, Bandung, atau Surabaya.`
      );
    }
    return getLocalPrayerTimesByCity(localMatch.name);
  }

  try {
    const res = await fetch(`/api/prayer-times?city=${encodeURIComponent(trimmed)}`);
    if (res.ok) {
      const data = (await res.json()) as PrayerScheduleResult;
      if (data?.timings?.subuh && data?.cityName) {
        return data;
      }
    }
  } catch {
    // fallback gracefully to local astronomical calculation
  }

  if (localMatch) {
    return getLocalPrayerTimesByCity(localMatch.name);
  }
  throw new Error(
    `Kabupaten/kota "${trimmed}" tidak ditemukan di Indonesia. Periksa ejaan nama daerah Anda.`
  );
}

export function getCurrentCityClockInfo(
  tzOffset: 7 | 8 | 9,
  schedule: PrayerScheduleResult,
  now = new Date()
): {
  currentClock: string;
  nextPrayerKey: 'subuh' | 'dzuhur' | 'ashar' | 'maghrib' | 'isya';
  nextPrayerLabel: string;
  countdownLabel: string;
} {
  const localMs = now.getTime() + tzOffset * 3600 * 1000;
  const local = new Date(localMs);
  const hh = local.getUTCHours();
  const mm = local.getUTCMinutes();
  const ss = local.getUTCSeconds();
  const currentTotalMinutes = hh * 60 + mm + ss / 60;

  const currentClock = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;

  const toMin = (hhmm: string): number => {
    const [hStr, mStr] = hhmm.split(':');
    return Number(hStr || 0) * 60 + Number(mStr || 0);
  };

  const entries: {
    key: 'subuh' | 'dzuhur' | 'ashar' | 'maghrib' | 'isya';
    label: string;
    minutes: number;
  }[] = [
    { key: 'subuh', label: 'Subuh', minutes: toMin(schedule.timings.subuh) },
    { key: 'dzuhur', label: 'Dzuhur', minutes: toMin(schedule.timings.dzuhur) },
    { key: 'ashar', label: 'Ashar', minutes: toMin(schedule.timings.ashar) },
    { key: 'maghrib', label: 'Maghrib', minutes: toMin(schedule.timings.maghrib) },
    { key: 'isya', label: 'Isya', minutes: toMin(schedule.timings.isya) },
  ];

  let chosen = entries[0];
  let diffMin = entries[0].minutes + 24 * 60 - currentTotalMinutes;

  for (const item of entries) {
    if (item.minutes > currentTotalMinutes) {
      chosen = item;
      diffMin = item.minutes - currentTotalMinutes;
      break;
    }
  }

  const wholeMin = Math.max(0, Math.ceil(diffMin));
  const remH = Math.floor(wholeMin / 60);
  const remM = wholeMin % 60;
  const countdownLabel = remH > 0 ? `${remH}j ${remM}m` : `${remM} menit`;

  return {
    currentClock,
    nextPrayerKey: chosen.key,
    nextPrayerLabel: chosen.label,
    countdownLabel,
  };
}
