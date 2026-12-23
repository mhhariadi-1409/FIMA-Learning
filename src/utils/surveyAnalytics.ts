import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import {
  ESURVEY_CLASSES,
  ESURVEY_DIMENSIONS,
  ESURVEY_GENDERS,
  ESURVEY_HOLIDAY_FREQUENCIES,
  ESURVEY_ITEMS,
  ESURVEY_STUDY_CASE,
  EsurveyClassOption,
  EsurveyDimensionKey,
  EsurveyGender,
  EsurveyHolidayFreq,
  EsurveyItemKey,
} from '../data/esurveyInstrument';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { StudentState } from '../types';

export interface EsurveyLearningStats {
  avgScore: number;
  mathAvgScore: number;
  physicsAvgScore: number;
  quizzesCompleted: number;
  xp: number;
  level: number;
  streakDays: number;
  masteredTopicsCount: number;
  simulationsExploredCount: number;
  totalStudyMinutes: number;
}

export interface EsurveyResponseRecord {
  id: string;
  studyCase: typeof ESURVEY_STUDY_CASE.id;
  respondentClass: EsurveyClassOption;
  gender: EsurveyGender;
  holidayStudyFrequency: EsurveyHolidayFreq;
  itemScores: Record<EsurveyItemKey, number>;
  dimensionScores: Record<EsurveyDimensionKey, number>;
  overallScore: number;
  learningStats: EsurveyLearningStats;
  holidayFeedback: string;
  createdAtIso: string;
}

const PENDING_ESURVEY_STORAGE_KEY = 'fima_pending_esurvey_v1';
const SUBMITTED_FLAG_STORAGE_KEY = 'fima_esurvey_submitted_flag_v1';

const round2 = (n: number) => Math.round(n * 100) / 100;
const clampInt = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, Math.round(Number.isFinite(n) ? n : min)));
const clampNum = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, round2(Number.isFinite(n) ? n : min)));

export function extractLearningStatsFromStudent(student: StudentState): EsurveyLearningStats {
  const mathAttempts = student.attempts.filter((a) => a.subject === 'matematika');
  const physicsAttempts = student.attempts.filter((a) => a.subject === 'fisika');

  const mathAvgScore =
    mathAttempts.length > 0
      ? Math.round(mathAttempts.reduce((s, a) => s + a.score, 0) / mathAttempts.length)
      : 0;
  const physicsAvgScore =
    physicsAttempts.length > 0
      ? Math.round(physicsAttempts.reduce((s, a) => s + a.score, 0) / physicsAttempts.length)
      : 0;

  const masteredTopicsCount = Object.values(student.topicMastery).filter(
    (m) => m.masteryPercent >= 80
  ).length;
  const totalSeconds = student.attempts.reduce((s, a) => s + Math.max(0, a.durationSeconds || 0), 0);
  const totalStudyMinutes = Math.max(
    0,
    Math.round(totalSeconds / 60) + student.simulationsExplored.length * 4
  );

  return {
    avgScore: clampNum(student.avgScore, 0, 100),
    mathAvgScore: clampNum(mathAvgScore, 0, 100),
    physicsAvgScore: clampNum(physicsAvgScore, 0, 100),
    quizzesCompleted: clampInt(student.quizzesCompleted, 0, 100000),
    xp: clampInt(student.xp, 0, 1000000),
    level: clampInt(student.level, 1, 200),
    streakDays: clampInt(student.streakDays, 0, 3650),
    masteredTopicsCount: clampInt(masteredTopicsCount, 0, 100),
    simulationsExploredCount: clampInt(student.simulationsExplored.length, 0, 50),
    totalStudyMinutes: clampInt(totalStudyMinutes, 0, 100000),
  };
}

