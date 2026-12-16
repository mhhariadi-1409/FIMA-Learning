export type VoiceMode = 'standar' | 'pelan' | 'ringkas';

export type GeminiVoiceName = 'Kore' | 'Zephyr' | 'Puck' | 'Charon';

export interface VoicePersona {
  id: GeminiVoiceName;
  label: string;
  roleDesc: string;
}

export const VOICE_PERSONAS: VoicePersona[] = [
  { id: 'Kore', label: 'Ibu Sari', roleDesc: 'Hangat & Jelas' },
  { id: 'Zephyr', label: 'Kak Nadia', roleDesc: 'Tenang & Runtut' },
  { id: 'Puck', label: 'Kak Raka', roleDesc: 'Ramah & Semangat' },
  { id: 'Charon', label: 'Pak Dimas', roleDesc: 'Tegas & Teduh' },
];

export interface VoiceModeConfig {
  id: VoiceMode;
  label: string;
  shortLabel: string;
  speechRate: number;
  pitch: number;
  pauseMs: number;
  pauseMultiplier: number;
  timelineMultiplier: number;
}

export const VOICE_MODE_CONFIGS: Record<VoiceMode, VoiceModeConfig> = {
  standar: {
    id: 'standar',
    label: 'Standar (Alami & Jelas)',
    shortLabel: 'Mode Standar',
    speechRate: 0.94,
    pitch: 1.03,
    pauseMs: 320,
    pauseMultiplier: 1.0,
    timelineMultiplier: 1.0,
  },
  pelan: {
    id: 'pelan',
    label: 'Pelan (Jeda Lebih Lama)',
    shortLabel: 'Mode Pelan',
    speechRate: 0.83,
    pitch: 1.02,
    pauseMs: 460,
    pauseMultiplier: 1.38,
    timelineMultiplier: 0.85,
  },
  ringkas: {
    id: 'ringkas',
    label: 'Ringkas (Lebih Cepat)',
    shortLabel: 'Mode Ringkas',
    speechRate: 1.08,
    pitch: 1.03,
    pauseMs: 210,
    pauseMultiplier: 0.72,
    timelineMultiplier: 1.18,
  },
};

export interface SemanticVoiceChunk {
  text: string;
  pauseAfterMs: number;
  pauseReason: 'klausa' | 'transisi' | 'konsep' | 'kalimat';
}

function readBalancedGroup(input: string, openBraceIndex: number): { content: string; endIndex: number } | null {
  if (input[openBraceIndex] !== '{') return null;
  let depth = 0;
  for (let i = openBraceIndex; i < input.length; i++) {
    if (input[i] === '{') depth += 1;
    else if (input[i] === '}') {
      depth -= 1;
      if (depth === 0) {
        return {
          content: input.slice(openBraceIndex + 1, i),
          endIndex: i,
        };
      }
    }
  }
  return null;
}

