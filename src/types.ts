export type SubjectId = 'matematika' | 'fisika';
export type DifficultyLevel = 'dasar' | 'menengah' | 'lanjutan';
export type QuizMode = 'latihan' | 'kuis' | 'asesmen' | 'tka';
export type MasteryStatus = 'dasar' | 'berkembang' | 'mahir';
export type SimulationId = 'parabola' | 'projectile' | 'ohm' | 'trigo_wave' | 'praktikum_materi';
export type SmpGrade = 'Pengantar SD' | 'Kelas VII' | 'Kelas VIII' | 'Kelas IX';
export type SemesterId = 'Prasyarat' | 'Ganjil' | 'Genap';

export interface RelatedConcept {
  title: string;
  level: 'dasar' | 'lanjutan';
  summary: string;
  linkedTopicId?: string;
}

export interface LessonStage {
  stageNumber: number;
  title: string;
  explanation: string;
  keyEquation?: string;
  highlightNote: string;
}

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  finalAnswer: string;
}

export interface ChapterLessonPlan {
  topicId: string;
  learningObjectives: string[];
  prerequisiteSummary: string;
  stages: LessonStage[];
  workedExample: WorkedExample;
  commonPitfall: string;
  mediaGuide: string;
}

export interface QuestionItem {
  id: string;
  topicId: string;
  subject: SubjectId;
  subtopic: string;
  difficulty: DifficultyLevel;
  isTka?: boolean;
  question: string;
  formula?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  conceptTip: string;
  relatedBasic: string;
  relatedAdvanced: string;
}

export type CurriculumTrack = 'sd_prasyarat' | 'kurikulum_merdeka' | 'pengayaan';

export interface LearningTopic {
  id: string;
  order: number;
  grade: SmpGrade;
  semester?: SemesterId;
  subject: SubjectId;
  title: string;
  gradeRange: string;
  curriculumTrack?: CurriculumTrack;
  chapterLabel?: string;
  estimatedMinutes: number;
  summary: string;
  coreConcept: string;
  quickPoints: string[];
  keyFormulas: { label: string; expression: string; note: string }[];
  studyTips: string[];
  basicConcepts: RelatedConcept[];
  advancedConcepts: RelatedConcept[];
  simulationId: SimulationId;
  questions: QuestionItem[];
}

export interface QuizAttemptRecord {
  id: string;
  topicId: string;
  topicTitle: string;
  subject: SubjectId;
  mode: QuizMode;
  score: number;
  correctCount: number;
  totalQuestions: number;
  xpEarned: number;
  durationSeconds: number;
  weakSubtopics: string[];
  createdAtIso: string;
  synced: boolean;
}

export interface TopicMasteryRecord {
  topicId: string;
  subject: SubjectId;
  masteryPercent: number;
  attemptsCount: number;
  lastScore: number;
  status: MasteryStatus;
  updatedAtIso: string;
}

export type UserRole = 'pengguna' | 'peserta_didik' | 'guru' | 'superadmin';
export type ReviewVerdict = 'sangat_sesuai' | 'sesuai' | 'perlu_revisi';

export interface MaterialReviewRecord {
  id: string;
  topicId: string;
  topicTitle: string;
  authorUid: string;
  authorName: string;
  authorRole: 'guru' | 'superadmin';
  curriculumAlignmentScore: number;
  clarityScore: number;
  solutionStepsScore: number;
  verdict: ReviewVerdict;
  notes: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface ManagedUserSummary {
  uid: string;
  displayName: string;
  email: string;
  role: UserRole;
  roleRequest: 'none' | 'guru';
  classLevel?: string;
  schoolOrInstitution: string;
  xp: number;
  level: number;
  quizzesCompleted: number;
  updatedAtIso: string;
}

export interface QuickRegistrationRecord {
  id: string;
  displayName: string;
  classLevel: string;
  schoolOrInstitution: string;
  role: 'peserta_didik' | 'pengguna';
  createdAtIso: string;
  synced: boolean;
}

export interface ParticipantAccountRecord {
  id: string;
  accessCode: string;
  displayName: string;
  classLevel: string;
  schoolOrInstitution: string;
  role: 'peserta_didik' | 'pengguna';
  isActive: boolean;
  createdByUid: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface GreetingBannerItem {
  id: string;
  title: string;
  message: string;
  categoryLabel: string;
  imageUrl: string;
  isActive: boolean;
  displayOrder: number;
  createdByUid: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export type VisitorPageKey =
  | 'beranda'
  | 'materi'
  | 'relasi'
  | 'simulasi'
  | 'analitik'
  | 'peringkat'
  | 'esurvey'
  | 'glosarium'
  | 'donasi'
  | 'forum'
  | 'login'
  | 'pengguna'
  | 'superadmin';

export interface VisitorCountryStatRecord {
  countryCode: string;
  countryName: string;
  totalVisits: number;
  pageViews: Partial<Record<VisitorPageKey, number>>;
  updatedAtIso: string;
}

export type VisitorPeriodKey = 'harian' | 'mingguan' | 'bulanan' | 'sepanjang_masa';

export interface VisitorProfileRecord {
  id: string;
  displayName: string;
  countryCode: string;
  totalVisits: number;
  dailyKey: string;
  dailyVisits: number;
  weeklyKey: string;
  weeklyVisits: number;
  monthlyKey: string;
  monthlyVisits: number;
  lastPage: VisitorPageKey;
  updatedAtIso: string;
}

export interface StudentState {
  uid: string;
  displayName: string;
  email: string;
  role: UserRole;
  roleRequest?: 'none' | 'guru';
  classLevel?: string;
  schoolOrInstitution?: string;
  isQuickRegistered?: boolean;
  participantCode?: string;
  xp: number;
  level: number;
  streakDays: number;
  lastStudyDate: string;
  quizzesCompleted: number;
  avgScore: number;
  earnedBadges: string[];
  simulationsExplored: SimulationId[];
  attempts: QuizAttemptRecord[];
  topicMastery: Record<string, TopicMasteryRecord>;
  pendingSyncIds: string[];
  lastSyncedAtIso: string | null;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  requirementLabel: string;
  category: 'konsistensi' | 'matematika' | 'fisika' | 'pencapaian';
  xpBonus: number;
}

export interface LeaderboardEntry {
  userId: string;
  displayName: string;
  xp: number;
  level: number;
  streakDays: number;
  badgeCount: number;
  avgScore: number;
  quizzesCompleted: number;
  isCurrentUser?: boolean;
  isCloudSynced?: boolean;
}

export interface PersonalizedRecommendation {
  topicId: string;
  subject: SubjectId;
  title: string;
  priority: 'perlu_penguatan' | 'siap_ditingkatkan' | 'siap_lanjutan';
  reason: string;
  recommendedMode: QuizMode;
  focusConcept: string;
  masteryPercent: number;
}

export type SantriGroup = 'santriwan' | 'santriwati';
export type SantriMediaType = 'foto' | 'video';

export interface SantriMediaPost {
  id: string;
  group: SantriGroup;
  mediaType: SantriMediaType;
  title: string;
  caption: string;
  mediaUrl: string;
  authorName: string;
  authorClass: string;
  createdByKey: string;
  likesCount: number;
  isApproved: boolean;
  createdAtIso: string;
  updatedAtIso: string;
}

