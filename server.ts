import 'dotenv/config';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { GoogleGenAI } from '@google/genai';
import {
  calculateKemenagPrayerTimes,
  DEFAULT_PRAYER_CITY,
  findIndonesianCity,
  inferTzFromLongitude,
} from './src/utils/prayerTimes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const COUNTRY_NAME_MAP: Record<string, string> = {
  ID: 'Indonesia',
  MY: 'Malaysia',
  SG: 'Singapura',
  BN: 'Brunei Darussalam',
  SA: 'Arab Saudi',
  AE: 'Uni Emirat Arab',
  EG: 'Mesir',
  TR: 'Turki',
  JP: 'Jepang',
  KR: 'Korea Selatan',
  AU: 'Australia',
  US: 'Amerika Serikat',
  GB: 'Inggris',
  NL: 'Belanda',
  DE: 'Jerman',
  FR: 'Prancis',
  CA: 'Kanada',
  IN: 'India',
  TH: 'Thailand',
  PH: 'Filipina',
  XX: 'Wilayah Lainnya',
};

function resolveCountryFromTimezone(tz: string): string {
  const lower = tz.toLowerCase();
  if (
    lower.includes('jakarta') ||
    lower.includes('makassar') ||
    lower.includes('jayapura') ||
    lower.includes('pontianak')
  ) {
    return 'ID';
  }
  if (lower.includes('kuala_lumpur') || lower.includes('kuching')) return 'MY';
  if (lower.includes('singapore')) return 'SG';
  if (lower.includes('brunei')) return 'BN';
  if (lower.includes('riyadh')) return 'SA';
  if (lower.includes('dubai')) return 'AE';
  if (lower.includes('cairo')) return 'EG';
  if (lower.includes('istanbul')) return 'TR';
  if (lower.includes('tokyo')) return 'JP';
  if (lower.includes('seoul')) return 'KR';
  if (lower.includes('sydney') || lower.includes('melbourne') || lower.includes('perth')) return 'AU';
  if (lower.includes('america/')) return 'US';
  if (lower.includes('europe/london')) return 'GB';
  return 'ID';
}

// Dedicated v1beta Gemini client for Text-to-Speech (speechMetadata & speechConfig require v1beta)
const apiKey = (process.env.GEMINI_API_KEY || '').trim();
const ttsAi = apiKey
  ? new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