function replaceLatexFractions(input: string): string {
  let text = input;
  const fracRegex = /\\(?:d|t)?frac\s*\{/;
  let guard = 0;

  while (guard++ < 30) {
    const match = fracRegex.exec(text);
    if (!match) break;

    const firstOpen = match.index + match[0].length - 1;
    const numGroup = readBalancedGroup(text, firstOpen);
    if (!numGroup) break;

    let secondOpen = numGroup.endIndex + 1;
    while (secondOpen < text.length && /\s/.test(text[secondOpen])) {
      secondOpen += 1;
    }
    const denGroup = readBalancedGroup(text, secondOpen);
    if (!denGroup) break;

    const numSpoken = replaceLatexFractions(numGroup.content).trim();
    const denSpoken = replaceLatexFractions(denGroup.content).trim();
    const replacement = ` ${numSpoken} per ${denSpoken} `;

    text = text.slice(0, match.index) + replacement + text.slice(denGroup.endIndex + 1);
  }

  return text;
}

/**
 * Converts LaTeX, units, math operators, and equations into clear, natural
 * standard Indonesian speech so narrators pronounce formulas accurately.
 */
export function toSpokenIndonesian(raw: string): string {
  if (!raw) return '';

  let s = raw
    // Strip KaTeX delimiters
    .replace(/\$\$/g, ' ')
    .replace(/\$/g, ' ');

  // Convert balanced-brace \frac, \dfrac, \tfrac first so nested \sqrt inside fractions works cleanly
  s = replaceLatexFractions(s);

  // Normalize common LaTeX text wrappers before converting units/exponents
  for (let i = 0; i < 3; i++) {
    s = s.replace(/\\(?:text|mathrm|mathbf|operatorname)\{([^{}]+)\}/g, ' $1 ');
  }

  // Normalize temperature & degree symbols first
  s = s
    .replace(/\^?\\circ\s*C\b/g, ' derajat Celsius ')
    .replace(/\^?\\circ\s*F\b/g, ' derajat Fahrenheit ')
    .replace(/°\s*C\b/g, ' derajat Celsius ')
    .replace(/°\s*F\b/g, ' derajat Fahrenheit ')
    .replace(/\^\\circ/g, ' derajat ')
    .replace(/\\circ/g, ' derajat ')
    .replace(/°/g, ' derajat ');

  // Convert scientific units before generic exponents/slashes
  s = s
    .replace(/\bkm\/jam\b/gi, ' kilometer per jam ')
    .replace(/\bm\/s\^2\b/gi, ' meter per sekon kuadrat ')
    .replace(/\bm\/s\b/gi, ' meter per sekon ')
    .replace(/\bkg\/m\^3\b/gi, ' kilogram per meter kubik ')
    .replace(/\bg\/cm\^3\b/gi, ' gram per sentimeter kubik ')
    .replace(/\bmm\^2\b/gi, ' milimeter persegi ')
    .replace(/\bcm\^2\b/gi, ' sentimeter persegi ')
    .replace(/\bdm\^2\b/gi, ' desimeter persegi ')
    .replace(/\bm\^2\b/gi, ' meter persegi ')
    .replace(/\bkm\^2\b/gi, ' kilometer persegi ')
    .replace(/\bmm\^3\b/gi, ' milimeter kubik ')
    .replace(/\bcm\^3\b/gi, ' sentimeter kubik ')
    .replace(/\bdm\^3\b/gi, ' desimeter kubik ')
    .replace(/\bm\^3\b/gi, ' meter kubik ')
    .replace(/\bN\/m\^2\b/gi, ' newton per meter persegi ')
    .replace(/\bJ\/kg\b/gi, ' joule per kilogram ');

  // Convert roots
  s = s
    .replace(/\\sqrt\[([^\]]+)\]\{([^{}]+)\}/g, ' akar pangkat $1 dari $2 ')
    .replace(/\\sqrt\{([^{}]+)\}/g, ' akar kuadrat dari $1 ')
    .replace(/\\sqrt\s+([a-zA-Z0-9]+)/g, ' akar kuadrat dari $1 ');

  // Convert LaTeX symbols & Greek letters (longer tokens before shorter prefixes!)
  s = s
    .replace(/\\qquad|\\quad|\\,|\\;|\\:/g, ' ')
    .replace(/\\times/g, ' dikali ')
    .replace(/\\cdot/g, ' dikali ')
    .replace(/\\div/g, ' dibagi ')
    .replace(/\\pm/g, ' plus minus ')
    .replace(/\\approx/g, ' kira-kira sama dengan ')
    .replace(/\\leq|\\le/g, ' kurang dari atau sama dengan ')
    .replace(/\\geq|\\ge/g, ' lebih dari atau sama dengan ')
    .replace(/\\neq/g, ' tidak sama dengan ')
    .replace(/\\iff|\\Leftrightarrow/g, ' jika dan hanya jika ')
    .replace(/\\implies|\\Rightarrow/g, ', maka ')
    .replace(/\\rightarrow|\\to/g, ' menjadi ')
    .replace(/\\triangle/g, ' segitiga ')
    .replace(/\\angle/g, ' sudut ')
    .replace(/\\perp/g, ' tegak lurus ')
    .replace(/\\parallel/g, ' sejajar ')
    .replace(/\\cong/g, ' kongruen dengan ')
    .replace(/\\sim/g, ' sebangun dengan ')
    .replace(/\\cup/g, ' gabungan ')
    .replace(/\\cap/g, ' irisan ')
    .replace(/\\in/g, ' anggota ')
    .replace(/\\propto/g, ' sebanding dengan ')
    .replace(/\\bar\{([^{}]+)\}|\\overline\{([^{}]+)\}/g, ' rata-rata $1$2 ')
    .replace(/\\Delta/g, ' delta ')
    .replace(/\\Sigma|\\sum/g, ' jumlah ')
    .replace(/\\Omega/g, ' ohm ')
    .replace(/\\pi/g, ' pi ')
    .replace(/\\alpha/g, ' alfa ')
    .replace(/\\beta/g, ' beta ')
    .replace(/\\gamma/g, ' gama ')
    .replace(/\\theta/g, ' teta ')
    .replace(/\\rho/g, ' massa jenis ')
    .replace(/\\lambda/g, ' panjang gelombang ')
    .replace(/\\ldots|\\cdots|\\dots/g, ' dan seterusnya ')
    .replace(/\\%|%/g, ' persen ');

  // Convert Unicode math symbols
  s = s
    .replace(/×/g, ' dikali ')
    .replace(/÷/g, ' dibagi ')
    .replace(/±/g, ' plus minus ')
    .replace(/≈/g, ' kira-kira sama dengan ')
    .replace(/≤/g, ' kurang dari atau sama dengan ')
    .replace(/≥/g, ' lebih dari atau sama dengan ')
    .replace(/≠/g, ' tidak sama dengan ')
    .replace(/→/g, ' menuju ')
    .replace(/⇒/g, ', maka ');

  // Convert exponents (negative, numeric, braced, and single char)
  s = s
    .replace(/\^\{-([0-9]+)\}/g, ' pangkat negatif $1 ')
    .replace(/\^\{2\}|\^2/g, ' kuadrat ')
    .replace(/\^\{3\}|\^3/g, ' pangkat tiga ')
    .replace(/\^\{([^{}]+)\}/g, ' pangkat $1 ')
    .replace(/\^([a-zA-Z0-9]+)/g, ' pangkat $1 ');

  // Convert subscripts cleanly (e.g. V_{tabung} -> V tabung, Q_1 -> Q 1)
  s = s
    .replace(/_\{([^{}]+)\}/g, ' $1 ')
    .replace(/_([a-zA-Z0-9]+)/g, ' $1 ');

  // Convert plain numeric fractions like 1/2 or 3/4
  s = s.replace(/\b(\d+)\s*\/\s*(\d+)\b/g, '$1 per $2');

  // Convert ratios like "2 : 3" or "2:3" without misinterpreting prose colons like "kelipatan 3: 3..."
  s = s
    .replace(/\b(\d+)\s+:\s+(\d+)\b/g, '$1 banding $2')
    .replace(/\b(\d+):(\d+)\b/g, '$1 banding $2');

  // Convert common comparison/math operators
  s = s
    .replace(/=/g, ' sama dengan ')
    .replace(/\+/g, ' ditambah ')
    .replace(/</g, ' kurang dari ')
    .replace(/>/g, ' lebih dari ');

  // Convert binary subtraction BEFORE unary negatives so "120 - 8" reads "120 dikurangi 8",
  // while preserving Indonesian hyphenated words (e.g. "langkah-langkah", "rata-rata").
  for (let i = 0; i < 2; i++) {
    s = s
      .replace(/(\d|\)|kuadrat|tiga|\b[a-zA-Z])\s+-\s+(\d|[a-zA-Z(])/g, '$1 dikurangi $2')
      .replace(/(\d|\))\s*-\s*([a-zA-Z0-9(])/g, '$1 dikurangi $2');
  }

  // Convert remaining unary negative signs (e.g. "-8", "(-5)", "sama dengan -12")
  s = s.replace(/(^|[(=,\s])-\s*(\d+(?:[.,]\d+)?|[a-zA-Z]\b)/g, '$1negatif $2');

  // Separate coefficient and algebra variables like 2x, 3y, 4z for crisp TTS pronunciation
  s = s.replace(/(\d)([xyz])\b/g, '$1 $2');

  // Clean up remaining LaTeX braces, backslashes, and spacing
  s = s
    .replace(/[\\{}]/g, ' ')
    .replace(/–|—/g, ' sampai ')
    .replace(/\s+([.,!?;:])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

  return s;
}

/**
 * Splits spoken text into meaning-based semantic chunks with explicit pauses:
 * - Colon concept reveals (`Langkah 1:`, `Artinya:`, `Rumusnya:`) -> medium conceptual pause
 * - Discourse transitions (`Jadi,`, `Oleh karena itu,`, `, sehingga`, `, karena`) -> transitional pause
 * - Long clause commas / semicolons -> brief breath pause
 * - End of sentences (`.`, `!`, `?`) -> reflective pause for student comprehension
 */
export function splitSemanticVoiceChunks(
  text: string,
  mode: VoiceMode = 'standar'
): SemanticVoiceChunk[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];

  const mult = VOICE_MODE_CONFIGS[mode].pauseMultiplier;
  const sentences = cleaned.split(/(?<=[.!?])\s+(?=[A-Za-z0-9(])/);
  const result: SemanticVoiceChunk[] = [];

  for (const rawSentence of sentences) {
    const sentence = rawSentence.trim();
    if (!sentence) continue;

    // Split by colons (concept introducer), semicolons, and meaningful clause transitions
    const marked = sentence
      .replace(/:\s+/g, ':||KONSEP||')
      .replace(/;\s+/g, ';||KONSEP||')
      .replace(/\s*—\s*/g, ',||TRANSISI||')
      .replace(
        /,\s+(?=(sehingga|karena|maka|namun|tetapi|sedangkan|artinya|yaitu|sebab)\b)/gi,
        ',||TRANSISI||'
      );

    const primaryPieces = marked.split(/\|\|(KONSEP|TRANSISI)\|\|/);
    const subSegments: { text: string; reason: SemanticVoiceChunk['pauseReason']; ms: number }[] = [];

    for (let i = 0; i < primaryPieces.length; i += 2) {
      const piece = (primaryPieces[i] || '').trim();
      const markerAfter = primaryPieces[i + 1];
      if (!piece) continue;

      const baseReason: SemanticVoiceChunk['pauseReason'] =
        markerAfter === 'KONSEP'
          ? 'konsep'
          : markerAfter === 'TRANSISI'
          ? 'transisi'
          : 'kalimat';
      const baseMs =
        markerAfter === 'KONSEP' ? 560 : markerAfter === 'TRANSISI' ? 400 : 780;

      // Further break long clause pieces at commas when either side has enough meaning (>= 3 words)
      if (piece.length > 85 && piece.includes(',')) {
        const commaParts = piece.split(/,\s+/);
        let buf = '';
        commaParts.forEach((part, cIdx) => {
          const isLastComma = cIdx === commaParts.length - 1;
          const candidate = buf ? `${buf}, ${part}` : part;
          if (!isLastComma && candidate.split(/\s+/).length >= 5) {
            subSegments.push({
              text: `${candidate},`,
              reason: /^(pertama|kedua|ketiga|jadi|artinya|perhatikan|misalnya|nah|selanjutnya|oleh karena itu)\b/i.test(
                candidate
              )
                ? 'transisi'
                : 'klausa',
              ms: /^(pertama|kedua|ketiga|jadi|artinya|perhatikan|misalnya|nah|selanjutnya|oleh karena itu)\b/i.test(
                candidate
              )
                ? 400
                : 290,
            });
            buf = '';
          } else {
            buf = candidate;
          }
        });
        if (buf) {
          subSegments.push({ text: buf, reason: baseReason, ms: baseMs });
        }
      } else {
        subSegments.push({ text: piece, reason: baseReason, ms: baseMs });
      }
    }

    subSegments.forEach((seg) => {
      result.push({
        text: seg.text,
        pauseAfterMs: Math.round(seg.ms * mult),
        pauseReason: seg.reason,
      });
    });
  }

  return result.length > 0
    ? result
    : [{ text: cleaned, pauseAfterMs: Math.round(760 * mult), pauseReason: 'kalimat' }];
}

/**
 * Legacy string-only segment helper kept compatible across components.
 */
export function splitSpeechSegments(text: string): string[] {
  return splitSemanticVoiceChunks(text, 'standar').map((c) => c.text);
}

/**
 * Formats Indonesian text with semantic breath cues ("...") so neural TTS
 * creates authentic, unhurried pedagogical pauses around colons, transitions,
 * and key concepts without sounding robotic.
 */
export function formatTextWithSemanticPausesForNeuralTTS(
  rawText: string,
  mode: VoiceMode = 'standar'
): string {
  const spoken = toSpokenIndonesian(rawText);
  const chunks = splitSemanticVoiceChunks(spoken, mode);
  if (chunks.length === 0) return spoken;

  return chunks
    .map((chunk, idx) => {
      const isLast = idx === chunks.length - 1;
      if (isLast) return chunk.text;
      if (chunk.pauseReason === 'konsep') {
        return chunk.text.replace(/[:;]?$/, '... ');
      }
      if (chunk.pauseReason === 'transisi') {
        return chunk.text.replace(/,?$/, ', ... ');
      }
      if (chunk.pauseReason === 'kalimat') {
        return chunk.text.endsWith('.') || chunk.text.endsWith('!') || chunk.text.endsWith('?')
          ? `${chunk.text} ... `
          : `${chunk.text}. ... `;
      }
      return chunk.text;
    })
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const ttsAudioUrlCache = new Map<string, string>();
let ttsServerAvailableHint: boolean | null = null;

function base64WavToObjectUrl(base64: string, mimeType: string): string {
  const binary = window.atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType || 'audio/wav' });
  return URL.createObjectURL(blob);
}

export interface NaturalTTSRequest {
  text: string;
  voiceName?: GeminiVoiceName;
  mode?: VoiceMode;
  signal?: AbortSignal;
}

/**
 * Fetches human-quality neural Indonesian voice audio from /api/tts with caching.
 * Returns null gracefully when offline or if the neural TTS key is not configured,
 * allowing callers to fall back seamlessly to the semantic-pause browser speech engine.
 */
export async function requestNaturalGeminiTTS({
  text,
  voiceName = 'Kore',
  mode = 'standar',
  signal,
}: NaturalTTSRequest): Promise<string | null> {
  if (typeof window === 'undefined' || !navigator.onLine) return null;

  const formatted = formatTextWithSemanticPausesForNeuralTTS(text, mode);
  if (!formatted) return null;

  const cacheKey = `${voiceName}|${mode}|${formatted}`;
  const cachedUrl = ttsAudioUrlCache.get(cacheKey);
  if (cachedUrl) return cachedUrl;

  if (ttsServerAvailableHint === false) return null;

  try {
    const res = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: formatted,
        voiceName,
        mode,
      }),
      signal,
    });

    if (!res.ok) {
      if (res.status === 503 || res.status === 404) {
        ttsServerAvailableHint = false;
      }
      return null;
    }

    const data = (await res.json()) as {
      audioBase64?: string;
      mimeType?: string;
    };
    if (!data.audioBase64) return null;

    ttsServerAvailableHint = true;
    const objectUrl = base64WavToObjectUrl(data.audioBase64, data.mimeType || 'audio/wav');
    if (ttsAudioUrlCache.size >= 40) {
      const oldestKey = ttsAudioUrlCache.keys().next().value;
      if (oldestKey) {
        const oldestUrl = ttsAudioUrlCache.get(oldestKey);
        if (oldestUrl) URL.revokeObjectURL(oldestUrl);
        ttsAudioUrlCache.delete(oldestKey);
      }
    }
    ttsAudioUrlCache.set(cacheKey, objectUrl);
    return objectUrl;
  } catch {
    return null;
  }
}