export function computeDimensionScores(
  itemScores: Record<EsurveyItemKey, number>
): {
  dimensionScores: Record<EsurveyDimensionKey, number>;
  overallScore: number;
} {
  const avg = (keys: EsurveyItemKey[]) =>
    clampNum(keys.reduce((s, k) => s + clampInt(itemScores[k], 1, 5), 0) / keys.length, 1, 5);

  const dimensionScores: Record<EsurveyDimensionKey, number> = {
    pemahamanKonsep: avg(['pk1', 'pk2', 'pk3']),
    berpikirKritis: avg(['bk1', 'bk2', 'bk3']),
    berpikirKreatif: avg(['kr1', 'kr2', 'kr3']),
    literasiNumerasi: avg(['ln1', 'ln2', 'ln3']),
    literasiSains: avg(['ls1', 'ls2', 'ls3']),
  };

  const overallScore = clampNum(
    (dimensionScores.pemahamanKonsep +
      dimensionScores.berpikirKritis +
      dimensionScores.berpikirKreatif +
      dimensionScores.literasiNumerasi +
      dimensionScores.literasiSains) /
      5,
    1,
    5
  );

  return { dimensionScores, overallScore };
}

function loadPendingQueue(): Omit<EsurveyResponseRecord, 'createdAtIso'>[] {
  try {
    const raw = localStorage.getItem(PENDING_ESURVEY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function savePendingQueue(queue: Omit<EsurveyResponseRecord, 'createdAtIso'>[]): void {
  try {
    localStorage.setItem(PENDING_ESURVEY_STORAGE_KEY, JSON.stringify(queue.slice(0, 25)));
  } catch {
    // ignore storage errors
  }
}

export function hasSubmittedEsurveyOnDevice(): boolean {
  try {
    return localStorage.getItem(SUBMITTED_FLAG_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function getPendingEsurveyCount(): number {
  return loadPendingQueue().length;
}

export async function submitEsurveyResponse(input: {
  respondentClass: EsurveyClassOption;
  gender: EsurveyGender;
  holidayStudyFrequency: EsurveyHolidayFreq;
  itemScores: Record<EsurveyItemKey, number>;
  learningStats: EsurveyLearningStats;
  holidayFeedback: string;
  isOffline: boolean;
}): Promise<{ id: string; synced: boolean }> {
  const safeId = `esv_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`.replace(
    /[^a-zA-Z0-9_-]/g,
    '_'
  );

  const sanitizedItems: Record<EsurveyItemKey, number> = {
    pk1: clampInt(input.itemScores.pk1, 1, 5),
    pk2: clampInt(input.itemScores.pk2, 1, 5),
    pk3: clampInt(input.itemScores.pk3, 1, 5),
    bk1: clampInt(input.itemScores.bk1, 1, 5),
    bk2: clampInt(input.itemScores.bk2, 1, 5),
    bk3: clampInt(input.itemScores.bk3, 1, 5),
    kr1: clampInt(input.itemScores.kr1, 1, 5),
    kr2: clampInt(input.itemScores.kr2, 1, 5),
    kr3: clampInt(input.itemScores.kr3, 1, 5),
    ln1: clampInt(input.itemScores.ln1, 1, 5),
    ln2: clampInt(input.itemScores.ln2, 1, 5),
    ln3: clampInt(input.itemScores.ln3, 1, 5),
    ls1: clampInt(input.itemScores.ls1, 1, 5),
    ls2: clampInt(input.itemScores.ls2, 1, 5),
    ls3: clampInt(input.itemScores.ls3, 1, 5),
  };

  const { dimensionScores, overallScore } = computeDimensionScores(sanitizedItems);
  const cleanStats: EsurveyLearningStats = {
    avgScore: clampNum(input.learningStats.avgScore, 0, 100),
    mathAvgScore: clampNum(input.learningStats.mathAvgScore, 0, 100),
    physicsAvgScore: clampNum(input.learningStats.physicsAvgScore, 0, 100),
    quizzesCompleted: clampInt(input.learningStats.quizzesCompleted, 0, 100000),
    xp: clampInt(input.learningStats.xp, 0, 1000000),
    level: clampInt(input.learningStats.level, 1, 200),
    streakDays: clampInt(input.learningStats.streakDays, 0, 3650),
    masteredTopicsCount: clampInt(input.learningStats.masteredTopicsCount, 0, 100),
    simulationsExploredCount: clampInt(input.learningStats.simulationsExploredCount, 0, 50),
    totalStudyMinutes: clampInt(input.learningStats.totalStudyMinutes, 0, 100000),
  };

  const payloadWithoutTimestamp = {
    id: safeId,
    studyCase: ESURVEY_STUDY_CASE.id,
    respondentClass: input.respondentClass,
    gender: input.gender,
    holidayStudyFrequency: input.holidayStudyFrequency,
    itemScores: sanitizedItems,
    dimensionScores,
    overallScore,
    learningStats: cleanStats,
    holidayFeedback: input.holidayFeedback.trim().slice(0, 500),
  };

  try {
    localStorage.setItem(SUBMITTED_FLAG_STORAGE_KEY, 'true');
  } catch {
    // ignore storage errors
  }

  if (input.isOffline) {
    const queue = loadPendingQueue();
    savePendingQueue([...queue, payloadWithoutTimestamp]);
    return { id: safeId, synced: false };
  }

  try {
    await setDoc(doc(db, 'esurveyResponses', safeId), {
      ...payloadWithoutTimestamp,
      createdAt: serverTimestamp(),
    });
    return { id: safeId, synced: true };
  } catch (err) {
    // Only queue if network/offline error; surface permission issues transparently
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.toLowerCase().includes('offline') || msg.toLowerCase().includes('network')) {
      const queue = loadPendingQueue();
      savePendingQueue([...queue, payloadWithoutTimestamp]);
      return { id: safeId, synced: false };
    }
    handleFirestoreError(err, OperationType.CREATE, `esurveyResponses/${safeId}`);
  }
}

export async function syncPendingEsurveySubmissions(): Promise<number> {
  const queue = loadPendingQueue();
  if (queue.length === 0) return 0;

  let syncedCount = 0;
  const remaining: Omit<EsurveyResponseRecord, 'createdAtIso'>[] = [];

  for (const item of queue) {
    try {
      await setDoc(doc(db, 'esurveyResponses', item.id), {
        ...item,
        createdAt: serverTimestamp(),
      });
      syncedCount += 1;
    } catch {
      remaining.push(item);
    }
  }

  savePendingQueue(remaining);
  return syncedCount;
}

export async function fetchAllEsurveyResponsesForSuperAdmin(): Promise<EsurveyResponseRecord[]> {
  try {
    const q = query(
      collection(db, 'esurveyResponses'),
      where('studyCase', '==', ESURVEY_STUDY_CASE.id),
      limit(500)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const createdAtIso = data.createdAt?.toDate
          ? data.createdAt.toDate().toISOString()
          : new Date().toISOString();
        const itemScores = (data.itemScores || {}) as Record<EsurveyItemKey, number>;
        const dimensionScores = (data.dimensionScores || {}) as Record<EsurveyDimensionKey, number>;
        const learningStats = (data.learningStats || {}) as EsurveyLearningStats;
        return {
          id: String(data.id || d.id),
          studyCase: ESURVEY_STUDY_CASE.id,
          respondentClass: (data.respondentClass || 'Kelas VII') as EsurveyClassOption,
          gender: (data.gender || 'Laki-laki') as EsurveyGender,
          holidayStudyFrequency: (data.holidayStudyFrequency || '3-5 hari') as EsurveyHolidayFreq,
          itemScores,
          dimensionScores,
          overallScore: Number(data.overallScore || 0),
          learningStats: {
            avgScore: Number(learningStats.avgScore || 0),
            mathAvgScore: Number(learningStats.mathAvgScore || 0),
            physicsAvgScore: Number(learningStats.physicsAvgScore || 0),
            quizzesCompleted: Number(learningStats.quizzesCompleted || 0),
            xp: Number(learningStats.xp || 0),
            level: Number(learningStats.level || 1),
            streakDays: Number(learningStats.streakDays || 0),
            masteredTopicsCount: Number(learningStats.masteredTopicsCount || 0),
            simulationsExploredCount: Number(learningStats.simulationsExploredCount || 0),
            totalStudyMinutes: Number(learningStats.totalStudyMinutes || 0),
          },
          holidayFeedback: String(data.holidayFeedback || ''),
          createdAtIso,
        };
      })
      .sort((a, b) => new Date(b.createdAtIso).getTime() - new Date(a.createdAtIso).getTime());
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'esurveyResponses');
  }
}

export async function deleteEsurveyResponseForSuperAdmin(responseId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'esurveyResponses', responseId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `esurveyResponses/${responseId}`);
  }
}

// ==================== STATISTICAL ANALYSIS ENGINE ====================

export interface DescriptiveStat {
  mean: number;
  sd: number;
  median: number;
  min: number;
  max: number;
  n: number;
}

export interface DimensionAnalysisResult extends DescriptiveStat {
  key: EsurveyDimensionKey;
  code: string;
  title: string;
  percentAchievement: number;
  categoryLabel: string;
  likertDistribution: Record<1 | 2 | 3 | 4 | 5, number>;
  agreePercent: number;
}

export interface ItemAnalysisResult extends DescriptiveStat {
  key: EsurveyItemKey;
  code: string;
  dimension: EsurveyDimensionKey;
  statement: string;
  aikenV: number;
  agreePercent: number;
  likertCounts: Record<1 | 2 | 3 | 4 | 5, number>;
}

export interface GroupComparisonRow {
  groupLabel: string;
  count: number;
  percentOfTotal: number;
  overallSurveyMean: number;
  dimensionMeans: Record<EsurveyDimensionKey, number>;
  meanWebsiteAvgScore: number;
  meanQuizzesCompleted: number;
  meanSimulationsExplored: number;
}

export interface CorrelationRow {
  id: string;
  metricLabel: string;
  targetLabel: string;
  r: number | null;
  strengthLabel: string;
  directionLabel: string;
}

export interface CohortImpactComparison {
  activeLearnersCount: number;
  earlyStartersCount: number;
  activeSurveyMean: number;
  earlySurveyMean: number;
  activeQuizMean: number;
  earlyQuizMean: number;
  dimensionComparison: {
    key: EsurveyDimensionKey;
    title: string;
    activeMean: number;
    earlyMean: number;
    delta: number;
  }[];
}

export interface EsurveyFullAnalysis {
  totalResponses: number;
  overallSurveyStats: DescriptiveStat & {
    percentAchievement: number;
    categoryLabel: string;
  };
  websiteStatsSummary: {
    activeQuizTakersCount: number;
    meanAvgScore: number;
    meanMathAvgScore: number;
    meanPhysicsAvgScore: number;
    meanQuizzesCompleted: number;
    meanXp: number;
    meanMasteredTopics: number;
    meanSimulationsExplored: number;
    meanStudyMinutes: number;
    meanStreakDays: number;
  };
  dimensions: DimensionAnalysisResult[];
  items: ItemAnalysisResult[];
  byClass: GroupComparisonRow[];
  byGender: GroupComparisonRow[];
  byHolidayFrequency: GroupComparisonRow[];
  correlations: CorrelationRow[];
  cohortImpact: CohortImpactComparison;
  qualitativeFeedbacks: {
    id: string;
    respondentClass: EsurveyClassOption;
    gender: EsurveyGender;
    overallScore: number;
    avgScore: number;
    feedback: string;
    createdAtIso: string;
  }[];
  keyConclusions: string[];
}

export function interpretLikertCategory(mean: number): string {
  if (mean >= 4.21) return 'Sangat Tinggi';
  if (mean >= 3.41) return 'Tinggi';
  if (mean >= 2.61) return 'Cukup';
  if (mean >= 1.81) return 'Rendah';
  return 'Sangat Rendah';
}

function computeDescriptive(values: number[]): DescriptiveStat {
  const n = values.length;
  if (n === 0) {
    return { mean: 0, sd: 0, median: 0, min: 0, max: 0, n: 0 };
  }
  const sorted = [...values].sort((a, b) => a - b);
  const sum = values.reduce((acc, v) => acc + v, 0);
  const mean = sum / n;
  const variance =
    n > 1 ? values.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / (n - 1) : 0;
  const sd = Math.sqrt(variance);
  const mid = Math.floor(n / 2);
  const median = n % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
  return {
    mean: round2(mean),
    sd: round2(sd),
    median: round2(median),
    min: round2(sorted[0]),
    max: round2(sorted[n - 1]),
    n,
  };
}

function computePearsonR(xs: number[], ys: number[]): number | null {
  const n = Math.min(xs.length, ys.length);
  if (n < 3) return null;
  const meanX = xs.reduce((a, b) => a + b, 0) / n;
  const meanY = ys.reduce((a, b) => a + b, 0) / n;
  let num = 0;
  let denX = 0;
  let denY = 0;
  for (let i = 0; i < n; i += 1) {
    const dx = xs[i] - meanX;
    const dy = ys[i] - meanY;
    num += dx * dy;
    denX += dx * dx;
    denY += dy * dy;
  }
  const denom = Math.sqrt(denX * denY);
  if (denom === 0) return null;
  return round2(Math.max(-1, Math.min(1, num / denom)));
}

function interpretCorrelation(r: number | null): { strength: string; direction: string } {
  if (r === null) {
    return {
      strength: 'Belum dapat dihitung (N < 3 atau variansi nol)',
      direction: '-',
    };
  }
  const absR = Math.abs(r);
  const strength =
    absR >= 0.8
      ? 'Sangat Kuat'
      : absR >= 0.6
      ? 'Kuat'
      : absR >= 0.4
      ? 'Sedang'
      : absR >= 0.2
      ? 'Lemah'
      : 'Sangat Lemah';
  const direction = r > 0.05 ? 'Positif (Searah)' : r < -0.05 ? 'Negatif' : 'Netral';
  return { strength, direction };
}

function buildGroupRows<T extends string>(
  responses: EsurveyResponseRecord[],
  labels: T[],
  extractor: (r: EsurveyResponseRecord) => T
): GroupComparisonRow[] {
  const total = responses.length;
  return labels.map((label) => {
    const group = responses.filter((r) => extractor(r) === label);
    const n = group.length;
    const avgOf = (fn: (r: EsurveyResponseRecord) => number) =>
      n > 0 ? round2(group.reduce((s, r) => s + fn(r), 0) / n) : 0;

    return {
      groupLabel: label,
      count: n,
      percentOfTotal: total > 0 ? Math.round((n / total) * 100) : 0,
      overallSurveyMean: avgOf((r) => r.overallScore),
      dimensionMeans: {
        pemahamanKonsep: avgOf((r) => r.dimensionScores.pemahamanKonsep),
        berpikirKritis: avgOf((r) => r.dimensionScores.berpikirKritis),
        berpikirKreatif: avgOf((r) => r.dimensionScores.berpikirKreatif),
        literasiNumerasi: avgOf((r) => r.dimensionScores.literasiNumerasi),
        literasiSains: avgOf((r) => r.dimensionScores.literasiSains),
      },
      meanWebsiteAvgScore: avgOf((r) => r.learningStats.avgScore),
      meanQuizzesCompleted: avgOf((r) => r.learningStats.quizzesCompleted),
      meanSimulationsExplored: avgOf((r) => r.learningStats.simulationsExploredCount),
    };
  });
}

export function analyzeEsurveyDataset(responses: EsurveyResponseRecord[]): EsurveyFullAnalysis {
  const total = responses.length;
  const overallStats = computeDescriptive(responses.map((r) => r.overallScore));
  const overallPercent = total > 0 ? round2((overallStats.mean / 5) * 100) : 0;

  const avgStat = (fn: (r: EsurveyResponseRecord) => number) =>
    total > 0 ? round2(responses.reduce((s, r) => s + fn(r), 0) / total) : 0;

  const activeQuizTakers = responses.filter((r) => r.learningStats.quizzesCompleted > 0);
  const activeQuizMean =
    activeQuizTakers.length > 0
      ? round2(
          activeQuizTakers.reduce((s, r) => s + r.learningStats.avgScore, 0) /
            activeQuizTakers.length
        )
      : 0;

  const mathTakers = responses.filter((r) => r.learningStats.mathAvgScore > 0);
  const physicsTakers = responses.filter((r) => r.learningStats.physicsAvgScore > 0);

  const websiteStatsSummary = {
    activeQuizTakersCount: activeQuizTakers.length,
    meanAvgScore: activeQuizMean,
    meanMathAvgScore:
      mathTakers.length > 0
        ? round2(mathTakers.reduce((s, r) => s + r.learningStats.mathAvgScore, 0) / mathTakers.length)
        : 0,
    meanPhysicsAvgScore:
      physicsTakers.length > 0
        ? round2(
            physicsTakers.reduce((s, r) => s + r.learningStats.physicsAvgScore, 0) /
              physicsTakers.length
          )
        : 0,
    meanQuizzesCompleted: avgStat((r) => r.learningStats.quizzesCompleted),
    meanXp: Math.round(avgStat((r) => r.learningStats.xp)),
    meanMasteredTopics: avgStat((r) => r.learningStats.masteredTopicsCount),
    meanSimulationsExplored: avgStat((r) => r.learningStats.simulationsExploredCount),
    meanStudyMinutes: Math.round(avgStat((r) => r.learningStats.totalStudyMinutes)),
    meanStreakDays: avgStat((r) => r.learningStats.streakDays),
  };

  // Dimensions analysis
  const dimensions: DimensionAnalysisResult[] = ESURVEY_DIMENSIONS.map((dim) => {
    const dimItemKeys = ESURVEY_ITEMS.filter((it) => it.dimension === dim.key).map((it) => it.key);
    const dimValues = responses.map((r) => Number(r.dimensionScores[dim.key] || 0));
    const stats = computeDescriptive(dimValues);

    const likertCounts: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let totalItemAnswers = 0;
    let agreeCount = 0;

    responses.forEach((r) => {
      dimItemKeys.forEach((k) => {
        const val = clampInt(r.itemScores[k] || 3, 1, 5) as 1 | 2 | 3 | 4 | 5;
        likertCounts[val] += 1;
        totalItemAnswers += 1;
        if (val >= 4) agreeCount += 1;
      });
    });

    return {
      key: dim.key,
      code: dim.code,
      title: dim.title,
      ...stats,
      percentAchievement: total > 0 ? round2((stats.mean / 5) * 100) : 0,
      categoryLabel: total > 0 ? interpretLikertCategory(stats.mean) : '-',
      likertDistribution: likertCounts,
      agreePercent: totalItemAnswers > 0 ? Math.round((agreeCount / totalItemAnswers) * 100) : 0,
    };
  });

  // Item-level analysis
  const items: ItemAnalysisResult[] = ESURVEY_ITEMS.map((item) => {
    const vals = responses.map((r) => clampInt(r.itemScores[item.key] || 3, 1, 5));
    const stats = computeDescriptive(vals);
    const likertCounts: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let agree = 0;
    vals.forEach((v) => {
      const k = v as 1 | 2 | 3 | 4 | 5;
      likertCounts[k] += 1;
      if (v >= 4) agree += 1;
    });
    return {
      key: item.key,
      code: item.code,
      dimension: item.dimension,
      statement: item.statement,
      aikenV: item.aikenV,
      ...stats,
      agreePercent: vals.length > 0 ? Math.round((agree / vals.length) * 100) : 0,
      likertCounts,
    };
  });

  const byClass = buildGroupRows(responses, ESURVEY_CLASSES, (r) => r.respondentClass);
  const byGender = buildGroupRows(responses, ESURVEY_GENDERS, (r) => r.gender);
  const byHolidayFrequency = buildGroupRows(
    responses,
    ESURVEY_HOLIDAY_FREQUENCIES,
    (r) => r.holidayStudyFrequency
  );

  // Correlations between FIMA Learning ID website activity and e-survey scores
  const overallYs = responses.map((r) => r.overallScore);
  const corrPairs: { id: string; metricLabel: string; targetLabel: string; xs: number[]; ys: number[] }[] = [
    {
      id: 'c-avg-overall',
      metricLabel: 'Rata-rata Nilai Kuis Website',
      targetLabel: 'Skor E-Survey Keseluruhan',
      xs: responses.map((r) => r.learningStats.avgScore),
      ys: overallYs,
    },
    {
      id: 'c-quiz-pk',
      metricLabel: 'Jumlah Kuis Selesai di FIMA',
      targetLabel: 'Pemahaman Konsep',
      xs: responses.map((r) => r.learningStats.quizzesCompleted),
      ys: responses.map((r) => r.dimensionScores.pemahamanKonsep),
    },
    {
      id: 'c-sim-kr',
      metricLabel: 'Jumlah Simulasi Dieksplorasi',
      targetLabel: 'Berpikir Kreatif',
      xs: responses.map((r) => r.learningStats.simulationsExploredCount),
      ys: responses.map((r) => r.dimensionScores.berpikirKreatif),
    },
    {
      id: 'c-math-ln',
      metricLabel: 'Nilai Kuis Matematika',
      targetLabel: 'Literasi Numerasi',
      xs: responses.map((r) => r.learningStats.mathAvgScore),
      ys: responses.map((r) => r.dimensionScores.literasiNumerasi),
    },
    {
      id: 'c-fis-ls',
      metricLabel: 'Nilai Kuis IPA Fisika',
      targetLabel: 'Literasi Sains',
      xs: responses.map((r) => r.learningStats.physicsAvgScore),
      ys: responses.map((r) => r.dimensionScores.literasiSains),
    },
    {
      id: 'c-dur-bk',
      metricLabel: 'Durasi Belajar Website (Menit)',
      targetLabel: 'Berpikir Kritis',
      xs: responses.map((r) => r.learningStats.totalStudyMinutes),
      ys: responses.map((r) => r.dimensionScores.berpikirKritis),
    },
  ];

  const correlations: CorrelationRow[] = corrPairs.map((pair) => {
    const r = computePearsonR(pair.xs, pair.ys);
    const interp = interpretCorrelation(r);
    return {
      id: pair.id,
      metricLabel: pair.metricLabel,
      targetLabel: pair.targetLabel,
      r,
      strengthLabel: interp.strength,
      directionLabel: interp.direction,
    };
  });

  // Active Website Learners vs Early Starters comparison
  const activeCohort = responses.filter(
    (r) => r.learningStats.quizzesCompleted >= 3 || r.learningStats.simulationsExploredCount >= 1
  );
  const earlyCohort = responses.filter(
    (r) => !(r.learningStats.quizzesCompleted >= 3 || r.learningStats.simulationsExploredCount >= 1)
  );
  const cohortAvg = (arr: EsurveyResponseRecord[], fn: (r: EsurveyResponseRecord) => number) =>
    arr.length > 0 ? round2(arr.reduce((s, r) => s + fn(r), 0) / arr.length) : 0;

  const cohortImpact: CohortImpactComparison = {
    activeLearnersCount: activeCohort.length,
    earlyStartersCount: earlyCohort.length,
    activeSurveyMean: cohortAvg(activeCohort, (r) => r.overallScore),
    earlySurveyMean: cohortAvg(earlyCohort, (r) => r.overallScore),
    activeQuizMean: cohortAvg(activeCohort, (r) => r.learningStats.avgScore),
    earlyQuizMean: cohortAvg(earlyCohort, (r) => r.learningStats.avgScore),
    dimensionComparison: ESURVEY_DIMENSIONS.map((d) => {
      const activeMean = cohortAvg(activeCohort, (r) => r.dimensionScores[d.key]);
      const earlyMean = cohortAvg(earlyCohort, (r) => r.dimensionScores[d.key]);
      return {
        key: d.key,
        title: d.title,
        activeMean,
        earlyMean,
        delta: activeCohort.length > 0 && earlyCohort.length > 0 ? round2(activeMean - earlyMean) : 0,
      };
    }),
  };

  const qualitativeFeedbacks = responses
    .filter((r) => r.holidayFeedback.trim().length > 0)
    .map((r) => ({
      id: r.id,
      respondentClass: r.respondentClass,
      gender: r.gender,
      overallScore: r.overallScore,
      avgScore: r.learningStats.avgScore,
      feedback: r.holidayFeedback,
      createdAtIso: r.createdAtIso,
    }));

  // Data-driven conclusions
  const keyConclusions: string[] = [];
  if (total > 0) {
    const bestDim = [...dimensions].sort((a, b) => b.mean - a.mean)[0];
    const lowestDim = [...dimensions].sort((a, b) => a.mean - b.mean)[0];
    keyConclusions.push(
      `Dari ${total} responden santri/peserta didik Pondok Pesantren Ar-Robbani Wanasaba, persepsi keseluruhan penggunaan FIMA Learning ID selama waktu liburan berada pada kategori "${interpretLikertCategory(overallStats.mean)}" (rerata ${overallStats.mean}/5,00 atau ${overallPercent}%).`
    );
    if (bestDim && lowestDim) {
      keyConclusions.push(
        `Aspek dengan capaian tertinggi adalah ${bestDim.title} (${bestDim.mean}/5,00 · ${bestDim.agreePercent}% setuju/sangat setuju), sedangkan aspek yang paling potensial ditingkatkan lebih lanjut adalah ${lowestDim.title} (${lowestDim.mean}/5,00).`
      );
    }
    if (activeQuizTakers.length > 0) {
      keyConclusions.push(
        `Sebanyak ${activeQuizTakers.length} dari ${total} responden telah menyelesaikan kuis di website dengan rata-rata skor aktual ${websiteStatsSummary.meanAvgScore}% (Matematika ${websiteStatsSummary.meanMathAvgScore}% · IPA Fisika ${websiteStatsSummary.meanPhysicsAvgScore}%) dan rata-rata ${websiteStatsSummary.meanStudyMinutes} menit belajar.`
      );
    }
    const mainCorr = correlations[0];
    if (mainCorr.r !== null) {
      keyConclusions.push(
        `Korelasi antara nilai kuis di website dengan skor e-survey menunjukkan nilai r = ${mainCorr.r} (${mainCorr.strengthLabel}, arah ${mainCorr.directionLabel}).`
      );
    }
  }

  return {
    totalResponses: total,
    overallSurveyStats: {
      ...overallStats,
      percentAchievement: overallPercent,
      categoryLabel: total > 0 ? interpretLikertCategory(overallStats.mean) : '-',
    },
    websiteStatsSummary,
    dimensions,
    items,
    byClass,
    byGender,
    byHolidayFrequency,
    correlations,
    cohortImpact,
    qualitativeFeedbacks,
    keyConclusions,
  };
}

export function buildEsurveyCsv(responses: EsurveyResponseRecord[]): string {
  const headers = [
    'ID',
    'Waktu Kirim',
    'Kelas',
    'Jenis Kelamin',
    'Intensitas Belajar Liburan',
    'PK1',
    'PK2',
    'PK3',
    'BK1',
    'BK2',
    'BK3',
    'KR1',
    'KR2',
    'KR3',
    'LN1',
    'LN2',
    'LN3',
    'LS1',
    'LS2',
    'LS3',
    'Rerata Pemahaman Konsep',
    'Rerata Berpikir Kritis',
    'Rerata Berpikir Kreatif',
    'Rerata Literasi Numerasi',
    'Rerata Literasi Sains',
    'Skor Total E-Survey',
    'Stat Website: Nilai Kuis Rata-rata',
    'Stat Website: Nilai Matematika',
    'Stat Website: Nilai Fisika',
    'Stat Website: Kuis Selesai',
    'Stat Website: XP',
    'Stat Website: Level',
    'Stat Website: Streak Hari',
    'Stat Website: Bab Mahir',
    'Stat Website: Simulasi Dieksplorasi',
    'Stat Website: Durasi Belajar (Menit)',
    'Catatan / Masukan Santri',
  ];

  const escapeCsv = (val: string | number) => {
    const s = String(val ?? '').replace(/"/g, '""');
    return `"${s}"`;
  };

  const rows = responses.map((r) => [
    r.id,
    r.createdAtIso,
    r.respondentClass,
    r.gender,
    r.holidayStudyFrequency,
    r.itemScores.pk1,
    r.itemScores.pk2,
    r.itemScores.pk3,
    r.itemScores.bk1,
    r.itemScores.bk2,
    r.itemScores.bk3,
    r.itemScores.kr1,
    r.itemScores.kr2,
    r.itemScores.kr3,
    r.itemScores.ln1,
    r.itemScores.ln2,
    r.itemScores.ln3,
    r.itemScores.ls1,
    r.itemScores.ls2,
    r.itemScores.ls3,
    r.dimensionScores.pemahamanKonsep,
    r.dimensionScores.berpikirKritis,
    r.dimensionScores.berpikirKreatif,
    r.dimensionScores.literasiNumerasi,
    r.dimensionScores.literasiSains,
    r.overallScore,
    r.learningStats.avgScore,
    r.learningStats.mathAvgScore,
    r.learningStats.physicsAvgScore,
    r.learningStats.quizzesCompleted,
    r.learningStats.xp,
    r.learningStats.level,
    r.learningStats.streakDays,
    r.learningStats.masteredTopicsCount,
    r.learningStats.simulationsExploredCount,
    r.learningStats.totalStudyMinutes,
    r.holidayFeedback,
  ]);

  return [headers.map(escapeCsv).join(','), ...rows.map((row) => row.map(escapeCsv).join(','))].join(
    '\n'
  );
}
