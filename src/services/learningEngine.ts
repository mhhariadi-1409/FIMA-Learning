import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import {
  BADGE_DEFINITIONS,
  DEMO_LEADERBOARD_PEERS,
  LEARNING_TOPICS,
} from '../data/curriculum';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  GreetingBannerItem,
  LeaderboardEntry,
  ManagedUserSummary,
  MasteryStatus,
  MaterialReviewRecord,
  ParticipantAccountRecord,
  PersonalizedRecommendation,
  QuickRegistrationRecord,
  QuizAttemptRecord,
  ReviewVerdict,
  SimulationId,
  StudentState,
  TopicMasteryRecord,
  UserRole,
  VisitorCountryStatRecord,
  VisitorPageKey,
} from '../types';

const STORAGE_KEY_PREFIX = 'fima_learning_state_v1_';
const LOCAL_REVIEWS_KEY = 'fima_material_reviews_v1';
const QUICK_REG_LIST_KEY = 'fima_registered_accounts_v1';
const ACTIVE_QUICK_UID_KEY = 'fima_active_quick_uid_v1';
const GREETING_BANNERS_CACHE_KEY = 'fima_greeting_banners_v1';
const VISITOR_STATS_CACHE_KEY = 'fima_visitor_stats_v1';
export const SUPERADMIN_EMAIL = 'mhhariadi@gmail.com';
export const QUICK_CLASS_OPTIONS = [
  'Pengantar SD',
  'Kelas VII',
  'Kelas VIII',
  'Kelas IX',
  'Umum / Lainnya',
] as const;

export function normalizeUserRole(
  rawRole: unknown,
  email?: string | null,
  emailVerified?: boolean
): UserRole {
  if (email && emailVerified && email.toLowerCase() === SUPERADMIN_EMAIL) {
    return 'superadmin';
  }
  if (rawRole === 'superadmin') return 'superadmin';
  if (rawRole === 'guru' || rawRole === 'teacher') return 'guru';
  if (rawRole === 'pengguna') return 'pengguna';
  return 'peserta_didik';
}

export function getTodayDateKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

export function computeLevelFromXp(xp: number): number {
  return Math.max(1, Math.floor(xp / 250) + 1);
}

export function xpProgressInCurrentLevel(xp: number): { current: number; needed: number; percent: number } {
  const current = xp % 250;
  const needed = 250;
  return { current, needed, percent: Math.round((current / needed) * 100) };
}

export function createInitialStudentState(uid = 'guest-local', displayName = 'Peserta Didik Tamu'): StudentState {
  return {
    uid,
    displayName,
    email: '',
    role: 'peserta_didik',
    roleRequest: 'none',
    classLevel: '',
    schoolOrInstitution: '',
    isQuickRegistered: false,
    participantCode: '',
    xp: 0,
    level: 1,
    streakDays: 0,
    lastStudyDate: '',
    quizzesCompleted: 0,
    avgScore: 0,
    earnedBadges: [],
    simulationsExplored: [],
    attempts: [],
    topicMastery: {},
    pendingSyncIds: [],
    lastSyncedAtIso: null,
  };
}

export function loadLocalStudentState(uid = 'guest-local', displayName = 'Peserta Didik Tamu'): StudentState {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY_PREFIX}${uid}`);
    if (!raw) {
      return createInitialStudentState(uid, displayName);
    }
    const parsed = JSON.parse(raw) as StudentState;
    return {
      ...createInitialStudentState(uid, displayName),
      ...parsed,
      role: normalizeUserRole(parsed.role, parsed.email, !!parsed.email),
      uid,
    };
  } catch {
    return createInitialStudentState(uid, displayName);
  }
}

export function saveLocalStudentState(state: StudentState): void {
  try {
    localStorage.setItem(`${STORAGE_KEY_PREFIX}${state.uid}`, JSON.stringify(state));
  } catch (err) {
    console.warn('Gagal menyimpan progres ke penyimpanan lokal:', err);
  }
}

export function clearLocalStudentState(uid: string): void {
  try {
    localStorage.removeItem(`${STORAGE_KEY_PREFIX}${uid}`);
  } catch {
    // ignore storage errors
  }
}

export function getMasteryStatus(percent: number): MasteryStatus {
  if (percent >= 80) return 'mahir';
  if (percent >= 55) return 'berkembang';
  return 'dasar';
}

export function evaluateNewBadges(state: StudentState, latestAttempt?: QuizAttemptRecord): string[] {
  const earned = new Set(state.earnedBadges);

  if (state.quizzesCompleted >= 1) {
    earned.add('langkah-pertama');
  }
  if (latestAttempt && latestAttempt.score === 100) {
    earned.add('skor-sempurna');
  }

  const mathTopicsAttempted = new Set(
    state.attempts.filter((a) => a.subject === 'matematika' && a.topicId !== 'diagnostik').map((a) => a.topicId)
  );
  if (mathTopicsAttempted.size >= 2) {
    earned.add('penjelajah-aljabar');
  }

  const physicsTopicsAttempted = new Set(
    state.attempts.filter((a) => a.subject === 'fisika' && a.topicId !== 'diagnostik').map((a) => a.topicId)
  );
  if (physicsTopicsAttempted.size >= 2) {
    earned.add('ahli-fisika');
  }

  const mathMahir = Object.values(state.topicMastery).some(
    (m) => m.subject === 'matematika' && m.masteryPercent >= 80
  );
  const physicsMahir = Object.values(state.topicMastery).some(
    (m) => m.subject === 'fisika' && m.masteryPercent >= 80
  );
  if (mathMahir && physicsMahir) {
    earned.add('master-ganda');
  }

  if (state.simulationsExplored.length >= 2) {
    earned.add('ilmuwan-simulasi');
  }

  if (state.quizzesCompleted >= 5) {
    earned.add('pembelajar-tekun');
  }

  if (
    state.attempts.some((a) => (a.mode === 'asesmen' || a.mode === 'tka') && a.score >= 75)
  ) {
    earned.add('penakluk-asesmen');
  }

  return Array.from(earned).slice(0, 20);
}

export function recordQuizAttemptLocal(
  prevState: StudentState,
  attemptInput: Omit<QuizAttemptRecord, 'id' | 'createdAtIso' | 'synced'>
): { nextState: StudentState; newBadges: string[]; attempt: QuizAttemptRecord } {
  const safeId = `att_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const nowIso = new Date().toISOString();
  const attempt: QuizAttemptRecord = {
    ...attemptInput,
    id: safeId,
    createdAtIso: nowIso,
    synced: false,
  };

  const today = getTodayDateKey();
  let streakDays = prevState.streakDays;
  if (prevState.lastStudyDate !== today) {
    if (!prevState.lastStudyDate) {
      streakDays = 1;
    } else {
      const prevDate = new Date(prevState.lastStudyDate);
      const currDate = new Date(today);
      const diffDays = Math.round((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));
      streakDays = diffDays === 1 ? prevState.streakDays + 1 : 1;
    }
  }

  const updatedAttempts = [attempt, ...prevState.attempts].slice(0, 100);
  const quizzesCompleted = prevState.quizzesCompleted + 1;
  const totalScoreSum = updatedAttempts.reduce((sum, item) => sum + item.score, 0);
  const avgScore = Math.round(totalScoreSum / updatedAttempts.length);

  // Update Topic Mastery
  const nextTopicMastery = { ...prevState.topicMastery };
  if (attempt.topicId !== 'diagnostik') {
    const prevTopic = nextTopicMastery[attempt.topicId];
    const blendedMastery = prevTopic
      ? Math.round(prevTopic.masteryPercent * 0.4 + attempt.score * 0.6)
      : attempt.score;
    const clampedMastery = Math.max(0, Math.min(100, blendedMastery));
    nextTopicMastery[attempt.topicId] = {
      topicId: attempt.topicId,
      subject: attempt.subject,
      masteryPercent: clampedMastery,
      attemptsCount: (prevTopic?.attemptsCount || 0) + 1,
      lastScore: attempt.score,
      status: getMasteryStatus(clampedMastery),
      updatedAtIso: nowIso,
    };
  }

  const tentativeState: StudentState = {
    ...prevState,
    xp: prevState.xp + attempt.xpEarned,
    level: computeLevelFromXp(prevState.xp + attempt.xpEarned),
    streakDays,
    lastStudyDate: today,
    quizzesCompleted,
    avgScore,
    attempts: updatedAttempts,
    topicMastery: nextTopicMastery,
    pendingSyncIds: [...prevState.pendingSyncIds, attempt.id],
  };

  const updatedBadges = evaluateNewBadges(tentativeState, attempt);
  const newlyUnlocked = updatedBadges.filter((b) => !prevState.earnedBadges.includes(b));

  const bonusXp = newlyUnlocked.reduce((acc, bId) => {
    const def = BADGE_DEFINITIONS.find((b) => b.id === bId);
    return acc + (def?.xpBonus || 0);
  }, 0);

  const finalXp = tentativeState.xp + bonusXp;
  const nextState: StudentState = {
    ...tentativeState,
    xp: finalXp,
    level: computeLevelFromXp(finalXp),
    earnedBadges: updatedBadges,
  };

  saveLocalStudentState(nextState);
  return { nextState, newBadges: newlyUnlocked, attempt };
}

export function recordSimulationExploredLocal(
  prevState: StudentState,
  simulationId: SimulationId
): { nextState: StudentState; newBadges: string[] } {
  if (prevState.simulationsExplored.includes(simulationId)) {
    return { nextState: prevState, newBadges: [] };
  }
  const tentative: StudentState = {
    ...prevState,
    simulationsExplored: [...prevState.simulationsExplored, simulationId],
    xp: prevState.xp + 25,
    level: computeLevelFromXp(prevState.xp + 25),
  };
  const updatedBadges = evaluateNewBadges(tentative);
  const newlyUnlocked = updatedBadges.filter((b) => !prevState.earnedBadges.includes(b));
  const bonusXp = newlyUnlocked.reduce((acc, bId) => {
    const def = BADGE_DEFINITIONS.find((b) => b.id === bId);
    return acc + (def?.xpBonus || 0);
  }, 0);
  const nextState: StudentState = {
    ...tentative,
    xp: tentative.xp + bonusXp,
    level: computeLevelFromXp(tentative.xp + bonusXp),
    earnedBadges: updatedBadges,
  };
  saveLocalStudentState(nextState);
  return { nextState, newBadges: newlyUnlocked };
}