/**
 * Ranks available SpeechSynthesis voices and selects the most natural,
 * non-robotic Indonesian voice (preferring Natural / Online / Google voices).
 */
export function pickBestIndonesianVoice(
  voices: SpeechSynthesisVoice[],
  preferredVoiceURI?: string
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  if (preferredVoiceURI) {
    const exact = voices.find((v) => v.voiceURI === preferredVoiceURI);
    if (exact) return exact;
  }

  const indonesianVoices = voices.filter((v) => {
    const lang = (v.lang || '').toLowerCase();
    const name = (v.name || '').toLowerCase();
    return (
      lang === 'id-id' ||
      lang === 'id_id' ||
      lang.startsWith('id-') ||
      lang === 'id' ||
      name.includes('indonesia')
    );
  });

  if (indonesianVoices.length === 0) return null;

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const name = (v.name || '').toLowerCase();
    const lang = (v.lang || '').toLowerCase();
    let score = 0;

    if (lang === 'id-id' || lang === 'id_id') score += 50;
    if (name.includes('natural')) score += 60;
    if (name.includes('online')) score += 45;
    if (name.includes('google bahasa indonesia')) score += 48;
    if (name.includes('microsoft gadis') || name.includes('microsoft ardi')) score += 44;
    if (name.includes('damayanti') || name.includes('andika')) score += 26;
    if (name.includes('espeak') || name.includes('robot')) score -= 60;
    if (!v.localService) score += 12;
    if (v.default) score += 4;

    return score;
  };

  return [...indonesianVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
}