const ALLOWED_VOICES = new Set(['Kore', 'Puck', 'Zephyr', 'Charon', 'Fenrir']);

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  const httpServer = http.createServer(app);
  app.use(express.json({ limit: '1mb' }));

  // Dynamic robots.txt & sitemap.xml for Google Search Indexing
  app.get('/robots.txt', (req, res) => {
    const baseUrl =
      (process.env.APP_URL || '').trim().replace(/\/$/, '') ||
      `${req.protocol}://${req.get('host')}`;
    res.type('text/plain; charset=utf-8');
    res.send(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl =
      (process.env.APP_URL || '').trim().replace(/\/$/, '') ||
      `${req.protocol}://${req.get('host')}`;
    const today = new Date().toISOString().slice(0, 10);
    const urls = [
      { loc: `${baseUrl}/`, priority: '1.0', changefreq: 'daily' },
      { loc: `${baseUrl}/?tab=materi`, priority: '0.95', changefreq: 'weekly' },
      { loc: `${baseUrl}/?tab=simulasi`, priority: '0.9', changefreq: 'weekly' },
      { loc: `${baseUrl}/?tab=relasi`, priority: '0.85', changefreq: 'weekly' },
      { loc: `${baseUrl}/?tab=glosarium`, priority: '0.85', changefreq: 'weekly' },
      { loc: `${baseUrl}/?tab=analitik`, priority: '0.8', changefreq: 'weekly' },
      { loc: `${baseUrl}/?tab=peringkat`, priority: '0.75', changefreq: 'daily' },
      { loc: `${baseUrl}/?tab=esurvey`, priority: '0.75', changefreq: 'weekly' },
      { loc: `${baseUrl}/?tab=donasi`, priority: '0.7', changefreq: 'monthly' },
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
    res.type('application/xml; charset=utf-8');
    res.send(xml);
  });

  // Visitor country detection endpoint (privacy-safe country code only, no IP stored)
  app.get('/api/visitor-geo', (req, res) => {
    const headerCandidates = [
      req.headers['x-appengine-country'],
      req.headers['cf-ipcountry'],
      req.headers['x-vercel-ip-country'],
      req.headers['x-country-code'],
    ];
    let code = '';
    for (const h of headerCandidates) {
      if (typeof h === 'string') {
        const clean = h.trim().toUpperCase();
        if (/^[A-Z]{2}$/.test(clean) && clean !== 'ZZ' && clean !== 'T1') {
          code = clean;
          break;
        }
      }
    }

    if (!code) {
      const tz = typeof req.query.tz === 'string' ? req.query.tz : '';
      code = resolveCountryFromTimezone(tz);
    }

    const countryName = COUNTRY_NAME_MAP[code] || `Negara (${code})`;
    res.json({ countryCode: code, countryName });
  });

  // Automatic Indonesian Prayer Schedule endpoint (supports all kota & kabupaten)
  app.get('/api/prayer-times', async (req, res) => {
    const rawCity =
      typeof req.query.city === 'string' && req.query.city.trim()
        ? req.query.city.trim().slice(0, 80)
        : DEFAULT_PRAYER_CITY;

    const knownCity = findIndonesianCity(rawCity);
    let targetName = knownCity ? knownCity.name : rawCity;
    let targetProvince = knownCity ? knownCity.province : 'Indonesia';
    let targetLat = knownCity?.lat;
    let targetLng = knownCity?.lng;
    let targetTzOffset = knownCity?.tzOffset;
    let targetTzLabel = knownCity?.tzLabel;

    // If not in offline dictionary, try geocoding specifically in Indonesia (countryCode=ID)
    if (!knownCity) {
      try {
        const cleanGeoQuery = rawCity.replace(/\b(kabupaten|kab\.?|kota)\b/gi, '').trim() || rawCity;
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            cleanGeoQuery
          )}&count=3&language=id&countryCode=ID`,
          { signal: AbortSignal.timeout(2500) }
        );
        if (geoRes.ok) {
          const geoJson = (await geoRes.json()) as {
            results?: Array<{
              name?: string;
              admin1?: string;
              admin2?: string;
              latitude?: number;
              longitude?: number;
            }>;
          };
          const first = geoJson.results?.[0];
          if (first && typeof first.latitude === 'number' && typeof first.longitude === 'number') {
            targetName = first.admin2 || first.name || rawCity;
            targetProvince = first.admin1 || 'Indonesia';
            targetLat = first.latitude;
            targetLng = first.longitude;
            const inferred = inferTzFromLongitude(first.longitude);
            targetTzOffset = inferred.tzOffset;
            targetTzLabel = inferred.tzLabel;
          }
        }
      } catch {
        // ignore external timeout
      }
    }

    if (
      typeof targetLat !== 'number' ||
      typeof targetLng !== 'number' ||
      !targetTzOffset ||
      !targetTzLabel
    ) {
      res.status(404).json({
        error: 'CITY_NOT_FOUND',
        message: `Kabupaten/kota "${rawCity}" tidak ditemukan di Indonesia.`,
      });
      return;
    }

    // Try Aladhan Kemenag RI (method=20) first for official timings, fallback cleanly to astronomical Kemenag formula
    try {
      const aladhanRes = await fetch(
        `https://api.aladhan.com/v1/timings?latitude=${targetLat}&longitude=${targetLng}&method=20`,
        { signal: AbortSignal.timeout(2500) }
      );
      if (aladhanRes.ok) {
        const json = (await aladhanRes.json()) as {
          data?: {
            timings?: {
              Fajr?: string;
              Sunrise?: string;
              Dhuhr?: string;
              Asr?: string;
              Maghrib?: string;
              Isha?: string;
            };
          };
        };
        const t = json.data?.timings;
        if (t?.Fajr && t?.Dhuhr && t?.Asr && t?.Maghrib && t?.Isha) {
          const cleanTime = (s?: string) => (s || '00:00').slice(0, 5);
          const localDate = new Date(Date.now() + targetTzOffset * 3600 * 1000);
          const dateLabel = new Intl.DateTimeFormat('id-ID', {
            weekday: 'short',
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            timeZone: 'UTC',
          }).format(localDate);
          res.json({
            cityName: targetName,
            province: targetProvince,
            tzLabel: targetTzLabel,
            tzOffset: targetTzOffset,
            dateLabel,
            source: 'kemenag_api',
            timings: {
              subuh: cleanTime(t.Fajr),
              terbit: cleanTime(t.Sunrise),
              dzuhur: cleanTime(t.Dhuhr),
              ashar: cleanTime(t.Asr),
              maghrib: cleanTime(t.Maghrib),
              isya: cleanTime(t.Isha),
            },
          });
          return;
        }
      }
    } catch {
      // fallback to astronomical calculation
    }

    res.json(
      calculateKemenagPrayerTimes(
        targetName,
        targetProvince,
        targetLat,
        targetLng,
        targetTzOffset,
        targetTzLabel
      )
    );
  });

  // Natural Indonesian Teacher Voice Over endpoint powered by Gemini 3.8 Flash Lite TTS
  app.post('/api/tts', async (req, res) => {
    if (!ttsAi) {
      res.status(503).json({
        error: 'TTS_UNAVAILABLE',
        message: 'Layanan suara neural belum aktif karena GEMINI_API_KEY belum terpasang.',
      });
      return;
    }

    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    if (!rawText) {
      res.status(400).json({ error: 'INVALID_TEXT', message: 'Teks narasi wajib diisi.' });
      return;
    }

    const boundedText = rawText.slice(0, 2400);
    const requestedVoice = typeof req.body?.voiceName === 'string' ? req.body.voiceName : 'Kore';
    const voiceName = ALLOWED_VOICES.has(requestedVoice) ? requestedVoice : 'Kore';
    const mode = req.body?.mode === 'pelan' || req.body?.mode === 'ringkas' ? req.body.mode : 'standar';

    const styleInstruction =
      mode === 'pelan'
        ? 'Warm, patient Indonesian school teacher speaking gently and unhurriedly to junior high school students. Pause noticeably at commas, colons, ellipses (...), and after every sentence so each math or physics idea is easy to follow. Completely natural human voice, never robotic.'
        : mode === 'ringkas'
        ? 'Friendly, clear, articulate Indonesian STEM tutor speaking at a crisp yet natural conversational pace with brief meaningful pauses between formulas and conclusions. Natural human intonation, never monotone or robotic.'
        : 'Warm, expressive, natural Indonesian math and physics teacher explaining step by step to students. Use clear conversational intonation, emphasize key concepts, and make thoughtful natural pauses according to sentence meaning, commas, colons, and ellipses (...).';

    try {
      const response = await ttsAi.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: boundedText,
                speechMetadata: {
                  style: styleInstruction,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        res.status(502).json({
          error: 'EMPTY_AUDIO',
          message: 'Model TTS tidak mengembalikan data audio.',
        });
        return;
      }

      res.json({
        audioBase64: base64Audio,
        mimeType: 'audio/wav',
        voiceName,
        provider: 'gemini-3.8-flash-lite-tts',
      });
    } catch (err: unknown) {
      const status =
        typeof err === 'object' && err !== null && 'status' in err
          ? Number((err as { status?: number }).status) || 500
          : 500;
      const message =
        err instanceof Error ? err.message : 'Gagal menghasilkan audio voice over.';
      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: 'TTS_GENERATION_FAILED',
        message,
      });
    }
  });

  if (!IS_PROD) {
    // Unregister any previously installed dev-mode Workbox service worker so stale cached HTML never blocks fresh Vite modules
    app.get('/dev-sw.js', (_req, res) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.send(`
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((client) => client.navigate(client.url));
  })());
});
`.trim());
    });

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        watch: null,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`FIMA Learning server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start FIMA Learning server:', err);
  process.exit(1);
});