export function generatePersonalizedRecommendations(state: StudentState): PersonalizedRecommendation[] {
  const recommendations: PersonalizedRecommendation[] = [];

  LEARNING_TOPICS.forEach((topic) => {
    const mastery = state.topicMastery[topic.id];
    const relatedAttempts = state.attempts.filter((a) => a.topicId === topic.id);
    const weakSubtopics = relatedAttempts.flatMap((a) => a.weakSubtopics);

    if (!mastery) {
      recommendations.push({
        topicId: topic.id,
        subject: topic.subject,
        title: topic.title,
        priority: 'siap_ditingkatkan',
        reason: 'Belum pernah diuji. Mulai dari latihan konsep inti untuk memetakan pemahaman awal.',
        recommendedMode: 'latihan',
        focusConcept: topic.basicConcepts[0]?.title || topic.title,
        masteryPercent: 0,
      });
    } else if (mastery.masteryPercent < 60) {
      recommendations.push({
        topicId: topic.id,
        subject: topic.subject,
        title: topic.title,
        priority: 'perlu_penguatan',
        reason:
          weakSubtopics.length > 0
            ? `Penguasaan masih ${mastery.masteryPercent}%. Perlu penguatan pada subtopik ${weakSubtopics[0]}.`
            : `Skor terakhir ${mastery.lastScore}%. Pelajari ulang konsep dasar dan tips pengerjaan.`,
        recommendedMode: 'latihan',
        focusConcept: weakSubtopics[0] || topic.basicConcepts[0]?.title || topic.title,
        masteryPercent: mastery.masteryPercent,
      });
    } else if (mastery.masteryPercent < 85) {
      recommendations.push({
        topicId: topic.id,
        subject: topic.subject,
        title: topic.title,
        priority: 'siap_ditingkatkan',
        reason: `Pemahaman cukup baik (${mastery.masteryPercent}%). Latih kecepatan dan ketelitian lewat mode Kuis.`,
        recommendedMode: 'kuis',
        focusConcept: topic.studyTips[0] || topic.title,
        masteryPercent: mastery.masteryPercent,
      });
    } else {
      const nextConcept = topic.advancedConcepts[0];
      recommendations.push({
        topicId: nextConcept?.linkedTopicId || topic.id,
        subject: topic.subject,
        title: nextConcept?.linkedTopicId ? `${topic.title} → ${nextConcept.title}` : topic.title,
        priority: 'siap_lanjutan',
        reason: `Sudah Mahir (${mastery.masteryPercent}%)! Tantang diri dengan konsep lanjutan: ${nextConcept?.title || 'Asesmen Terpadu'}.`,
        recommendedMode: 'asesmen',
        focusConcept: nextConcept?.title || topic.title,
        masteryPercent: mastery.masteryPercent,
      });
    }
  });

  const priorityOrder: Record<PersonalizedRecommendation['priority'], number> = {
    perlu_penguatan: 0,
    siap_ditingkatkan: 1,
    siap_lanjutan: 2,
  };

  return recommendations.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
}

// ==================== FIRESTORE CLOUD SYNC ====================

