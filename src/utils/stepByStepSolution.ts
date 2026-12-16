import { CHAPTER_LESSONS } from '../data/chapterLessons';
import { LEARNING_TOPICS } from '../data/curriculum';
import { QuestionItem } from '../types';

/**
 * Safely splits chained `\implies` or `\Rightarrow` equations inside a single `$ ... $` span
 * when it connects multiple standalone algebraic steps, preserving valid KaTeX `$` pairs.
 */
function expandChainedMathStep(step: string): string[] {
  const dollarMatches = step.match(/\$/g);
  // Only attempt chained split on simple inline `$...$` expressions (no `$$` blocks)
  if (!dollarMatches || dollarMatches.length % 2 !== 0 || step.includes('$$')) {
    return [step];
  }

  const out: string[] = [];
  let remaining = step;

  // Walk `$...$` blocks and split any single inline math span containing `\implies` / `\Rightarrow`
  // into separate sequential steps if it contains >= 2 arrows or long left+right equations.
  const regex = /\$([^$]+)\$/g;
  const parts: string[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let didSplit = false;

  while ((match = regex.exec(remaining)) !== null) {
    const before = remaining.slice(lastIdx, match.index);
    const inner = match[1];
    const arrowTokens = inner.split(/\s*(?:\\implies|\\Rightarrow)\s*/);
    if (arrowTokens.length >= 2 && arrowTokens.every((t) => t.trim().length > 0)) {
      // First chunk combines leading text with first math equation
      const firstPiece = `${before}$${arrowTokens[0].trim()}$`.trim();
      if (firstPiece) parts.push(firstPiece);
      for (let k = 1; k < arrowTokens.length - 1; k++) {
        parts.push(`Diperoleh: $${arrowTokens[k].trim()}$`);
      }
      // Last arrow stays attached to any trailing text after `$...$`
      const afterStart = match.index + match[0].length;
      const tailSlice = remaining.slice(afterStart);
      if (!tailSlice.includes('$')) {
        const lastPiece = `Sehingga: $${arrowTokens[arrowTokens.length - 1].trim()}$${tailSlice}`.trim();
        if (lastPiece) parts.push(lastPiece);
        lastIdx = remaining.length;
      } else {
        parts.push(`Sehingga: $${arrowTokens[arrowTokens.length - 1].trim()}$`);
        lastIdx = afterStart;
      }
      didSplit = true;
    } else {
      parts.push(remaining.slice(lastIdx, match.index + match[0].length));
      lastIdx = match.index + match[0].length;
    }
  }

  if (!didSplit) return [step];
  if (lastIdx < remaining.length) {
    const tail = remaining.slice(lastIdx).trim();
    if (tail) {
      if (parts.length > 0) {
        parts[parts.length - 1] = `${parts[parts.length - 1]} ${tail}`.trim();
      } else {
        parts.push(tail);
      }
    }
  }

  for (const p of parts) {
    const cleaned = p.trim();
    if (cleaned) out.push(cleaned);
  }
  return out.length > 0 ? out : [step];
}

/**
 * Safely splits a KaTeX-containing explanation string into clear sequential steps
 * without breaking inside `$ ... $` / `$$ ... $$` math spans or decimal numbers.
 */
export function splitExplanationIntoSteps(text: string): string[] {
  const clean = text.trim();
  if (!clean) return [];

  const rawSteps: string[] = [];
  let current = '';
  let inMath = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (ch === '$') {
      inMath = !inMath;
      current += ch;
      continue;
    }
    current += ch;

    if (!inMath && (ch === '.' || ch === ';')) {
      const prev = clean[i - 1] || '';
      const next = clean[i + 1] || '';
      const isDecimal = ch === '.' && /\d/.test(prev) && /\d/.test(next);
      const isAbbr =
        ch === '.' &&
        (clean.slice(Math.max(0, i - 2), i + 1) === 'Rp.' ||
          clean.slice(Math.max(0, i - 3), i + 1) === 'dst.' ||
          clean.slice(Math.max(0, i - 3), i + 1) === 'dll.');
      if (!isDecimal && !isAbbr && (!next || next === ' ')) {
        const trimmed = current.trim().replace(/;$/, '.');
        if (trimmed.length > 0) {
          rawSteps.push(trimmed);
          current = '';
        }
      }
    }
  }

  if (current.trim().length > 0) {
    rawSteps.push(current.trim());
  }

  // Expand arrow chains (` → ` outside math or `\implies` / `\Rightarrow` inside simple inline math)
  const expanded: string[] = [];
  for (const step of rawSteps) {
    if (step.includes(' → ')) {
      let buf = '';
      let mathFlag = false;
      const arrowParts: string[] = [];
      for (let i = 0; i < step.length; i++) {
        if (step[i] === '$') mathFlag = !mathFlag;
        if (!mathFlag && step.slice(i, i + 3) === ' → ') {
          if (buf.trim()) arrowParts.push(buf.trim());
          buf = '';
          i += 2;
          continue;
        }
        buf += step[i];
      }
      if (buf.trim()) arrowParts.push(buf.trim());
      for (const ap of arrowParts) {
        expanded.push(...expandChainedMathStep(ap));
      }
    } else {
      expanded.push(...expandChainedMathStep(step));
    }
  }

  return expanded.length > 0 ? expanded : [clean];
}

export interface StructuredSolution {
  identifiedFocus: string;
  conceptsToRemember: string[];
  formulaLatex?: string;
  steps: string[];
  finalConclusion: string;
  selfCheckTip: string;
}

export function buildStructuredSolution(q: QuestionItem): StructuredSolution {
  const letters = ['A', 'B', 'C', 'D'];
  const steps = splitExplanationIntoSteps(q.explanation);

  const topic = LEARNING_TOPICS.find((t) => t.id === q.topicId);
  const lessonPlan = CHAPTER_LESSONS[q.topicId];

  const conceptsToRemember: string[] = [];
  const pushUnique = (item?: string) => {
    const clean = item?.trim();
    if (!clean) return;
    if (!conceptsToRemember.some((existing) => existing.toLowerCase() === clean.toLowerCase())) {
      conceptsToRemember.push(clean);
    }
  };

  // 1. Prasyarat utama dari soal ini
  pushUnique(`Bekal Prasyarat: ${q.relatedBasic}`);

  // 2. Pengingat aturan/konsep inti bab dari ahli materi
  if (topic?.quickPoints && topic.quickPoints.length > 0) {
    // Pick the quickPoint with highest keyword overlap to the question/subtopic, fallback to first
    const queryWords = `${q.subtopic} ${q.question} ${q.relatedBasic}`
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 3);
    let bestPoint = topic.quickPoints[0];
    let bestScore = -1;
    for (const pt of topic.quickPoints) {
      const lower = pt.toLowerCase();
      const score = queryWords.reduce((acc, w) => (lower.includes(w) ? acc + 1 : acc), 0);
      if (score > bestScore) {
        bestScore = score;
        bestPoint = pt;
      }
    }
    pushUnique(`Aturan Penting Bab: ${bestPoint}`);
  } else if (lessonPlan?.prerequisiteSummary) {
    pushUnique(`Konsep Acuan: ${lessonPlan.prerequisiteSummary}`);
  }

  // 3. Pengingat ketelitian / jebakan umum agar siswa ingat saat mengerjakan mandiri
  pushUnique(`Ingat Trik Konsep: ${q.conceptTip}`);

  return {
    identifiedFocus: `Subtopik "${q.subtopic}" — baca data yang diketahui pada soal lalu pilih konsep yang sesuai sebelum mulai menghitung.`,
    conceptsToRemember,
    formulaLatex: q.formula,
    steps,
    finalConclusion: `Pilihan ${letters[q.correctIndex]}. ${q.options[q.correctIndex]}`,
    selfCheckTip: q.conceptTip,
  };
}