export async function ensureAndSyncStudentToCloud(
  user: User,
  localState: StudentState
): Promise<StudentState> {
  const uid = user.uid;
  const userDocRef = doc(db, 'users', uid);
  const googleFallbackName = (user.displayName || 'Siswa FIMA').slice(0, 80);
  const safeEmail = (user.email || '').slice(0, 160);

  // 1. Check if cloud profile exists so we can merge guest progress + cloud progress safely
  let existingCloudData: Record<string, unknown> | null = null;
  try {
    const snap = await getDoc(userDocRef);
    if (snap.exists()) {
      existingCloudData = snap.data();
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `users/${uid}`);
  }

  const cloudDisplayName =
    typeof existingCloudData?.displayName === 'string'
      ? existingCloudData.displayName.trim().slice(0, 80)
      : '';
  const localCustomName = localState.displayName?.trim().slice(0, 80) || '';
  const safeDisplayName =
    cloudDisplayName &&
    (!localState.lastSyncedAtIso ||
      !localCustomName ||
      localCustomName === googleFallbackName ||
      localCustomName === 'Siswa FIMA' ||
      localCustomName === 'Peserta Didik Tamu')
      ? cloudDisplayName
      : localCustomName || cloudDisplayName || googleFallbackName;

  const mergedXp = Math.max(
    localState.xp,
    typeof existingCloudData?.xp === 'number' ? existingCloudData.xp : 0
  );
  const mergedQuizzes = Math.max(
    localState.quizzesCompleted,
    typeof existingCloudData?.quizzesCompleted === 'number' ? existingCloudData.quizzesCompleted : 0
  );
  const mergedStreak = Math.max(
    localState.streakDays,
    typeof existingCloudData?.streakDays === 'number' ? existingCloudData.streakDays : 0
  );
  const cloudLastStudyDate =
    typeof existingCloudData?.lastStudyDate === 'string' ? existingCloudData.lastStudyDate.slice(0, 16) : '';
  const mergedLastStudyDate =
    localState.lastStudyDate && cloudLastStudyDate
      ? localState.lastStudyDate > cloudLastStudyDate
        ? localState.lastStudyDate
        : cloudLastStudyDate
      : localState.lastStudyDate || cloudLastStudyDate;

  const existingBadges = Array.isArray(existingCloudData?.earnedBadges)
    ? (existingCloudData.earnedBadges as string[])
    : [];
  const mergedBadges = Array.from(new Set([...existingBadges, ...localState.earnedBadges])).slice(0, 20);

  const existingSims = Array.isArray(existingCloudData?.simulationsExplored)
    ? (existingCloudData.simulationsExplored as SimulationId[])
    : [];
  const mergedSimulations = Array.from(
    new Set<SimulationId>([...existingSims, ...localState.simulationsExplored])
  ).slice(0, 10);

  const tentativeAvg =
    localState.attempts.length > 0
      ? localState.avgScore
      : typeof existingCloudData?.avgScore === 'number'
      ? existingCloudData.avgScore
      : 0;
  const mergedLevel = computeLevelFromXp(mergedXp);

  // 2. Ensure parent users/{uid} document exists BEFORE writing subcollections (required by rules exists())
  const isBootstrappedSuper =
    user.emailVerified && user.email?.toLowerCase() === SUPERADMIN_EMAIL;
  const initialSafeRole: UserRole = isBootstrappedSuper
    ? 'superadmin'
    : localState.role === 'pengguna'
    ? 'pengguna'
    : 'peserta_didik';

  try {
    if (!existingCloudData) {
      await setDoc(userDocRef, {
        uid,
        displayName: safeDisplayName,
        email: safeEmail,
        role: initialSafeRole,
        roleRequest: localState.roleRequest === 'guru' ? 'guru' : 'none',
        classLevel: (localState.classLevel || '').slice(0, 32),
        schoolOrInstitution: (localState.schoolOrInstitution || '').slice(0, 120),
        xp: Math.round(mergedXp),
        level: Math.round(mergedLevel),
        streakDays: Math.round(mergedStreak),
        lastStudyDate: mergedLastStudyDate,
        quizzesCompleted: Math.round(mergedQuizzes),
        avgScore: Math.round(tentativeAvg),
        earnedBadges: mergedBadges,
        simulationsExplored: mergedSimulations,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(userDocRef, {
        displayName: safeDisplayName,
        email: safeEmail,
        ...(isBootstrappedSuper ? { role: 'superadmin' } : {}),
        ...(localState.classLevel && !existingCloudData.classLevel
          ? { classLevel: localState.classLevel.slice(0, 32) }
          : {}),
        ...(localState.schoolOrInstitution && !existingCloudData.schoolOrInstitution
          ? { schoolOrInstitution: localState.schoolOrInstitution.slice(0, 120) }
          : {}),
        xp: Math.round(mergedXp),
        level: Math.round(mergedLevel),
        streakDays: Math.round(mergedStreak),
        lastStudyDate: mergedLastStudyDate,
        quizzesCompleted: Math.round(mergedQuizzes),
        avgScore: Math.round(tentativeAvg),
        earnedBadges: mergedBadges,
        simulationsExplored: mergedSimulations,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `users/${uid}`);
  }

  // 3. Sync pending offline attempts
  const unsyncedAttempts = localState.attempts.filter(
    (a) => !a.synced || localState.pendingSyncIds.includes(a.id)
  );
  for (const att of unsyncedAttempts) {
    const cleanAttemptId = att.id.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
    const attemptRef = doc(db, 'users', uid, 'attempts', cleanAttemptId);
    const cleanTopicId =
      att.topicId === 'diagnostik'
        ? 'diagnostik'
        : att.topicId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64);
    try {
      await setDoc(attemptRef, {
        id: cleanAttemptId,
        userId: uid,
        topicId: cleanTopicId,
        subject: att.subject,
        mode: att.mode === 'tka' ? 'asesmen' : att.mode,
        score: Math.round(Math.max(0, Math.min(100, att.score))),
        correctCount: Math.round(Math.max(0, att.correctCount)),
        totalQuestions: Math.round(Math.max(1, att.totalQuestions)),
        xpEarned: Math.round(Math.max(0, att.xpEarned)),
        durationSeconds: Math.round(Math.max(0, att.durationSeconds)),
        weakSubtopics: att.weakSubtopics.slice(0, 10).map((s) => s.slice(0, 100)),
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `users/${uid}/attempts/${cleanAttemptId}`);
    }
  }

  // 4. Sync topicMastery documents (only push topics whose local attemptsCount is newer or equal)
  for (const mastery of Object.values(localState.topicMastery)) {
    const cleanTopicId = mastery.topicId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64);
    const masteryRef = doc(db, 'users', uid, 'topicMastery', cleanTopicId);
    try {
      await setDoc(masteryRef, {
        topicId: cleanTopicId,
        userId: uid,
        subject: mastery.subject,
        masteryPercent: Math.round(Math.max(0, Math.min(100, mastery.masteryPercent))),
        attemptsCount: Math.round(Math.max(0, mastery.attemptsCount)),
        lastScore: Math.round(Math.max(0, Math.min(100, mastery.lastScore))),
        status: mastery.status,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `users/${uid}/topicMastery/${cleanTopicId}`);
    }
  }

  // 5. Pull any cloud attempts & mastery we don't have locally (cross-device sync)
  let cloudAttempts: QuizAttemptRecord[] = [];
  try {
    const attemptsQ = query(
      collection(db, 'users', uid, 'attempts'),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const snap = await getDocs(attemptsQ);
    cloudAttempts = snap.docs.map((d) => {
      const data = d.data();
      const topicMeta = LEARNING_TOPICS.find((t) => t.id === data.topicId);
      const createdTs = data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString();
      return {
        id: String(data.id || d.id),
        topicId: String(data.topicId),
        topicTitle: topicMeta?.title || 'Asesmen Terpadu',
        subject: data.subject === 'fisika' ? 'fisika' : 'matematika',
        mode: data.mode || 'kuis',
        score: Number(data.score || 0),
        correctCount: Number(data.correctCount || 0),
        totalQuestions: Number(data.totalQuestions || 1),
        xpEarned: Number(data.xpEarned || 0),
        durationSeconds: Number(data.durationSeconds || 0),
        weakSubtopics: Array.isArray(data.weakSubtopics) ? data.weakSubtopics : [],
        createdAtIso: createdTs,
        synced: true,
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `users/${uid}/attempts`);
  }

  let cloudMasteryMap: Record<string, TopicMasteryRecord> = { ...localState.topicMastery };
  try {
    const masteryQ = query(collection(db, 'users', uid, 'topicMastery'), limit(100));
    const snap = await getDocs(masteryQ);
    snap.docs.forEach((d) => {
      const data = d.data();
      const tId = String(data.topicId || d.id);
      const existingLocal = cloudMasteryMap[tId];
      if (!existingLocal || Number(data.attemptsCount || 0) >= existingLocal.attemptsCount) {
        cloudMasteryMap[tId] = {
          topicId: tId,
          subject: data.subject === 'fisika' ? 'fisika' : 'matematika',
          masteryPercent: Number(data.masteryPercent || 0),
          attemptsCount: Number(data.attemptsCount || 0),
          lastScore: Number(data.lastScore || 0),
          status: data.status || 'dasar',
          updatedAtIso: new Date().toISOString(),
        };
      }
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `users/${uid}/topicMastery`);
  }

  // Merge attempts deduplicated by ID
  const attemptMap = new Map<string, QuizAttemptRecord>();
  localState.attempts.forEach((a) => attemptMap.set(a.id, { ...a, synced: true }));
  cloudAttempts.forEach((a) => {
    if (!attemptMap.has(a.id)) {
      attemptMap.set(a.id, a);
    }
  });
  const mergedAttempts = Array.from(attemptMap.values())
    .sort((a, b) => new Date(b.createdAtIso).getTime() - new Date(a.createdAtIso).getTime())
    .slice(0, 100);

  const mergedAvg =
    mergedAttempts.length > 0
      ? Math.round(mergedAttempts.reduce((sum, item) => sum + item.score, 0) / mergedAttempts.length)
      : tentativeAvg;

  // 6. Update public non-PII leaderboard entry
  const leaderboardRef = doc(db, 'leaderboard', uid);
  try {
    await setDoc(leaderboardRef, {
      userId: uid,
      displayName: safeDisplayName,
      xp: Math.round(mergedXp),
      level: Math.round(mergedLevel),
      streakDays: Math.round(mergedStreak),
      badgeCount: mergedBadges.length,
      avgScore: Math.round(mergedAvg),
      quizzesCompleted: Math.round(mergedQuizzes),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `leaderboard/${uid}`);
  }

  const resolvedRole = normalizeUserRole(
    existingCloudData?.role || initialSafeRole,
    user.email,
    user.emailVerified
  );
  const resolvedRoleRequest =
    existingCloudData?.roleRequest === 'guru' ? 'guru' : localState.roleRequest || 'none';
  const resolvedInstitution =
    typeof existingCloudData?.schoolOrInstitution === 'string' && existingCloudData.schoolOrInstitution.trim()
      ? existingCloudData.schoolOrInstitution
      : localState.schoolOrInstitution || '';
  const resolvedClassLevel =
    typeof existingCloudData?.classLevel === 'string' && existingCloudData.classLevel.trim()
      ? existingCloudData.classLevel
      : localState.classLevel || '';

  const syncedState: StudentState = {
    ...localState,
    uid,
    displayName: safeDisplayName,
    email: safeEmail,
    role: resolvedRole,
    roleRequest: resolvedRoleRequest,
    classLevel: resolvedClassLevel,
    schoolOrInstitution: resolvedInstitution,
    isQuickRegistered: false,
    xp: mergedXp,
    level: mergedLevel,
    streakDays: mergedStreak,
    lastStudyDate: mergedLastStudyDate,
    quizzesCompleted: mergedQuizzes,
    avgScore: mergedAvg,
    earnedBadges: mergedBadges,
    simulationsExplored: mergedSimulations,
    attempts: mergedAttempts,
    topicMastery: cloudMasteryMap,
    pendingSyncIds: [],
    lastSyncedAtIso: new Date().toISOString(),
  };

  saveLocalStudentState(syncedState);
  return syncedState;
}

export async function updateOwnAccountPreferences(
  user: User | null,
  localState: StudentState,
  payload: {
    displayName: string;
    role: 'pengguna' | 'peserta_didik';
    roleRequest: 'none' | 'guru';
    schoolOrInstitution: string;
    classLevel?: string;
  }
): Promise<StudentState> {
  const cleanName = payload.displayName.trim().slice(0, 80) || localState.displayName;
  const cleanInst = payload.schoolOrInstitution.trim().slice(0, 120);
  const cleanClass = (payload.classLevel ?? localState.classLevel ?? '').trim().slice(0, 32);
  const keepPrivilegedRole = localState.role === 'guru' || localState.role === 'superadmin';
  const nextRole: UserRole = keepPrivilegedRole ? localState.role : payload.role;
  const nextReq: 'none' | 'guru' = keepPrivilegedRole ? 'none' : payload.roleRequest;

  if (user && user.emailVerified) {
    const userDocRef = doc(db, 'users', user.uid);
    try {
      const existingSnap = await getDoc(userDocRef);
      if (!existingSnap.exists()) {
        await ensureAndSyncStudentToCloud(user, {
          ...localState,
          displayName: cleanName,
          role: nextRole,
          roleRequest: nextReq,
          classLevel: cleanClass,
          schoolOrInstitution: cleanInst,
        });
      }
      await updateDoc(userDocRef, {
        displayName: cleanName,
        role: nextRole,
        roleRequest: nextReq,
        classLevel: cleanClass,
        schoolOrInstitution: cleanInst,
        updatedAt: serverTimestamp(),
      });
      await updateDoc(doc(db, 'leaderboard', user.uid), {
        displayName: cleanName,
        updatedAt: serverTimestamp(),
      }).catch(() => {
        // Leaderboard doc might not exist yet; ensureAndSyncStudentToCloud handles it
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
    }
  }

  const nextState: StudentState = {
    ...localState,
    displayName: cleanName,
    role: nextRole,
    roleRequest: nextReq,
    classLevel: cleanClass,
    schoolOrInstitution: cleanInst,
  };
  saveLocalStudentState(nextState);
  return nextState;
}

export async function updateDisplayNameEverywhere(
  user: User | null,
  localState: StudentState,
  newName: string
): Promise<StudentState> {
  const cleanName = newName.trim().slice(0, 80);
  if (!cleanName) return localState;

  const updated: StudentState = { ...localState, displayName: cleanName };
  saveLocalStudentState(updated);

  if (user && user.emailVerified) {
    try {
      const userDocRef = doc(db, 'users', user.uid);
      const snap = await getDoc(userDocRef);
      if (snap.exists()) {
        await updateDoc(userDocRef, {
          displayName: cleanName,
          updatedAt: serverTimestamp(),
        });
      } else {
        await ensureAndSyncStudentToCloud(user, updated);
      }
      await updateDoc(doc(db, 'leaderboard', user.uid), {
        displayName: cleanName,
        updatedAt: serverTimestamp(),
      }).catch(() => {});
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
    }
  }

  return updated;
}

// ==================== GURU MATERIAL REVIEWS ====================

export function loadLocalMaterialReviews(): MaterialReviewRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_REVIEWS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as MaterialReviewRecord[]) : [];
  } catch {
    return [];
  }
}

function saveLocalMaterialReviews(reviews: MaterialReviewRecord[]): void {
  try {
    localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify(reviews.slice(0, 150)));
  } catch {
    // ignore storage quota errors
  }
}

export async function fetchAllMaterialReviews(
  isCloudReady: boolean
): Promise<MaterialReviewRecord[]> {
  const local = loadLocalMaterialReviews();
  if (!isCloudReady) return local;

  try {
    const q = query(
      collection(db, 'materialReviews'),
      where('verdict', 'in', ['sangat_sesuai', 'sesuai', 'perlu_revisi']),
      limit(100)
    );
    const snap = await getDocs(q);
    const cloudReviews: MaterialReviewRecord[] = snap.docs.map((d) => {
      const data = d.data();
      const createdAtIso = data.createdAt?.toDate
        ? data.createdAt.toDate().toISOString()
        : new Date().toISOString();
      const updatedAtIso = data.updatedAt?.toDate
        ? data.updatedAt.toDate().toISOString()
        : createdAtIso;
      return {
        id: String(data.id || d.id),
        topicId: String(data.topicId || ''),
        topicTitle: String(data.topicTitle || ''),
        authorUid: String(data.authorUid || ''),
        authorName: String(data.authorName || 'Guru'),
        authorRole: data.authorRole === 'superadmin' ? 'superadmin' : 'guru',
        curriculumAlignmentScore: Number(data.curriculumAlignmentScore || 5),
        clarityScore: Number(data.clarityScore || 5),
        solutionStepsScore: Number(data.solutionStepsScore || 5),
        verdict: (data.verdict as ReviewVerdict) || 'sesuai',
        notes: String(data.notes || ''),
        createdAtIso,
        updatedAtIso,
      };
    });
    const sorted = cloudReviews.sort(
      (a, b) => new Date(b.updatedAtIso).getTime() - new Date(a.updatedAtIso).getTime()
    );
    saveLocalMaterialReviews(sorted);
    return sorted;
  } catch (err) {
    console.warn('Tidak dapat memuat penilaian materi cloud, memakai cache lokal:', err);
    return local;
  }
}

export async function submitMaterialReview(
  user: User,
  authorName: string,
  authorRole: 'guru' | 'superadmin',
  payload: {
    topicId: string;
    topicTitle: string;
    curriculumAlignmentScore: number;
    clarityScore: number;
    solutionStepsScore: number;
    verdict: ReviewVerdict;
    notes: string;
  }
): Promise<MaterialReviewRecord> {
  const cleanTopicId = payload.topicId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64);
  const cleanUid = user.uid.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 56);
  const reviewId = `${cleanTopicId}__${cleanUid}`.slice(0, 128);
  const reviewRef = doc(db, 'materialReviews', reviewId);
  const cleanAuthorName = (authorName.trim() || user.displayName || 'Guru FIMA').slice(0, 80);
  const cleanTopicTitle = payload.topicTitle.trim().slice(0, 140);
  const cleanNotes = payload.notes.trim().slice(0, 1000);

  const clamp5 = (n: number) => Math.max(1, Math.min(5, Math.round(n)));
  const align = clamp5(payload.curriculumAlignmentScore);
  const clarity = clamp5(payload.clarityScore);
  const stepsScore = clamp5(payload.solutionStepsScore);

  let existsInCloud = false;
  try {
    const existingSnap = await getDoc(reviewRef);
    existsInCloud = existingSnap.exists();
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `materialReviews/${reviewId}`);
  }

  try {
    if (!existsInCloud) {
      await setDoc(reviewRef, {
        id: reviewId,
        topicId: cleanTopicId,
        topicTitle: cleanTopicTitle,
        authorUid: user.uid,
        authorName: cleanAuthorName,
        authorRole,
        curriculumAlignmentScore: align,
        clarityScore: clarity,
        solutionStepsScore: stepsScore,
        verdict: payload.verdict,
        notes: cleanNotes,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(reviewRef, {
        topicTitle: cleanTopicTitle,
        authorName: cleanAuthorName,
        authorRole,
        curriculumAlignmentScore: align,
        clarityScore: clarity,
        solutionStepsScore: stepsScore,
        verdict: payload.verdict,
        notes: cleanNotes,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `materialReviews/${reviewId}`);
  }

  const nowIso = new Date().toISOString();
  const saved: MaterialReviewRecord = {
    id: reviewId,
    topicId: cleanTopicId,
    topicTitle: cleanTopicTitle,
    authorUid: user.uid,
    authorName: cleanAuthorName,
    authorRole,
    curriculumAlignmentScore: align,
    clarityScore: clarity,
    solutionStepsScore: stepsScore,
    verdict: payload.verdict,
    notes: cleanNotes,
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };
  const prev = loadLocalMaterialReviews().filter((r) => r.id !== reviewId);
  saveLocalMaterialReviews([saved, ...prev]);
  return saved;
}

export async function deleteMaterialReview(reviewId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'materialReviews', reviewId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `materialReviews/${reviewId}`);
  }
  const filtered = loadLocalMaterialReviews().filter((r) => r.id !== reviewId);
  saveLocalMaterialReviews(filtered);
}

// ==================== SUPERADMIN USER & ROLE MANAGEMENT ====================

export async function fetchAllUsersForSuperAdmin(): Promise<ManagedUserSummary[]> {
  try {
    const q = query(collection(db, 'users'), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const email = String(data.email || '');
        const updatedAtIso = data.updatedAt?.toDate
          ? data.updatedAt.toDate().toISOString()
          : new Date().toISOString();
        return {
          uid: String(data.uid || d.id),
          displayName: String(data.displayName || 'Pengguna'),
          email,
          role: normalizeUserRole(data.role, email, true),
          roleRequest: (data.roleRequest === 'guru' ? 'guru' : 'none') as 'none' | 'guru',
          classLevel: String(data.classLevel || ''),
          schoolOrInstitution: String(data.schoolOrInstitution || ''),
          xp: Number(data.xp || 0),
          level: Number(data.level || 1),
          quizzesCompleted: Number(data.quizzesCompleted || 0),
          updatedAtIso,
        };
      })
      .sort((a, b) => {
        if (a.roleRequest === 'guru' && b.roleRequest !== 'guru') return -1;
        if (b.roleRequest === 'guru' && a.roleRequest !== 'guru') return 1;
        return new Date(b.updatedAtIso).getTime() - new Date(a.updatedAtIso).getTime();
      });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'users');
  }
}

export async function superAdminSetUserRole(
  targetUid: string,
  newRole: UserRole
): Promise<void> {
  try {
    await updateDoc(doc(db, 'users', targetUid), {
      role: newRole,
      roleRequest: 'none',
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${targetUid}`);
  }
}

// ==================== OPEN QUICK REGISTRATION (NAMA, KELAS, SEKOLAH) ====================

export function loadLocalQuickRegistrations(): QuickRegistrationRecord[] {
  try {
    const raw = localStorage.getItem(QUICK_REG_LIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as QuickRegistrationRecord[]) : [];
  } catch {
    return [];
  }
}

function saveLocalQuickRegistrations(list: QuickRegistrationRecord[]): void {
  try {
    localStorage.setItem(QUICK_REG_LIST_KEY, JSON.stringify(list.slice(0, 50)));
  } catch {
    // ignore storage quota errors
  }
}

export function getActiveQuickUid(): string | null {
  try {
    const uid = localStorage.getItem(ACTIVE_QUICK_UID_KEY);
    return uid && uid.trim() ? uid.trim() : null;
  } catch {
    return null;
  }
}

export function setActiveQuickUid(uid: string | null): void {
  try {
    if (uid) {
      localStorage.setItem(ACTIVE_QUICK_UID_KEY, uid);
    } else {
      localStorage.removeItem(ACTIVE_QUICK_UID_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function normalizeAccessCode(raw: string): string {
  return raw
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9_-]/g, '')
    .slice(0, 32);
}

export function generateSuggestedAccessCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `FIMA-${num}`;
}

export async function superAdminCreateParticipantAccount(
  superadminUser: User,
  payload: {
    fullName: string;
    classLevel: string;
    school: string;
    accessCode?: string;
    role?: 'peserta_didik' | 'pengguna';
  }
): Promise<ParticipantAccountRecord> {
  const cleanName = payload.fullName.trim().slice(0, 80);
  const cleanSchool = payload.school.trim().slice(0, 120);
  const cleanClass = (QUICK_CLASS_OPTIONS as readonly string[]).includes(payload.classLevel)
    ? payload.classLevel
    : 'Kelas VII';
  const cleanRole: 'peserta_didik' | 'pengguna' =
    payload.role === 'pengguna' || cleanClass === 'Umum / Lainnya'
      ? 'pengguna'
      : 'peserta_didik';
  const cleanCode = normalizeAccessCode(payload.accessCode || generateSuggestedAccessCode());

  if (cleanName.length < 2) {
    throw new Error('Nama lengkap peserta minimal 2 huruf.');
  }
  if (cleanSchool.length < 2) {
    throw new Error('Nama sekolah / instansi minimal 2 huruf.');
  }
  if (cleanCode.length < 4) {
    throw new Error('Kode login minimal 4 karakter (huruf, angka, atau tanda hubung -).');
  }

  const ref = doc(db, 'participantAccounts', cleanCode);
  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      throw new Error(`Kode login "${cleanCode}" sudah dipakai peserta lain. Gunakan kode berbeda.`);
    }
    await setDoc(ref, {
      id: cleanCode,
      accessCode: cleanCode,
      displayName: cleanName,
      classLevel: cleanClass,
      schoolOrInstitution: cleanSchool,
      role: cleanRole,
      isActive: true,
      createdByUid: superadminUser.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    if (err instanceof Error && err.message.includes('sudah dipakai')) {
      throw err;
    }
    handleFirestoreError(err, OperationType.CREATE, `participantAccounts/${cleanCode}`);
  }

  const nowIso = new Date().toISOString();
  return {
    id: cleanCode,
    accessCode: cleanCode,
    displayName: cleanName,
    classLevel: cleanClass,
    schoolOrInstitution: cleanSchool,
    role: cleanRole,
    isActive: true,
    createdByUid: superadminUser.uid,
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };
}

export async function fetchParticipantAccountsForSuperAdmin(): Promise<ParticipantAccountRecord[]> {
  try {
    const q = query(collection(db, 'participantAccounts'), limit(200));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const createdAtIso = data.createdAt?.toDate
          ? data.createdAt.toDate().toISOString()
          : new Date().toISOString();
        const updatedAtIso = data.updatedAt?.toDate
          ? data.updatedAt.toDate().toISOString()
          : createdAtIso;
        return {
          id: String(data.id || d.id),
          accessCode: String(data.accessCode || d.id),
          displayName: String(data.displayName || 'Peserta Didik'),
          classLevel: String(data.classLevel || 'Kelas VII'),
          schoolOrInstitution: String(data.schoolOrInstitution || '-'),
          role: (data.role === 'pengguna' ? 'pengguna' : 'peserta_didik') as
            | 'peserta_didik'
            | 'pengguna',
          isActive: data.isActive !== false,
          createdByUid: String(data.createdByUid || ''),
          createdAtIso,
          updatedAtIso,
        };
      })
      .sort(
        (a, b) =>
          new Date(b.createdAtIso).getTime() - new Date(a.createdAtIso).getTime()
      );
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'participantAccounts');
  }
}

export async function superAdminToggleParticipantActive(
  accountId: string,
  nextActive: boolean,
  existing: ParticipantAccountRecord
): Promise<void> {
  try {
    await updateDoc(doc(db, 'participantAccounts', accountId), {
      displayName: existing.displayName,
      classLevel: existing.classLevel,
      schoolOrInstitution: existing.schoolOrInstitution,
      role: existing.role,
      isActive: nextActive,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `participantAccounts/${accountId}`);
  }
}

export async function superAdminDeleteParticipantAccount(accountId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'participantAccounts', accountId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `participantAccounts/${accountId}`);
  }
}

export async function loginWithParticipantCode(
  rawCode: string,
  currentState: StudentState
): Promise<StudentState> {
  const cleanCode = normalizeAccessCode(rawCode);
  if (cleanCode.length < 4) {
    throw new Error('Masukkan kode login peserta minimal 4 karakter.');
  }

  let data: Record<string, unknown> | undefined;
  try {
    const snap = await getDoc(doc(db, 'participantAccounts', cleanCode));
    if (!snap.exists()) {
      throw new Error(
        `Kode login "${cleanCode}" tidak ditemukan. Pastikan kode berasal dari Superadmin.`
      );
    }
    data = snap.data() as Record<string, unknown>;
  } catch (err) {
    if (err instanceof Error && err.message.includes('tidak ditemukan')) {
      throw err;
    }
    handleFirestoreError(err, OperationType.GET, `participantAccounts/${cleanCode}`);
  }

  if (data?.isActive === false) {
    throw new Error('Akun peserta ini sedang dinonaktifkan oleh Superadmin.');
  }

  const displayName = String(data?.displayName || 'Peserta Didik').slice(0, 80);
  const classLevel = String(data?.classLevel || 'Kelas VII').slice(0, 32);
  const schoolOrInstitution = String(data?.schoolOrInstitution || '').slice(0, 120);
  const role: 'peserta_didik' | 'pengguna' =
    data?.role === 'pengguna' ? 'pengguna' : 'peserta_didik';
  const accountUid = `acc_${cleanCode}`;

  const existingAccountLocal = loadLocalStudentState(accountUid, displayName);
  const shouldMergeGuest =
    currentState.uid === 'guest-local' &&
    currentState.attempts.length > 0 &&
    existingAccountLocal.attempts.length === 0;

  const baseState = shouldMergeGuest ? currentState : existingAccountLocal;
  const nextState: StudentState = {
    ...baseState,
    uid: accountUid,
    displayName,
    email: '',
    role,
    roleRequest: 'none',
    classLevel,
    schoolOrInstitution,
    isQuickRegistered: true,
    participantCode: cleanCode,
  };

  if (shouldMergeGuest) {
    clearLocalStudentState('guest-local');
  }

  saveLocalStudentState(nextState);
  setActiveQuickUid(accountUid);

  const cachedList = loadLocalQuickRegistrations().filter((r) => r.id !== accountUid);
  saveLocalQuickRegistrations([
    {
      id: accountUid,
      displayName,
      classLevel,
      schoolOrInstitution,
      role,
      createdAtIso: new Date().toISOString(),
      synced: true,
    },
    ...cachedList,
  ]);

  return nextState;
}

export function loginExistingQuickAccount(regId: string): StudentState | null {
  const list = loadLocalQuickRegistrations();
  const found = list.find((r) => r.id === regId);
  if (!found) return null;

  const loaded = loadLocalStudentState(found.id, found.displayName);
  const hydrated: StudentState = {
    ...loaded,
    uid: found.id,
    displayName: loaded.displayName || found.displayName,
    role: found.role,
    classLevel: loaded.classLevel || found.classLevel,
    schoolOrInstitution: loaded.schoolOrInstitution || found.schoolOrInstitution,
    isQuickRegistered: true,
    participantCode: found.id.startsWith('acc_') ? found.id.slice(4) : loaded.participantCode,
  };
  saveLocalStudentState(hydrated);
  setActiveQuickUid(found.id);
  return hydrated;
}

export function logoutQuickAccount(): StudentState {
  setActiveQuickUid(null);
  return loadLocalStudentState('guest-local', 'Siswa FIMA');
}

export async function fetchQuickRegistrationsForSuperAdmin(): Promise<QuickRegistrationRecord[]> {
  try {
    const q = query(collection(db, 'quickRegistrations'), limit(200));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const createdAtIso = data.createdAt?.toDate
          ? data.createdAt.toDate().toISOString()
          : new Date().toISOString();
        return {
          id: String(data.id || d.id),
          displayName: String(data.displayName || 'Peserta Didik'),
          classLevel: String(data.classLevel || 'Kelas VII'),
          schoolOrInstitution: String(data.schoolOrInstitution || '-'),
          role: (data.role === 'pengguna' ? 'pengguna' : 'peserta_didik') as
            | 'peserta_didik'
            | 'pengguna',
          createdAtIso,
          synced: true,
        };
      })
      .sort(
        (a, b) =>
          new Date(b.createdAtIso).getTime() - new Date(a.createdAtIso).getTime()
      );
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'quickRegistrations');
  }
}

export async function deleteQuickRegistrationForSuperAdmin(regId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'quickRegistrations', regId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `quickRegistrations/${regId}`);
  }
}

export async function fetchLeaderboardEntries(
  currentState: StudentState,
  isCloudReady: boolean
): Promise<LeaderboardEntry[]> {
  let cloudEntries: LeaderboardEntry[] = [];
  if (isCloudReady) {
    try {
      const q = query(
        collection(db, 'leaderboard'),
        where('xp', '>=', 0),
        orderBy('xp', 'desc'),
        limit(25)
      );
      const snap = await getDocs(q);
      cloudEntries = snap.docs.map((d) => {
        const data = d.data();
        return {
          userId: String(data.userId || d.id),
          displayName: String(data.displayName || 'Siswa'),
          xp: Number(data.xp || 0),
          level: Number(data.level || 1),
          streakDays: Number(data.streakDays || 0),
          badgeCount: Number(data.badgeCount || 0),
          avgScore: Number(data.avgScore || 0),
          quizzesCompleted: Number(data.quizzesCompleted || 0),
          isCurrentUser: d.id === currentState.uid,
          isCloudSynced: true,
        };
      });
    } catch (err) {
      console.warn('Tidak dapat memuat papan peringkat cloud, menggunakan data lokal:', err);
    }
  }

  const byId = new Map<string, LeaderboardEntry>();
  DEMO_LEADERBOARD_PEERS.forEach((peer) => {
    byId.set(peer.userId, { ...peer, isCloudSynced: false });
  });
  cloudEntries.forEach((entry) => {
    byId.set(entry.userId, entry);
  });

  // Always ensure current user appears in the board with live local XP
  byId.set(currentState.uid, {
    userId: currentState.uid,
    displayName: currentState.displayName,
    xp: currentState.xp,
    level: currentState.level,
    streakDays: currentState.streakDays,
    badgeCount: currentState.earnedBadges.length,
    avgScore: currentState.avgScore,
    quizzesCompleted: currentState.quizzesCompleted,
    isCurrentUser: true,
    isCloudSynced: currentState.uid !== 'guest-local' && currentState.pendingSyncIds.length === 0,
  });

  return Array.from(byId.values()).sort((a, b) => b.xp - a.xp);
}

// ==================== SHARED SITE DONATION CONFIG (OVO / QRIS) ====================

export interface SiteDonationConfig {
  ovoAccountName: string;
  ovoNumber: string;
  ovoQrDataUrl: string | null;
  updatedAtIso: string | null;
}

const DONATION_CACHE_KEY = 'fima_donation_config_v1';

export const DEFAULT_DONATION_CONFIG: SiteDonationConfig = {
  ovoAccountName: 'FIMA Learning Indonesia',
  ovoNumber: '0812-0000-FIMA (Atur Nomor OVO)',
  ovoQrDataUrl: null,
  updatedAtIso: null,
};

export function loadLocalDonationConfig(): SiteDonationConfig {
  try {
    const raw = localStorage.getItem(DONATION_CACHE_KEY);
    if (!raw) return DEFAULT_DONATION_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SiteDonationConfig>;
    return {
      ovoAccountName: parsed.ovoAccountName || DEFAULT_DONATION_CONFIG.ovoAccountName,
      ovoNumber: parsed.ovoNumber || DEFAULT_DONATION_CONFIG.ovoNumber,
      ovoQrDataUrl: typeof parsed.ovoQrDataUrl === 'string' ? parsed.ovoQrDataUrl : null,
      updatedAtIso: parsed.updatedAtIso || null,
    };
  } catch {
    return DEFAULT_DONATION_CONFIG;
  }
}

export function saveLocalDonationConfig(cfg: SiteDonationConfig): void {
  try {
    localStorage.setItem(DONATION_CACHE_KEY, JSON.stringify(cfg));
  } catch {
    // ignore storage quota errors
  }
}

function parseDonationDocData(data: Record<string, unknown> | undefined): SiteDonationConfig {
  if (!data) return DEFAULT_DONATION_CONFIG;
  const ts = data.updatedAt as { toDate?: () => Date } | undefined;
  return {
    ovoAccountName:
      typeof data.ovoAccountName === 'string' && data.ovoAccountName.trim()
        ? data.ovoAccountName.trim()
        : DEFAULT_DONATION_CONFIG.ovoAccountName,
    ovoNumber:
      typeof data.ovoNumber === 'string' && data.ovoNumber.trim()
        ? data.ovoNumber.trim()
        : DEFAULT_DONATION_CONFIG.ovoNumber,
    ovoQrDataUrl: typeof data.ovoQrDataUrl === 'string' ? data.ovoQrDataUrl : null,
    updatedAtIso: ts?.toDate ? ts.toDate().toISOString() : null,
  };
}

export function subscribeSharedDonationConfig(
  isOnline: boolean,
  onConfig: (cfg: SiteDonationConfig) => void
): () => void {
  if (!isOnline) {
    onConfig(loadLocalDonationConfig());
    return () => {};
  }

  const ref = doc(db, 'siteConfig', 'donation');
  const unsubscribe = onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        const parsed = parseDonationDocData(snap.data());
        saveLocalDonationConfig(parsed);
        onConfig(parsed);
      } else {
        onConfig(DEFAULT_DONATION_CONFIG);
      }
    },
    (error) => {
      console.warn('Tidak dapat membaca konfigurasi donasi cloud, memakai cache lokal:', error);
      onConfig(loadLocalDonationConfig());
    }
  );
  return unsubscribe;
}

export async function saveSharedDonationConfig(
  user: User,
  payload: {
    ovoAccountName: string;
    ovoNumber: string;
    ovoQrDataUrl: string | null;
  }
): Promise<SiteDonationConfig> {
  const cleanName = (payload.ovoAccountName.trim() || DEFAULT_DONATION_CONFIG.ovoAccountName).slice(0, 80);
  const cleanNumber = (payload.ovoNumber.trim() || DEFAULT_DONATION_CONFIG.ovoNumber).slice(0, 60);
  const cleanQr =
    payload.ovoQrDataUrl && payload.ovoQrDataUrl.length <= 350000
      ? payload.ovoQrDataUrl
      : null;

  if (payload.ovoQrDataUrl && payload.ovoQrDataUrl.length > 350000) {
    throw new Error('Ukuran gambar QR terlalu besar untuk cloud. Gunakan gambar di bawah 250 KB.');
  }

  const ref = doc(db, 'siteConfig', 'donation');
  try {
    await setDoc(ref, {
      ovoAccountName: cleanName,
      ovoNumber: cleanNumber,
      ovoQrDataUrl: cleanQr,
      updatedByUid: user.uid,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'siteConfig/donation');
  }

  const saved: SiteDonationConfig = {
    ovoAccountName: cleanName,
    ovoNumber: cleanNumber,
    ovoQrDataUrl: cleanQr,
    updatedAtIso: new Date().toISOString(),
  };
  saveLocalDonationConfig(saved);
  return saved;
}

// ==================== GREETING BANNERS (UCAPAN SELAMAT BERGESER) ====================

export const DEFAULT_GREETING_BANNERS: GreetingBannerItem[] = [
  {
    id: 'default-prestasi-tka',
    title: 'Selamat Belajar & Sukses Menghadapi TKA SMP!',
    message:
      'Tetap semangat menguasai Matematika dan IPA Fisika dengan pembahasan bertahap, simulasi interaktif, dan latihan terarah.',
    categoryLabel: 'Ucapan Selamat',
    imageUrl: '/src/assets/images/greeting_santriwati_tka_1798018240546.jpg',
    isActive: true,
    displayOrder: 1,
    createdByUid: 'system',
    createdAtIso: new Date().toISOString(),
    updatedAtIso: new Date().toISOString(),
  },
  {
    id: 'default-semangat-liburan',
    title: 'Selamat Mengisi Liburan dengan Ilmu Bermanfaat',
    message:
      'Apresiasi setinggi-tingginya bagi seluruh santri Pondok Pesantren Ar-Robbani Wanasaba dan pelajar Indonesia yang terus belajar mandiri.',
    categoryLabel: 'Salam Pesantren',
    imageUrl: '/src/assets/images/greeting_semangat_liburan_1797438584466.jpg',
    isActive: true,
    displayOrder: 2,
    createdByUid: 'system',
    createdAtIso: new Date().toISOString(),
    updatedAtIso: new Date().toISOString(),
  },
  {
    id: 'default-juara-sains',
    title: 'Selamat Meraih Prestasi Sains & Numerasi Terbaik',
    message:
      'Setiap langkah memahami konsep dasar akan membuka jalan menuju pemikiran kritis, kreatif, dan literasi sains yang kuat.',
    categoryLabel: 'Inspirasi Prestasi',
    imageUrl: '/src/assets/images/greeting_juara_sains_1797438583695.jpg',
    isActive: true,
    displayOrder: 3,
    createdByUid: 'system',
    createdAtIso: new Date().toISOString(),
    updatedAtIso: new Date().toISOString(),
  },
];

export function loadLocalGreetingBanners(): GreetingBannerItem[] {
  try {
    const raw = localStorage.getItem(GREETING_BANNERS_CACHE_KEY);
    if (!raw) return DEFAULT_GREETING_BANNERS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as GreetingBannerItem[];
    }
    return DEFAULT_GREETING_BANNERS;
  } catch {
    return DEFAULT_GREETING_BANNERS;
  }
}

function saveLocalGreetingBanners(items: GreetingBannerItem[]): void {
  try {
    localStorage.setItem(GREETING_BANNERS_CACHE_KEY, JSON.stringify(items.slice(0, 20)));
  } catch {
    // ignore storage quota errors
  }
}

function mapDocToGreetingBanner(id: string, data: Record<string, unknown>): GreetingBannerItem {
  const createdTs = data.createdAt as { toDate?: () => Date } | undefined;
  const updatedTs = data.updatedAt as { toDate?: () => Date } | undefined;
  const nowIso = new Date().toISOString();
  return {
    id: String(data.id || id),
    title: String(data.title || 'Ucapan Selamat'),
    message: String(data.message || ''),
    categoryLabel: String(data.categoryLabel || 'Ucapan Selamat'),
    imageUrl: String(
      data.imageUrl || '/src/assets/images/greeting_santriwati_tka_1798018240546.jpg'
    ),
    isActive: data.isActive !== false,
    displayOrder: Number(data.displayOrder || 0),
    createdByUid: String(data.createdByUid || ''),
    createdAtIso: createdTs?.toDate ? createdTs.toDate().toISOString() : nowIso,
    updatedAtIso: updatedTs?.toDate ? updatedTs.toDate().toISOString() : nowIso,
  };
}

export function subscribeActiveGreetingBanners(
  isOnline: boolean,
  onBanners: (banners: GreetingBannerItem[]) => void
): () => void {
  if (!isOnline) {
    const cached = loadLocalGreetingBanners().filter((b) => b.isActive);
    onBanners(cached.length > 0 ? cached : DEFAULT_GREETING_BANNERS);
    return () => {};
  }

  const q = query(
    collection(db, 'greetingBanners'),
    where('isActive', '==', true),
    limit(20)
  );
  return onSnapshot(
    q,
    (snap) => {
      if (snap.empty) {
        onBanners(DEFAULT_GREETING_BANNERS);
        return;
      }
      const list = snap.docs
        .map((d) => mapDocToGreetingBanner(d.id, d.data()))
        .sort((a, b) => a.displayOrder - b.displayOrder);
      saveLocalGreetingBanners(list);
      onBanners(list);
    },
    (error) => {
      console.warn('Gagal memuat banner ucapan selamat cloud, memakai cache:', error);
      onBanners(loadLocalGreetingBanners());
    }
  );
}

export async function fetchAllGreetingBannersForSuperAdmin(): Promise<GreetingBannerItem[]> {
  try {
    const q = query(collection(db, 'greetingBanners'), limit(40));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapDocToGreetingBanner(d.id, d.data()))
      .sort((a, b) => a.displayOrder - b.displayOrder);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'greetingBanners');
  }
}

export async function superAdminSaveGreetingBanner(
  superadminUser: User,
  payload: {
    id?: string;
    title: string;
    message: string;
    categoryLabel: string;
    imageUrl: string;
    isActive: boolean;
    displayOrder: number;
  }
): Promise<GreetingBannerItem> {
  const cleanTitle = payload.title.trim().slice(0, 100);
  const cleanMessage = payload.message.trim().slice(0, 260);
  const cleanCategory = (payload.categoryLabel.trim() || 'Ucapan Selamat').slice(0, 40);
  const cleanImageUrl = payload.imageUrl.trim();
  const cleanOrder = Math.max(0, Math.min(999, Math.round(Number(payload.displayOrder || 0))));

  if (cleanTitle.length < 2) {
    throw new Error('Judul ucapan selamat minimal 2 karakter.');
  }
  if (cleanMessage.length < 2) {
    throw new Error('Isi pesan ucapan selamat minimal 2 karakter.');
  }
  if (!cleanImageUrl || cleanImageUrl.length > 350000) {
    throw new Error('Gambar banner wajib diisi dan berukuran di bawah 250 KB.');
  }

  const rawId = payload.id
    ? payload.id.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64)
    : `greet_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`.slice(0, 64);

  const ref = doc(db, 'greetingBanners', rawId);
  let exists = false;
  try {
    const snap = await getDoc(ref);
    exists = snap.exists();
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `greetingBanners/${rawId}`);
  }

  try {
    if (!exists) {
      await setDoc(ref, {
        id: rawId,
        title: cleanTitle,
        message: cleanMessage,
        categoryLabel: cleanCategory,
        imageUrl: cleanImageUrl,
        isActive: payload.isActive,
        displayOrder: cleanOrder,
        createdByUid: superadminUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        title: cleanTitle,
        message: cleanMessage,
        categoryLabel: cleanCategory,
        imageUrl: cleanImageUrl,
        isActive: payload.isActive,
        displayOrder: cleanOrder,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `greetingBanners/${rawId}`);
  }

  const nowIso = new Date().toISOString();
  return {
    id: rawId,
    title: cleanTitle,
    message: cleanMessage,
    categoryLabel: cleanCategory,
    imageUrl: cleanImageUrl,
    isActive: payload.isActive,
    displayOrder: cleanOrder,
    createdByUid: superadminUser.uid,
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };
}

export async function superAdminDeleteGreetingBanner(bannerId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'greetingBanners', bannerId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `greetingBanners/${bannerId}`);
  }
}

// ==================== VISITOR COUNTRY & PAGE ANALYTICS ====================

const ALLOWED_VISITOR_PAGE_KEYS = new Set<VisitorPageKey>([
  'beranda',
  'materi',
  'relasi',
  'simulasi',
  'analitik',
  'peringkat',
  'esurvey',
  'glosarium',
  'donasi',
  'forum',
  'login',
  'pengguna',
  'superadmin',
]);

export function loadLocalVisitorStats(): VisitorCountryStatRecord[] {
  try {
    const raw = localStorage.getItem(VISITOR_STATS_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as VisitorCountryStatRecord[]) : [];
  } catch {
    return [];
  }
}

function saveLocalVisitorStats(list: VisitorCountryStatRecord[]): void {
  try {
    localStorage.setItem(VISITOR_STATS_CACHE_KEY, JSON.stringify(list.slice(0, 60)));
  } catch {
    // ignore storage quota errors
  }
}

async function resolveVisitorGeoCountry(): Promise<{ countryCode: string; countryName: string }> {
  try {
    const cached = sessionStorage.getItem('fima_geo_session_v1');
    if (cached) {
      const parsed = JSON.parse(cached) as { countryCode?: string; countryName?: string };
      if (parsed.countryCode && /^[A-Z]{2}$/.test(parsed.countryCode) && parsed.countryName) {
        return { countryCode: parsed.countryCode, countryName: parsed.countryName };
      }
    }
  } catch {
    // ignore
  }

  const tz = Intl.DateTimeFormat?.().resolvedOptions?.().timeZone || 'Asia/Jakarta';
  let result = { countryCode: 'ID', countryName: 'Indonesia' };

  try {
    const res = await fetch(`/api/visitor-geo?tz=${encodeURIComponent(tz)}`);
    if (res.ok) {
      const json = (await res.json()) as { countryCode?: string; countryName?: string };
      if (json.countryCode && /^[A-Z]{2}$/.test(json.countryCode) && json.countryName) {
        result = {
          countryCode: json.countryCode.slice(0, 2).toUpperCase(),
          countryName: json.countryName.slice(0, 80),
        };
      }
    }
  } catch {
    // offline or API unreachable: fallback to ID or timezone heuristic
    if (tz.toLowerCase().includes('singapore')) {
      result = { countryCode: 'SG', countryName: 'Singapura' };
    } else if (tz.toLowerCase().includes('kuala_lumpur')) {
      result = { countryCode: 'MY', countryName: 'Malaysia' };
    }
  }

  try {
    sessionStorage.setItem('fima_geo_session_v1', JSON.stringify(result));
  } catch {
    // ignore
  }
  return result;
}

export async function recordVisitorPageStat(
  pageKey: VisitorPageKey,
  isOnline: boolean
): Promise<void> {
  if (!ALLOWED_VISITOR_PAGE_KEYS.has(pageKey)) return;

  let visitIncrement = 0;
  let shouldRecordPage = false;

  try {
    if (!sessionStorage.getItem('fima_visit_counted_v1')) {
      sessionStorage.setItem('fima_visit_counted_v1', '1');
      visitIncrement = 1;
    }
    const rawPages = sessionStorage.getItem('fima_pages_counted_v1');
    const seenPages = rawPages ? (JSON.parse(rawPages) as string[]) : [];
    if (!seenPages.includes(pageKey)) {
      seenPages.push(pageKey);
      sessionStorage.setItem('fima_pages_counted_v1', JSON.stringify(seenPages.slice(0, 30)));
      shouldRecordPage = true;
    }
  } catch {
    visitIncrement = 1;
    shouldRecordPage = true;
  }

  if (visitIncrement === 0 && !shouldRecordPage) return;

  const { countryCode, countryName } = await resolveVisitorGeoCountry();

  // Always update local cache immediately for offline continuity
  const local = loadLocalVisitorStats();
  const existingIdx = local.findIndex((item) => item.countryCode === countryCode);
  if (existingIdx >= 0) {
    const prev = local[existingIdx];
    const nextPages = { ...prev.pageViews };
    if (shouldRecordPage) {
      nextPages[pageKey] = Number(nextPages[pageKey] || 0) + 1;
    }
    local[existingIdx] = {
      ...prev,
      countryName,
      totalVisits: prev.totalVisits + visitIncrement,
      pageViews: nextPages,
      updatedAtIso: new Date().toISOString(),
    };
  } else {
    local.push({
      countryCode,
      countryName,
      totalVisits: Math.max(1, visitIncrement),
      pageViews: shouldRecordPage ? { [pageKey]: 1 } : {},
      updatedAtIso: new Date().toISOString(),
    });
  }
  saveLocalVisitorStats(local);

  if (!isOnline) return;

  const statRef = doc(db, 'visitorCountryStats', countryCode);
  try {
    const snap = await getDoc(statRef);
    if (!snap.exists()) {
      const initialPages: Partial<Record<VisitorPageKey, number>> = shouldRecordPage
        ? { [pageKey]: 1 }
        : {};
      await setDoc(statRef, {
        countryCode,
        countryName,
        totalVisits: Math.max(1, visitIncrement),
        pageViews: initialPages,
        updatedAt: serverTimestamp(),
      });
    } else {
      const data = snap.data();
      const currentTotal = Math.max(0, Number(data.totalVisits || 0));
      const rawExistingPages =
        data.pageViews && typeof data.pageViews === 'object'
          ? (data.pageViews as Record<string, unknown>)
          : {};
      const nextPages: Record<string, number> = {};
      ALLOWED_VISITOR_PAGE_KEYS.forEach((k) => {
        const val = Number(rawExistingPages[k] || 0);
        if (val > 0 || (shouldRecordPage && k === pageKey)) {
          nextPages[k] = Math.max(
            0,
            Math.round(val + (shouldRecordPage && k === pageKey ? 1 : 0))
          );
        }
      });
      await updateDoc(statRef, {
        countryName,
        totalVisits: Math.round(currentTotal + visitIncrement),
        pageViews: nextPages,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    console.warn('Gagal menyimpan statistik kunjungan negara:', err);
  }
}

export async function fetchVisitorCountryStats(
  isOnline: boolean
): Promise<VisitorCountryStatRecord[]> {
  const local = loadLocalVisitorStats();
  if (!isOnline) {
    return [...local].sort((a, b) => b.totalVisits - a.totalVisits);
  }

  try {
    const q = query(
      collection(db, 'visitorCountryStats'),
      where('totalVisits', '>=', 0),
      limit(60)
    );
    const snap = await getDocs(q);
    const list: VisitorCountryStatRecord[] = snap.docs
      .map((d) => {
        const data = d.data();
        const ts = data.updatedAt as { toDate?: () => Date } | undefined;
        const rawPages =
          data.pageViews && typeof data.pageViews === 'object'
            ? (data.pageViews as Record<string, unknown>)
            : {};
        const cleanPages: Partial<Record<VisitorPageKey, number>> = {};
        ALLOWED_VISITOR_PAGE_KEYS.forEach((k) => {
          const v = Number(rawPages[k] || 0);
          if (v > 0) cleanPages[k] = v;
        });
        return {
          countryCode: String(data.countryCode || d.id).slice(0, 2).toUpperCase(),
          countryName: String(data.countryName || d.id),
          totalVisits: Number(data.totalVisits || 0),
          pageViews: cleanPages,
          updatedAtIso: ts?.toDate ? ts.toDate().toISOString() : new Date().toISOString(),
        };
      })
      .sort((a, b) => b.totalVisits - a.totalVisits);

    if (list.length > 0) {
      saveLocalVisitorStats(list);
      return list;
    }
    return local;
  } catch (err) {
    console.warn('Gagal memuat statistik kunjungan cloud, memakai cache:', err);
    return local;
  }
}

// ==================== NAMED VISITOR STATS (TOP 5 HARIAN / MINGGUAN / BULANAN / SEMUA) ====================

const VISITOR_NAME_STORAGE_KEY = 'fima_visitor_name_v1';
const VISITOR_PROFILES_CACHE_KEY = 'fima_visitor_profiles_cache_v1';
const VISITOR_NAMED_SESSION_KEY = 'fima_named_visit_session_v1';

export interface PeriodKeys {
  dailyKey: string;
  weeklyKey: string;
  monthlyKey: string;
}

/**
 * Returns WIB (UTC+7) period keys so daily/weekly/monthly resets happen at midnight Indonesia time.
 */
export function getWibPeriodKeys(date: Date = new Date()): PeriodKeys {
  const wibMs = date.getTime() + 7 * 60 * 60 * 1000;
  const wib = new Date(wibMs);
  const year = wib.getUTCFullYear();
  const month = String(wib.getUTCMonth() + 1).padStart(2, '0');
  const day = String(wib.getUTCDate()).padStart(2, '0');

  // ISO-8601 week calculation in UTC over shifted WIB date
  const temp = new Date(Date.UTC(year, wib.getUTCMonth(), wib.getUTCDate()));
  const dayNum = temp.getUTCDay() || 7;
  temp.setUTCDate(temp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(temp.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((temp.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  const isoYear = temp.getUTCFullYear();

  return {
    dailyKey: `${year}-${month}-${day}`,
    weeklyKey: `${isoYear}-W${String(weekNo).padStart(2, '0')}`,
    monthlyKey: `${year}-${month}`,
  };
}

export function getSavedVisitorName(): string {
  try {
    return (localStorage.getItem(VISITOR_NAME_STORAGE_KEY) || '').trim();
  } catch {
    return '';
  }
}

export function saveVisitorNameLocal(rawName: string): string {
  const cleaned = rawName.replace(/\s+/g, ' ').trim().slice(0, 60);
  try {
    if (cleaned.length >= 2) {
      localStorage.setItem(VISITOR_NAME_STORAGE_KEY, cleaned);
    }
  } catch {
    // ignore storage errors
  }
  return cleaned;
}

export function toVisitorProfileId(rawName: string): string {
  const normalized = rawName
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);

  if (normalized.length >= 2) {
    return normalized;
  }

  // Fallback deterministic ASCII hash for non-latin names
  let hash = 0;
  for (let i = 0; i < rawName.length; i += 1) {
    hash = (hash * 31 + rawName.charCodeAt(i)) >>> 0;
  }
  return `v-${hash.toString(36).slice(0, 10).padStart(4, '0')}`;
}

export function loadLocalVisitorProfiles(): import('../types').VisitorProfileRecord[] {
  try {
    const raw = localStorage.getItem(VISITOR_PROFILES_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as import('../types').VisitorProfileRecord[]) : [];
  } catch {
    return [];
  }
}

function saveLocalVisitorProfiles(list: import('../types').VisitorProfileRecord[]): void {
  try {
    localStorage.setItem(VISITOR_PROFILES_CACHE_KEY, JSON.stringify(list.slice(0, 100)));
  } catch {
    // ignore storage errors
  }
}

export async function recordNamedVisitorVisit(
  rawName: string,
  pageKey: VisitorPageKey,
  isOnline: boolean,
  forceIncrement = false
): Promise<import('../types').VisitorProfileRecord | null> {
  const displayName = rawName.replace(/\s+/g, ' ').trim().slice(0, 60);
  if (displayName.length < 2) return null;

  const safePage: VisitorPageKey = ALLOWED_VISITOR_PAGE_KEYS.has(pageKey)
    ? pageKey
    : 'beranda';
  const visitorId = toVisitorProfileId(displayName);
  const { dailyKey, weeklyKey, monthlyKey } = getWibPeriodKeys();

  // Deduplicate automatic increments to once per session per visitor name & day
  const sessionToken = `${visitorId}:${dailyKey}`;
  let shouldIncrement = forceIncrement;
  if (!shouldIncrement) {
    try {
      const seen = sessionStorage.getItem(VISITOR_NAMED_SESSION_KEY);
      if (seen !== sessionToken) {
        sessionStorage.setItem(VISITOR_NAMED_SESSION_KEY, sessionToken);
        shouldIncrement = true;
      }
    } catch {
      shouldIncrement = true;
    }
  } else {
    try {
      sessionStorage.setItem(VISITOR_NAMED_SESSION_KEY, sessionToken);
    } catch {
      // ignore
    }
  }

  saveVisitorNameLocal(displayName);
  const { countryCode } = await resolveVisitorGeoCountry();
  const safeCountry = /^[A-Z]{2}$/.test(countryCode) ? countryCode : 'ID';
  const inc = shouldIncrement ? 1 : 0;

  // Update local cache immediately
  const local = loadLocalVisitorProfiles();
  const idx = local.findIndex((item) => item.id === visitorId);
  let nextLocalRecord: import('../types').VisitorProfileRecord;
  if (idx >= 0) {
    const prev = local[idx];
    nextLocalRecord = {
      id: visitorId,
      displayName,
      countryCode: safeCountry,
      totalVisits: Math.max(1, prev.totalVisits + inc),
      dailyKey,
      dailyVisits:
        prev.dailyKey === dailyKey ? Math.max(1, prev.dailyVisits + inc) : 1,
      weeklyKey,
      weeklyVisits:
        prev.weeklyKey === weeklyKey ? Math.max(1, prev.weeklyVisits + inc) : 1,
      monthlyKey,
      monthlyVisits:
        prev.monthlyKey === monthlyKey ? Math.max(1, prev.monthlyVisits + inc) : 1,
      lastPage: safePage,
      updatedAtIso: new Date().toISOString(),
    };
    local[idx] = nextLocalRecord;
  } else {
    nextLocalRecord = {
      id: visitorId,
      displayName,
      countryCode: safeCountry,
      totalVisits: 1,
      dailyKey,
      dailyVisits: 1,
      weeklyKey,
      weeklyVisits: 1,
      monthlyKey,
      monthlyVisits: 1,
      lastPage: safePage,
      updatedAtIso: new Date().toISOString(),
    };
    local.push(nextLocalRecord);
  }
  saveLocalVisitorProfiles(local);

  if (!isOnline) return nextLocalRecord;

  const profileRef = doc(db, 'visitorProfiles', visitorId);
  try {
    const snap = await getDoc(profileRef);
    if (!snap.exists()) {
      await setDoc(profileRef, {
        id: visitorId,
        displayName,
        countryCode: safeCountry,
        totalVisits: 1,
        dailyKey,
        dailyVisits: 1,
        weeklyKey,
        weeklyVisits: 1,
        monthlyKey,
        monthlyVisits: 1,
        lastPage: safePage,
        updatedAt: serverTimestamp(),
      });
      return nextLocalRecord;
    }

    const data = snap.data();
    const prevTotal = Math.max(1, Math.round(Number(data.totalVisits || 1)));
    const prevDailyKey = String(data.dailyKey || '');
    const prevDaily = Math.max(1, Math.round(Number(data.dailyVisits || 1)));
    const prevWeeklyKey = String(data.weeklyKey || '');
    const prevWeekly = Math.max(1, Math.round(Number(data.weeklyVisits || 1)));
    const prevMonthlyKey = String(data.monthlyKey || '');
    const prevMonthly = Math.max(1, Math.round(Number(data.monthlyVisits || 1)));

    const computedDaily =
      prevDailyKey === dailyKey ? prevDaily + inc : 1;
    const computedWeekly =
      prevWeeklyKey === weeklyKey ? prevWeekly + inc : 1;
    const computedMonthly =
      prevMonthlyKey === monthlyKey ? prevMonthly + inc : 1;
    const computedTotal = prevTotal + inc;

    // Skip no-op Firestore write if nothing changed
    if (
      inc === 0 &&
      prevDailyKey === dailyKey &&
      prevWeeklyKey === weeklyKey &&
      prevMonthlyKey === monthlyKey &&
      String(data.displayName || '') === displayName &&
      String(data.lastPage || '') === safePage
    ) {
      return {
        ...nextLocalRecord,
        totalVisits: prevTotal,
        dailyVisits: prevDaily,
        weeklyVisits: prevWeekly,
        monthlyVisits: prevMonthly,
      };
    }

    await updateDoc(profileRef, {
      displayName,
      countryCode: safeCountry,
      totalVisits: computedTotal,
      dailyKey,
      dailyVisits: computedDaily,
      weeklyKey,
      weeklyVisits: computedWeekly,
      monthlyKey,
      monthlyVisits: computedMonthly,
      lastPage: safePage,
      updatedAt: serverTimestamp(),
    });

    const syncedRecord: import('../types').VisitorProfileRecord = {
      id: visitorId,
      displayName,
      countryCode: safeCountry,
      totalVisits: computedTotal,
      dailyKey,
      dailyVisits: computedDaily,
      weeklyKey,
      weeklyVisits: computedWeekly,
      monthlyKey,
      monthlyVisits: computedMonthly,
      lastPage: safePage,
      updatedAtIso: new Date().toISOString(),
    };
    const merged = loadLocalVisitorProfiles().filter((item) => item.id !== visitorId);
    merged.push(syncedRecord);
    saveLocalVisitorProfiles(merged);
    return syncedRecord;
  } catch (err) {
    console.warn('Gagal menyimpan statistik nama pengunjung:', err);
    return nextLocalRecord;
  }
}

export async function fetchVisitorProfiles(
  isOnline: boolean
): Promise<import('../types').VisitorProfileRecord[]> {
  const local = loadLocalVisitorProfiles();
  if (!isOnline) {
    return [...local].sort((a, b) => b.totalVisits - a.totalVisits);
  }

  try {
    const q = query(
      collection(db, 'visitorProfiles'),
      where('totalVisits', '>=', 1),
      limit(120)
    );
    const snap = await getDocs(q);
    const list: import('../types').VisitorProfileRecord[] = snap.docs
      .map((d) => {
        const data = d.data();
        const ts = data.updatedAt as { toDate?: () => Date } | undefined;
        const page = String(data.lastPage || 'beranda') as VisitorPageKey;
        return {
          id: String(data.id || d.id),
          displayName: String(data.displayName || d.id).slice(0, 60),
          countryCode: String(data.countryCode || 'ID').slice(0, 2).toUpperCase(),
          totalVisits: Math.max(1, Number(data.totalVisits || 1)),
          dailyKey: String(data.dailyKey || ''),
          dailyVisits: Math.max(0, Number(data.dailyVisits || 0)),
          weeklyKey: String(data.weeklyKey || ''),
          weeklyVisits: Math.max(0, Number(data.weeklyVisits || 0)),
          monthlyKey: String(data.monthlyKey || ''),
          monthlyVisits: Math.max(0, Number(data.monthlyVisits || 0)),
          lastPage: ALLOWED_VISITOR_PAGE_KEYS.has(page) ? page : 'beranda',
          updatedAtIso: ts?.toDate ? ts.toDate().toISOString() : new Date().toISOString(),
        };
      })
      .sort((a, b) => b.totalVisits - a.totalVisits);

    saveLocalVisitorProfiles(list);
    return list;
  } catch (err) {
    console.warn('Gagal memuat 5 besar pengunjung dari cloud, memakai cache:', err);
    return [...local].sort((a, b) => b.totalVisits - a.totalVisits);
  }
}

export function getTopVisitorsByPeriod(
  profiles: import('../types').VisitorProfileRecord[],
  period: import('../types').VisitorPeriodKey,
  maxItems = 5
): Array<import('../types').VisitorProfileRecord & { periodCount: number }> {
  const { dailyKey, weeklyKey, monthlyKey } = getWibPeriodKeys();

  const mapped = profiles
    .map((p) => {
      if (period === 'harian') {
        return {
          ...p,
          periodCount: p.dailyKey === dailyKey ? p.dailyVisits : 0,
        };
      }
      if (period === 'mingguan') {
        return {
          ...p,
          periodCount: p.weeklyKey === weeklyKey ? p.weeklyVisits : 0,
        };
      }
      if (period === 'bulanan') {
        return {
          ...p,
          periodCount: p.monthlyKey === monthlyKey ? p.monthlyVisits : 0,
        };
      }
      return {
        ...p,
        periodCount: p.totalVisits,
      };
    })
    .filter((item) => item.periodCount > 0)
    .sort((a, b) => {
      if (b.periodCount !== a.periodCount) return b.periodCount - a.periodCount;
      return b.updatedAtIso.localeCompare(a.updatedAtIso);
    });

  return mapped.slice(0, maxItems);
}
